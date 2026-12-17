"""Étape 2 : trouver le type d'aliment et ses valeurs nutritionnelles à partir du nom d'un produit.

Méthode (simple et sans internet) : une table de référence (reference_nutrition.csv)
donne, pour chaque type d'aliment générique, les valeurs pour 100 g du produit tel qu'il
est vendu. Un produit est rattaché à un type grâce à des mots-clés trouvés dans son nom.
"""

import csv
import os
import re
import sys
import unicodedata

DOSSIER = os.path.dirname(os.path.abspath(__file__))
CHEMIN_REFERENCE = os.path.join(DOSSIER, "reference_nutrition.csv")

# Produits à ignorer : ce ne sont pas des aliments de base (ou pas des aliments du tout)
MOTS_EXCLUS = [
    "biscuit", "gateau", "gaufre", "gaufrette", "chips", "soda", "gazeuse", "boisson",
    "jus", "nectar", "sirop", "bonbon", "chocolat", "confiserie", "glace", "confiture",
    "ketchup", "mayonnaise", "sauce", "pizza", "burger", "nugget", "croquette",
    "surgele", "sandwich", "chat", "chien", "animaux", "shampoing", "shampooing",
    "savon", "detergent", "lessive",
]


def normaliser(texte):
    """Minuscules, sans accents, ponctuation remplacée par des espaces."""
    t = str(texte).lower().replace("œ", "oe").replace("æ", "ae")
    t = unicodedata.normalize("NFKD", t)
    t = "".join(c for c in t if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9]+", " ", t).strip()


def _contient(nom_norm, terme):
    """Le mot (ou son pluriel en s) est-il présent dans le nom ?"""
    return re.search(rf"\b{re.escape(terme)}s?\b", nom_norm) is not None


def charger_reference(chemin=CHEMIN_REFERENCE):
    entrees = []
    with open(chemin, newline="", encoding="utf-8") as f:
        for l in csv.DictReader(f):
            entrees.append({
                "type": l["type"],
                "alternatives": [[normaliser(t) for t in alt.split("+")]
                                 for alt in l["mots_cles"].split("|") if alt.strip()],
                "exclure": [normaliser(t) for t in l["exclure"].split("|") if t.strip()],
                "kcal": float(l["kcal"]), "proteines": float(l["proteines"]),
                "glucides": float(l["glucides"]), "lipides": float(l["lipides"]),
                "max_g": float(l["max_g"]), "categorie": l["categorie"],
                "densite": float(l["densite"] or 1),
                "poids_unite_g": float(l["poids_unite_g"] or 0),
            })
    return entrees


def trouver_type(nom_produit, reference):
    """Retourne l'entrée de la table qui correspond le mieux au produit (ou None)."""
    nom = normaliser(nom_produit)
    if any(_contient(nom, normaliser(m)) for m in MOTS_EXCLUS):
        return None
    meilleur, score_max = None, 0
    for e in reference:
        if any(_contient(nom, t) for t in e["exclure"]):
            continue
        for alt in e["alternatives"]:
            if all(_contient(nom, t) for t in alt):
                score = sum(len(t) for t in alt)  # plus de mots = plus précis
                if score > score_max:
                    meilleur, score_max = e, score
    return meilleur


if __name__ == "__main__":
    ref = charger_reference()
    for nom in sys.argv[1:] or ["Spaghetti n°5 500 g", "Thon à l'huile d'olive 160 g"]:
        e = trouver_type(nom, ref)
        print(f"{nom!r} ->", "non reconnu" if e is None else
              f"{e['type']} ({e['kcal']:.0f} kcal, P {e['proteines']}, G {e['glucides']}, L {e['lipides']})")