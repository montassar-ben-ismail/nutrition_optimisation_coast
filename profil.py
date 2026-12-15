"""Calcul de la cible nutritionnelle (calories + macros) à partir du profil du sportif."""

# Multiplicateur selon le niveau d'activité
FACTEURS_ACTIVITE = {
    "Sédentaire": 1.2,
    "Léger": 1.375,
    "Modéré": 1.55,
    "Intense": 1.725,
    "Très intense": 1.9,
}

# Ajustement des calories selon l'objectif (kcal/jour)
AJUSTEMENT_OBJECTIF = {
    "Maintien": 0,
    "Prise de masse": 400,
    "Perte de poids": -400,
}

# Protéines (g par kg de poids) selon le type de sport
PROTEINES_G_PAR_KG = {
    "Endurance": 1.4,
    "Force": 2.0,
    "Mixte": 1.8,
}

PART_LIPIDES = 0.25  # 25 % des calories viennent des lipides

KCAL_PAR_G = {"proteines": 4, "glucides": 4, "lipides": 9}


def calculer_cible(sexe, age, poids, taille, activite, objectif, sport):
    """Retourne la cible du jour : calories, protéines, lipides, glucides (g)."""
    # 1) Métabolisme de base BMR (formule de Mifflin-St Jeor)
    base = 10 * poids + 6.25 * taille - 5 * age
    base += 5 if sexe == "Homme" else -161

    # 2) Calories totales selon activité et objectif
    kcal = base * FACTEURS_ACTIVITE[activite] + AJUSTEMENT_OBJECTIF[objectif]

    # 3) Répartition en macros
    proteines = PROTEINES_G_PAR_KG[sport] * poids
    lipides = PART_LIPIDES * kcal / KCAL_PAR_G["lipides"]
    glucides = (kcal - proteines * KCAL_PAR_G["proteines"]
                - lipides * KCAL_PAR_G["lipides"]) / KCAL_PAR_G["glucides"]

    return {
        "kcal": round(kcal),
        "proteines": round(proteines),
        "lipides": round(lipides),
        "glucides": round(glucides),
    }


if __name__ == "__main__":
    # Petit test : homme, 25 ans, 75 kg, 178 cm
    print(calculer_cible("Homme", 25, 75, 178, "Modéré", "Maintien", "Mixte"))