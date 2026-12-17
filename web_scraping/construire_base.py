"""Étape 3 : transformer les produits scrapés en nouvelle base d'aliments.

Entrée  : produits_monoprix.csv (colonnes : nom, prix_tnd, conditionnement, categorie, date_releve)
Sortie  : aliments_nouvelle.csv (même format que l'ancienne base, plus quelques colonnes d'info)
          rapport_non_retenus.csv (produits ignorés et raison)
"""

import argparse
import csv
import os
import re

from nutrition import charger_reference, normaliser, trouver_type

DOSSIER = os.path.dirname(os.path.abspath(__file__))


def lire_nombre(texte):
    m = re.search(r"\d+(?:[.,]\d+)?", str(texte))
    return float(m.group().replace(",", ".")) if m else None


def parser_conditionnement(texte):
    """'500 g', '1 L', '6 x 125 g', 'le kg'... -> (quantité, 'kg' ou 'l'), ou None."""
    t = str(texte).lower().replace(",", ".").replace("×", "x")
    m = re.search(r"(?:(\d+)\s*x\s*)?(\d+(?:\.\d+)?)\s*"
                  r"(kilos?|kg|grammes?|gr|g|ml|cl|litres?|l)\b", t)
    if not m:
        # Poids ou volume indiqué sans chiffre : « le kg », « le litre »...
        if re.search(r"\b(kilos?|kg)\b", t):
            return 1.0, "kg"
        if re.search(r"\blitres?\b", t):
            return 1.0, "l"
        return None
    n = int(m.group(1)) if m.group(1) else 1
    v, u = float(m.group(2)), m.group(3)
    if u in ("g", "gr") or u.startswith("gramme"):
        return n * v / 1000, "kg"
    if u == "kg" or u.startswith("kilo"):
        return n * v, "kg"
    if u == "ml":
        return n * v / 1000, "l"
    if u == "cl":
        return n * v / 100, "l"
    return n * v, "l"


def parser_pieces(texte):
    """'6 pièces', 'boîte de 30 oeufs', 'la pièce' -> nombre de pièces, ou None."""
    t = normaliser(texte)
    m = re.search(r"(\d+)\s*(?:pieces?|pcs?|oeufs?|unites?)\b", t)
    if m:
        return int(m.group(1))
    if re.search(r"\b(?:la\s+)?pieces?\b", t):
        return 1
    return None


def construire(entree, sortie, rapport, par_type=1):
    reference = charger_reference()
    reference_laitiers = [r for r in reference if r["categorie"] == "Produits laitiers"]
    par_type_dict, rejetes, total = {}, [], 0
    with open(entree, newline="", encoding="utf-8") as f:
        for l in csv.DictReader(f):
            total += 1
            nom = l["nom"].strip()
            cond = l.get("conditionnement", "") or ""
            categorie = l.get("categorie", "")
            # « conserve » distingue les conserves des produits secs.
            contexte = nom
            if "conserve" in normaliser(categorie):
                contexte += " conserve"
            e = trouver_type(contexte, reference)
            # Second recours : le conditionnement seulement pour les produits
            # laitiers (ex. « Yaourt ... - nature »), afin d'éviter qu'un arôme
            # (« Pomme-Vanille ») soit confondu avec un fruit.
            if e is None:
                e = trouver_type(f"{contexte} {cond}", reference_laitiers)
            if e is None:
                rejetes.append((nom, "type d'aliment non reconnu ou exclu"))
                continue
            prix = lire_nombre(l.get("prix_tnd", ""))
            if prix is None or prix <= 0:
                rejetes.append((nom, "prix illisible"))
                continue
            kg = None
            q = parser_conditionnement(cond) or parser_conditionnement(nom)
            if q:
                kg = q[0] * (e["densite"] if q[1] == "l" else 1)
            elif e["poids_unite_g"] > 0:
                n = parser_pieces(cond) or parser_pieces(nom)
                if n:
                    kg = n * e["poids_unite_g"] / 1000
            if not kg:
                rejetes.append((nom, "conditionnement illisible"))
                continue
            par_type_dict.setdefault(e["type"], []).append((prix / kg, nom, e, l))

    lignes = []
    for type_, liste in par_type_dict.items():
        liste.sort(key=lambda x: x[0])  # le moins cher au kg d'abord
        for prix_kg, nom, e, l in liste[:par_type]:
            lignes.append({
                "nom": type_ if par_type == 1 else f"{type_} - {nom[:35]}",
                "prix_kg": round(prix_kg, 2), "kcal": e["kcal"], "proteines": e["proteines"],
                "glucides": e["glucides"], "lipides": e["lipides"], "max_g": e["max_g"],
                "categorie": e["categorie"], "produit_source": nom,
                "date_releve": l.get("date_releve", ""), "source_nutrition": "table générique",
            })
    lignes.sort(key=lambda r: (r["categorie"], r["nom"]))

    colonnes = ["nom", "prix_kg", "kcal", "proteines", "glucides", "lipides", "max_g",
                "categorie", "produit_source", "date_releve", "source_nutrition"]
    with open(sortie, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=colonnes)
        w.writeheader()
        w.writerows(lignes)
    with open(rapport, "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["nom", "raison"])
        w.writerows(rejetes)
    print(f"{total} produits lus, {len(lignes)} aliments retenus, {len(rejetes)} non retenus.")
    print(f"Base : {sortie}\nRapport : {rapport}")


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--entree", default=os.path.join(DOSSIER, "produits_monoprix.csv"))
    p.add_argument("--sortie", default=os.path.join(DOSSIER, "aliments_nouvelle.csv"))
    p.add_argument("--rapport", default=os.path.join(DOSSIER, "rapport_non_retenus.csv"))
    p.add_argument("--par-type", type=int, default=1,
                   help="nombre de produits (les moins chers) gardés par type d'aliment")
    a = p.parse_args()
    construire(a.entree, a.sortie, a.rapport, a.par_type)