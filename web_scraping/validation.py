"""Étape 4 : contrôler la nouvelle base, puis la comparer à l'ancienne avec l'algorithme génétique.

  python validation.py                  -> contrôles automatiques de aliments_nouvelle.csv
  python validation.py --comparer       -> en plus, lance l'AG sur l'ancienne et la nouvelle base
"""

import argparse
import csv
import os
import sys

DOSSIER = os.path.dirname(os.path.abspath(__file__))
PARENT = os.path.dirname(DOSSIER)
NOUVELLE = os.path.join(DOSSIER, "aliments_nouvelle.csv")
ANCIENNE = os.path.join(PARENT, "aliments.csv")
CHAMPS = ("prix_kg", "kcal", "proteines", "glucides", "lipides", "max_g")


def valider(chemin):
    problemes, noms = [], set()
    with open(chemin, newline="", encoding="utf-8") as f:
        lignes = list(csv.DictReader(f))
    for i, l in enumerate(lignes, start=2):
        nom = l.get("nom", "?")
        try:
            v = {k: float(l[k]) for k in CHAMPS}
        except (ValueError, KeyError, TypeError):
            problemes.append(f"ligne {i} ({nom}) : valeur manquante ou illisible")
            continue
        if nom in noms:
            problemes.append(f"ligne {i} ({nom}) : nom en double")
        noms.add(nom)
        if min(v.values()) < 0:
            problemes.append(f"ligne {i} ({nom}) : valeur négative")
        if v["proteines"] + v["glucides"] + v["lipides"] > 100.5:
            problemes.append(f"ligne {i} ({nom}) : protéines + glucides + lipides > 100 g")
        calc = 4 * v["proteines"] + 4 * v["glucides"] + 9 * v["lipides"]
        if abs(v["kcal"] - calc) > max(15, 0.15 * v["kcal"]):
            problemes.append(f"ligne {i} ({nom}) : kcal ({v['kcal']:.0f}) incohérentes avec les macros ({calc:.0f})")
        if not 0.3 <= v["prix_kg"] <= 150:
            problemes.append(f"ligne {i} ({nom}) : prix au kg suspect ({v['prix_kg']} TND)")
        if v["max_g"] < 10:
            problemes.append(f"ligne {i} ({nom}) : quantité max trop petite")
    print(f"{len(lignes)} aliments contrôlés.")
    if problemes:
        print("PROBLÈMES :")
        for p in problemes:
            print(" -", p)
    else:
        print("Aucun problème détecté.")
    return problemes


def comparer(ancienne, nouvelle, graines=5):
    sys.path.insert(0, PARENT)
    from aliments import charger_aliments
    from profil import calculer_cible
    from ag import lancer_ag
    cible = calculer_cible("Homme", 25, 75, 178, "Modéré", "Maintien", "Mixte")
    print(f"\nProfil test : homme, 75 kg, activité modérée, maintien (cible {cible})")
    for titre, chemin in (("Ancienne base", ancienne), ("Nouvelle base", nouvelle)):
        liste = charger_aliments(chemin)
        res = [lancer_ag(liste, cible, graine=s) for s in range(graines)]
        couts = [r["cout"] for r in res]
        pen_max = max(r["penalite"] for r in res)
        meilleur = min(res, key=lambda r: r["fitness"])
        print(f"\n{titre} ({len(liste)} aliments) : coût moyen {sum(couts)/len(couts):.2f} TND, "
              f"meilleur {min(couts):.2f}, pénalité max {pen_max:.4f}")
        for a, g in zip(liste, meilleur["grammes"]):
            if g > 0:
                print(f"   {a['nom']:<30}{g:>5} g")


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--base", default=NOUVELLE)
    p.add_argument("--comparer", action="store_true")
    a = p.parse_args()
    valider(a.base)
    if a.comparer:
        comparer(ANCIENNE, a.base)