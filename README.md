# Nutrition du sportif à coût minimal — Algorithme génétique

Application Python qui compose un **menu journalier pour un sportif au coût minimal**
tout en respectant ses besoins caloriques et en macronutriments.
L'algorithme génétique (AG) est comparé à une solution de référence obtenue par
programmation linéaire (simplexe).

## Fonctionnalités

- Calcul personnalisé de la cible nutritionnelle (formule de Mifflin-St Jeor,
  niveau d'activité, objectif, type de sport).
- Base de 20 aliments avec prix et quantités maximales modifiables.
- Optimisation du menu par algorithme génétique (coût minimal + pénalités).
- Interface graphique Tkinter en 3 onglets : Profil, Aliments, Résultats.
- Courbe de convergence de l'AG.
- Comparaison du coût de l'AG avec l'optimum du simplexe.
- Scripts exécutables sans interface pour tester chaque module.

## Structure du projet

| Fichier | Rôle |
|---|---|
| `aliments.csv` | Base de données des aliments (prix, macros, quantité max) |
| `aliments.py` | Chargement du CSV en liste de dictionnaires |
| `profil.py` | Calcul de la cible nutritionnelle du sportif |
| `ag.py` | Algorithme génétique |
| `baseline.py` | Résolution exacte par programmation linéaire (SciPy) |
| `gui.py` | Interface graphique Tkinter |
| `requirements.txt` | Dépendances Python |

## Prérequis

- Python 3.10 ou plus récent
- `numpy`, `matplotlib`, `scipy`
- Tkinter (inclus dans l'installation standard de Python)

## Installation

```bash
cd "chemin/vers/projet_nutrition_ag"
py -m pip install -r requirements.txt
```

> Sous Windows, utiliser `py` si la commande `python` pointe vers l'alias
> Microsoft Store. Sous Linux/macOS, remplacer `py` par `python3`.

## Utilisation

### Interface graphique (recommandé)

```bash
py gui.py
```

1. Onglet **Profil** : saisir sexe, âge, poids, taille, activité, objectif et
   type de sport, puis cliquer sur **Calculer la cible**.
2. Onglet **Aliments** : cocher les aliments autorisés, modifier si besoin les
   prix et les quantités maximales.
3. Cliquer sur **Optimiser le menu (algorithme génétique)**.

Les résultats s'affichent dans l'onglet **Résultats** : menu détaillé, coût AG,
référence simplexe, écart en pourcentage, totaux nutritionnels et courbe de
convergence.

### Scripts en ligne de commande

```bash
py -X utf8 aliments.py    # vérifie le chargement du CSV
py -X utf8 profil.py      # teste le calcul de la cible
py -X utf8 ag.py          # lance l'AG sur un profil d'exemple
py -X utf8 baseline.py    # calcule l'optimum par simplexe
```

L'option `-X utf8` force l'UTF-8 dans le terminal Windows et évite les accents
illisibles. Les scripts `ag.py` et `baseline.py` utilisent un profil codé en dur
et n'ont pas besoin de la GUI.

## Fonctionnement

### 1. Cible nutritionnelle (`profil.py`)

- Métabolisme de base (Mifflin-St Jeor) :
  `BMR = 10 × poids + 6,25 × taille − 5 × âge + (5 si homme, −161 si femme)`
- Calories totales : `BMR × facteur d'activité + ajustement objectif`
- Protéines : `g/kg × poids`
- Lipides : `25 % des calories / 9`
- Glucides : reste des calories, `(kcal − 4×protéines − 9×lipides) / 4`

| Activité | Facteur |
|---|---|
| Sédentaire | 1,20 |
| Léger | 1,375 |
| Modéré | 1,55 |
| Intense | 1,725 |
| Très intense | 1,90 |

| Objectif | Ajustement |
|---|---|
| Maintien | 0 kcal |
| Prise de masse | +400 kcal |
| Perte de poids | −400 kcal |

| Sport | Protéines (g/kg) |
|---|---|
| Endurance | 1,4 |
| Mixte | 1,8 |
| Force | 2,0 |

### 2. Algorithme génétique (`ag.py`)

- **Chromosome** : un entier par aliment, en pas de 10 g, borné par
  `max_g // 10`.
- **Population initiale** : tirages aléatoires rendus creux (40 % de gènes à 0).
- **Fitness à minimiser** : `coût + λ × pénalité`, avec `λ = 200`.
- **Pénalités** : calories hors de ±2 %, protéines inférieures à la cible,
  glucides hors de ±10 %, lipides hors de la bande 20–35 % des calories.
- **Sélection** : tournoi de taille 3.
- **Croisement** : uniforme, probabilité 0,8.
- **Mutation** : probabilité 0,10 ; valeur aléatoire ou ajustement de ±1 à 3 pas.
- **Élitisme** : 2 meilleurs individus conservés.

| Paramètre | Valeur par défaut |
|---|---|
| Taille de population | 100 |
| Générations | 300 |
| Probabilité de croisement | 0,8 |
| Probabilité de mutation | 0,10 |
| Élitisme | 2 |
| Pénalité λ | 200 |

### 3. Référence exacte (`baseline.py`)

Le simplexe minimise le coût sous les mêmes contraintes que l'AG, mais avec des
quantités **continues en grammes**. L'AG travaillant par pas de 10 g, le simplexe
fournit une borne inférieure du coût, pas exactement l'optimum du problème discret.

## Format des données

`aliments.csv` contient les colonnes suivantes :

```csv
nom,prix_kg,kcal,proteines,glucides,lipides,max_g
Poulet (blanc),22,120,22.5,0,2.6,400
```

Les valeurs nutritionnelles sont données pour 100 g, le prix en TND/kg et
`max_g` en grammes par jour.

## Résultats de référence

Profil par défaut : homme, 25 ans, 75 kg, 178 cm, activité modérée, maintien, sport mixte.

| Indicateur | Valeur |
|---|---|
| Cible | 2701 kcal, 135 g protéines, 75 g lipides, 371 g glucides |
| Coût simplexe (continu) | 4,18 TND |
| Coût AG (graine 1) | 5,03 TND, pénalité nulle |
| Optimum discret (pas de 10 g) | 4,27 TND |

Les résultats de la GUI varient d'un lancement à l'autre car aucune graine
aléatoire n'y est fixée.

## Vérification rapide

```bash
py -X utf8 profil.py
# {'kcal': 2701, 'proteines': 135, 'lipides': 75, 'glucides': 371}

py -X utf8 baseline.py
# Coût optimal (simplexe) : 4.18 TND
```

## Limites et perspectives

- L'AG converge vers des optimums locaux : écart d'environ 14 à 27 % avec le
  simplexe selon la graine (meilleur résultat observé : 4,44 TND sur 50 graines).
- La comparaison GUI utilise le simplexe continu, moins favorable à l'AG que
  l'optimum discret réel.
- Pas encore de tests automatisés.
- Améliorations possibles : recherche locale (AG mémétique), opérateur de
  réparation des solutions infaisables, affichage de la graine, export du menu,
  ajout d'aliments depuis l'interface.
