"""Chargement de la base d'aliments depuis aliments.csv.

Colonnes du CSV : nom, prix_kg (TND), kcal, proteines, glucides, lipides
(valeurs pour 100 g) et max_g (quantité maximale par jour, en grammes).
"""

import csv
import os

CHEMIN_DEFAUT = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                             "web_scraping", "aliments_nouvelle.csv")

def charger_aliments(chemin=CHEMIN_DEFAUT):
    aliments = []
    with open(chemin, newline="", encoding="utf-8") as f:
        for ligne in csv.DictReader(f):
            aliments.append({
                "nom": ligne["nom"],
                "prix_kg": float(ligne["prix_kg"]),
                "kcal": float(ligne["kcal"]),
                "proteines": float(ligne["proteines"]),
                "glucides": float(ligne["glucides"]),
                "lipides": float(ligne["lipides"]),
                "max_g": float(ligne["max_g"]),
            })
    return aliments


if __name__ == "__main__":
    for a in charger_aliments():
        print(a)