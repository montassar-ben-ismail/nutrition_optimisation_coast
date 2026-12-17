"""API FastAPI pour l'interface web React."""

import csv
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from ag import lancer_ag
from aliments import charger_aliments
from baseline import resoudre_simplexe
from profil import (AJUSTEMENT_OBJECTIF, FACTEURS_ACTIVITE,
                    PROTEINES_G_PAR_KG, calculer_cible)

app = FastAPI(title="Nutrition du sportif API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

CHEMIN_BASE = Path(__file__).resolve().parent / "web_scraping" / "aliments_nouvelle.csv"


class ProfilIn(BaseModel):
    sexe: str
    age: int
    poids: float
    taille: float
    activite: str
    objectif: str
    sport: str


class AlimentIn(BaseModel):
    nom: str
    prix_kg: float
    kcal: float
    proteines: float
    glucides: float
    lipides: float
    max_g: float
    categorie: str | None = None


class RequeteOptimisation(BaseModel):
    profil: ProfilIn
    aliments: list[AlimentIn]
    taille_pop: int = 100
    generations: int = 300
    p_mutation: float = 0.10
    graine: int | None = None


def _verifier_profil(p):
    if not (10 <= p.age <= 100 and 30 <= p.poids <= 250 and 120 <= p.taille <= 230):
        raise HTTPException(400, "Vérifiez l'âge, le poids et la taille.")
    if p.sexe not in ("Homme", "Femme"):
        raise HTTPException(400, "Sexe invalide.")
    if p.activite not in FACTEURS_ACTIVITE:
        raise HTTPException(400, "Niveau d'activité invalide.")
    if p.objectif not in AJUSTEMENT_OBJECTIF:
        raise HTTPException(400, "Objectif invalide.")
    if p.sport not in PROTEINES_G_PAR_KG:
        raise HTTPException(400, "Type de sport invalide.")


def _categories():
    if not CHEMIN_BASE.exists():
        return {}
    with CHEMIN_BASE.open(encoding="utf-8", newline="") as fichier:
        return {ligne["nom"]: ligne.get("categorie", "") for ligne in csv.DictReader(fichier)}


@app.get("/api/aliments")
def aliments():
    categories = _categories()
    return [{**a, "categorie": categories.get(a["nom"], "")} for a in charger_aliments()]


@app.get("/api/options")
def options():
    return {
        "sexes": ["Homme", "Femme"],
        "activites": list(FACTEURS_ACTIVITE),
        "objectifs": list(AJUSTEMENT_OBJECTIF),
        "sports": list(PROTEINES_G_PAR_KG),
    }


@app.post("/api/cible")
def cible(profil: ProfilIn):
    _verifier_profil(profil)
    return calculer_cible(profil.sexe, profil.age, profil.poids, profil.taille,
                          profil.activite, profil.objectif, profil.sport)


@app.post("/api/optimiser")
def optimiser(req: RequeteOptimisation):
    _verifier_profil(req.profil)
    if len(req.aliments) < 3:
        raise HTTPException(400, "Cochez au moins 3 aliments.")
    if req.taille_pop < 10 or req.generations < 1 or not 0 < req.p_mutation <= 1:
        raise HTTPException(400, "Vérifiez les paramètres de l'algorithme génétique.")
    if req.graine is not None and req.graine < 0:
        raise HTTPException(400, "La graine doit être un entier positif.")

    aliments = []
    for a in req.aliments:
        if a.prix_kg < 0 or a.max_g < 10:
            raise HTTPException(400, "Vérifiez les prix et les quantités maximales.")
        aliments.append({
            "nom": a.nom, "prix_kg": a.prix_kg, "kcal": a.kcal,
            "proteines": a.proteines, "glucides": a.glucides,
            "lipides": a.lipides, "max_g": a.max_g,
        })

    p = req.profil
    cible_dict = calculer_cible(p.sexe, p.age, p.poids, p.taille,
                                p.activite, p.objectif, p.sport)
    res = lancer_ag(aliments, cible_dict, taille_pop=req.taille_pop,
                    generations=req.generations, p_mutation=req.p_mutation,
                    graine=req.graine)
    reference = resoudre_simplexe(aliments, cible_dict)

    menu = []
    for a, g in zip(aliments, res["grammes"]):
        if g > 0:
            menu.append({"nom": a["nom"], "grammes": float(g),
                         "cout": float(g / 1000 * a["prix_kg"])})
    menu.sort(key=lambda m: -m["cout"])

    ref = None
    if reference is not None:
        cout_ref = float(reference[0])
        ref = {"cout": cout_ref,
               "ecart_pct": float((float(res["cout"]) - cout_ref) / cout_ref * 100)}

    return {
        "cible": cible_dict,
        "cout": float(res["cout"]),
        "penalite": float(res["penalite"]),
        "fitness": float(res["fitness"]),
        "totaux": {k: float(v) for k, v in res["totaux"].items()},
        "menu": menu,
        "historique": [float(x) for x in res["historique"]],
        "reference": ref,
    }