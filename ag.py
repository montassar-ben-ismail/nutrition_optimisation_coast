"""Algorithme génétique : menu journalier au coût minimal.

Chromosome : une case par aliment = nombre de pas de 10 g (entier).
Exemple : [20, 25, 0, ...] = 200 g du 1er aliment, 250 g du 2e, 0 g du 3e...
Fitness (à minimiser) : coût du menu + lambda * pénalités d'écart à la cible.
"""

import numpy as np

PAS_G = 10  # un gène = 10 g


def _preparer(aliments):
    valeurs = np.array([[a["kcal"], a["proteines"], a["glucides"], a["lipides"]]
                        for a in aliments], dtype=float) / 100.0   # par gramme
    prix_g = np.array([a["prix_kg"] for a in aliments], dtype=float) / 1000.0
    max_pas = np.array([int(a["max_g"] // PAS_G) for a in aliments])
    return valeurs, prix_g, max_pas


def calculer_totaux(grammes, aliments):
    """Totaux (kcal, protéines, glucides, lipides) et coût d'un menu."""
    valeurs, prix_g, _ = _preparer(aliments)
    g = np.asarray(grammes, dtype=float)
    kcal, prot, gluc, lip = g @ valeurs
    return {"kcal": kcal, "proteines": prot, "glucides": gluc, "lipides": lip,
            "cout": float(g @ prix_g)}


def _evaluer(pop, valeurs, prix_g, cible, lam):
    """Retourne (fitness, coût, pénalité) pour toute la population."""
    grammes = pop * PAS_G
    cout = grammes @ prix_g
    kcal, prot, gluc, lip = (grammes @ valeurs).T

    K, P, G = cible["kcal"], cible["proteines"], cible["glucides"]
    L = cible["lipides"]
    lip_min, lip_max = 0.20 * K / 9, 0.35 * K / 9   # 20 à 35 % des calories

    pen = np.maximum(0, np.abs(kcal - K) - 0.02 * K) / K          # calories : ±2 %
    pen += np.maximum(0, P - prot) / P                            # protéines : au moins la cible
    pen += np.maximum(0, np.abs(gluc - G) - 0.10 * G) / G         # glucides : ±10 %
    pen += np.maximum(0, np.maximum(lip_min - lip, lip - lip_max)) / L  # lipides : 20-35 %
    return cout + lam * pen, cout, pen


def lancer_ag(aliments, cible, taille_pop=100, generations=300,
              p_croisement=0.8, p_mutation=0.10, elitisme=2,
              k_tournoi=3, lam=200.0, graine=None):
    rng = np.random.default_rng(graine)
    valeurs, prix_g, max_pas = _preparer(aliments)
    n = len(aliments)

    # Population initiale : menus aléatoires "creux" (beaucoup de zéros)
    pop = rng.integers(0, max_pas + 1, size=(taille_pop, n))
    pop = pop * (rng.random((taille_pop, n)) < 0.4)

    historique = []
    for _ in range(generations):
        fit, _, _ = _evaluer(pop, valeurs, prix_g, cible, lam)
        ordre = np.argsort(fit)
        historique.append(float(fit[ordre[0]]))
        elite = pop[ordre[:elitisme]].copy()

        # Sélection par tournoi
        def tournoi():
            idx = rng.integers(0, taille_pop, size=(taille_pop, k_tournoi))
            gagnants = idx[np.arange(taille_pop), np.argmin(fit[idx], axis=1)]
            return pop[gagnants]

        parents_a, parents_b = tournoi(), tournoi()

        # Croisement uniforme (gène par gène)
        masque = rng.random((taille_pop, n)) < 0.5
        enfants = np.where(masque, parents_a, parents_b)
        pas_de_croisement = rng.random(taille_pop) >= p_croisement
        enfants[pas_de_croisement] = parents_a[pas_de_croisement]

        # Mutation : nouvelle valeur au hasard OU petit ajustement (±1 à 3 pas)
        muter = rng.random((taille_pop, n)) < p_mutation
        au_hasard = rng.random((taille_pop, n)) < 0.5
        valeur_alea = rng.integers(0, max_pas + 1, size=(taille_pop, n))
        ajuste = np.clip(enfants + rng.integers(-3, 4, size=(taille_pop, n)), 0, max_pas)
        enfants = np.where(muter, np.where(au_hasard, valeur_alea, ajuste), enfants)

        # Élitisme : on garde les meilleurs de la génération précédente
        enfants[:elitisme] = elite
        pop = enfants

    fit, cout, pen = _evaluer(pop, valeurs, prix_g, cible, lam)
    i = int(np.argmin(fit))
    grammes = pop[i] * PAS_G
    totaux = calculer_totaux(grammes, aliments)
    return {"grammes": grammes, "cout": float(cout[i]), "penalite": float(pen[i]),
            "fitness": float(fit[i]), "totaux": totaux, "historique": historique}


if __name__ == "__main__":
    from aliments import charger_aliments
    from profil import calculer_cible

    liste = charger_aliments()
    cible = calculer_cible("Homme", 25, 75, 178, "Modéré", "Maintien", "Mixte")
    res = lancer_ag(liste, cible, graine=1)
    print("Cible :", cible)
    print(f"Coût : {res['cout']:.2f} TND | pénalité : {res['penalite']:.4f}")
    for a, g in zip(liste, res["grammes"]):
        if g > 0:
            print(f"  {a['nom']:<22}{g:>5} g")
    print({k: round(v) for k, v in res["totaux"].items() if k != "cout"})