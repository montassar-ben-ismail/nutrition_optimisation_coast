"""Solution de référence : programmation linéaire (simplexe) avec SciPy.

Sert à comparer le coût trouvé par l'algorithme génétique avec l'optimum
exact du problème continu (mêmes contraintes, quantités en grammes).
"""

import numpy as np

try:
    from scipy.optimize import linprog
except ImportError:  # SciPy absent : la comparaison est simplement ignorée
    linprog = None


def resoudre_simplexe(aliments, cible):
    """Retourne (coût minimal, grammes) ou None si indisponible / impossible."""
    if linprog is None:
        return None
    v = np.array([[a["kcal"], a["proteines"], a["glucides"], a["lipides"]]
                  for a in aliments], dtype=float) / 100.0
    prix_g = np.array([a["prix_kg"] for a in aliments], dtype=float) / 1000.0
    K, P, G = cible["kcal"], cible["proteines"], cible["glucides"]

    kcal, prot, gluc, lip = v[:, 0], v[:, 1], v[:, 2], v[:, 3]
    A = [kcal, -kcal, -prot, gluc, -gluc, lip, -lip]
    b = [1.02 * K, -0.98 * K, -P, 1.10 * G, -0.90 * G,
         0.35 * K / 9, -0.20 * K / 9]
    bornes = [(0, a["max_g"]) for a in aliments]

    res = linprog(prix_g, A_ub=np.array(A), b_ub=np.array(b), bounds=bornes,
                  method="highs")
    if not res.success:
        return None
    return float(res.fun), res.x


if __name__ == "__main__":
    from aliments import charger_aliments
    from profil import calculer_cible

    liste = charger_aliments()
    cible = calculer_cible("Homme", 25, 75, 178, "Modéré", "Maintien", "Mixte")
    r = resoudre_simplexe(liste, cible)
    print("Simplexe indisponible ou problème impossible." if r is None
          else f"Coût optimal (simplexe) : {r[0]:.2f} TND")