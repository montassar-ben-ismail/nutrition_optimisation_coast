# Nutrition du sportif à coût minimal — Algorithme génétique

Application Python qui compose un **menu journalier pour un sportif au coût minimal**
tout en respectant ses besoins caloriques et en macronutriments.
L'algorithme génétique (AG) est comparé à une solution de référence obtenue par
programmation linéaire (simplexe).

La base d'aliments utilisée par défaut provient désormais d'un **scraping des prix
Monoprix Tunisie** : 532 produits relevés, décomposition nutritionnelle associée
par type d'aliment, et base finale de **46 aliments** avec prix au kg et valeurs
pour 100 g. L'ancienne base de 20 aliments reste disponible dans `aliments.csv`.

## Statut du projet

*Dernière mise à jour : 16 décembre 2026*

| Volet | État | Détails |
|---|---|---|
| Calcul de la cible nutritionnelle (`profil.py`) | Terminé | Mifflin-St Jeor, activité, objectif, type de sport |
| Collecte et base d'aliments (`web_scraping/`) | Terminé | 532 produits scrapés → 46 aliments retenus, contrôles qualité sans erreur |
| Algorithme génétique (`ag.py`) | Fonctionnel, à améliorer | Converge vers des optimums locaux : écart important avec le simplexe |
| Référence simplexe (`baseline.py`) | Terminé | Optimum continu via SciPy HiGHS |
| Interface Tkinter (`gui.py`) | Terminé (alternative) | Toujours fonctionnelle ; l'interface web React est désormais l'interface principale |
| API FastAPI (`api.py`) | Terminé | Endpoints `/api/aliments`, `/api/options`, `/api/cible`, `/api/optimiser` |
| Interface web React (`frontend/`) | Terminé | 3 pages (Profil, Aliments, Résultats), thème clair/sombre, responsive, build dans `dist/` |
| Référence MILP discrète (pas de 10 g) | À faire | Pour comparer l'AG à l'optimum exact du problème discret |
| Tests automatisés | À faire | Aucun test automatisé pour le moment |

**Priorité en cours** : réduire l'écart entre l'AG et le simplexe sur la nouvelle
base (7,88 TND contre 3,68 TND, soit +114 %).

## Fonctionnalités

- Calcul personnalisé de la cible nutritionnelle (formule de Mifflin-St Jeor, niveau d'activité, objectif, type de sport).
- **Collecte web Monoprix** (`web_scraping/`) : scraping des prix et conditionnements, cache HTML local, respect de `robots.txt`.
- **Décomposition nutritionnelle** des produits : rattachement à un type d'aliment via une table de référence (kcal, protéines, glucides, lipides pour 100 g) et calcul du prix au kg.
- Base finale de **46 aliments** (`web_scraping/aliments_nouvelle.csv`) avec prix, macros et quantités maximales modifiables.
- Optimisation du menu par algorithme génétique (coût minimal + pénalités).
- **Interface web React** (`frontend/`) : pages Profil, Aliments et Résultats,
  navigation mobile/desktop, thème clair/sombre, recherche et filtrage par
  catégorie, paramètres de l'AG (population, générations, mutation, graine).
- **API FastAPI** (`api.py`) : calcul de la cible, liste des aliments, options,
  lancement de l'optimisation (AG + simplexe).
- Interface graphique Tkinter en 3 onglets (Profil, Aliments, Résultats),
  conservée comme alternative.
- Courbe de convergence de l'AG (Recharts côté web, matplotlib côté Tkinter).
- Comparaison du coût de l'AG avec l'optimum du simplexe.
- Scripts exécutables sans interface pour tester chaque module.

## Structure du projet

| Fichier | Rôle |
|---|---|
| `aliments.py` | Chargement de la base d'aliments (par défaut `web_scraping/aliments_nouvelle.csv`) |
| `aliments.csv` | Ancienne base de 20 aliments (archive) |
| `profil.py` | Calcul de la cible nutritionnelle du sportif |
| `ag.py` | Algorithme génétique |
| `baseline.py` | Résolution exacte par programmation linéaire (SciPy) |
| `api.py` | Backend FastAPI pour l'interface web React |
| `gui.py` | Interface graphique Tkinter (alternative) |
| `frontend/` | Interface web React + Vite (MUI, React Router, Recharts, Framer Motion) |
| `frontend/src/App.jsx` | État global, validation, appels API et routes `/profil`, `/aliments`, `/resultats` |
| `frontend/src/components/` | `ProfilForm`, `ParametresAG`, `AlimentTable`, `Resultats`, `CourbeConvergence`, layout et composants UI |
| `frontend/dist/` | Build de production généré par `npm run build` |
| `requirements.txt` | Dépendances Python (dont `fastapi` et `uvicorn`) |
| `web_scraping/scraper_monoprix.py` | Scraper des produits Monoprix (prix, conditionnement, catégorie, date) |
| `web_scraping/produits_monoprix.csv` | 532 produits bruts issus du scraping (relevé du 2026-12-15) |
| `web_scraping/nutrition.py` | Reconnaissance du type d'aliment et chargement de la table de référence |
| `web_scraping/reference_nutrition.csv` | Table de référence : 46 types d'aliments, valeurs pour 100 g, mots-clés, exclusions |
| `web_scraping/construire_base.py` | Génère `aliments_nouvelle.csv` et `rapport_non_retenus.csv` |
| `web_scraping/aliments_nouvelle.csv` | Base finale : 46 aliments (prix au kg + décomposition calorique) |
| `web_scraping/rapport_non_retenus.csv` | Produits écartés et raison du rejet |
| `web_scraping/validation.py` | Contrôles qualité de la base + comparaison AG ancienne/nouvelle base |
| `web_scraping/brut/` | Cache HTML des pages téléchargées par le scraper (créé à l'exécution) |

## Prérequis

- Python 3.10 ou plus récent
- `numpy`, `matplotlib`, `scipy`, `beautifulsoup4`, `fastapi`, `uvicorn` (voir `requirements.txt`)
- Tkinter (inclus dans l'installation standard de Python) pour l'interface de bureau
- Node.js / npm (Node 18+) pour l'interface web React

## Installation

```bash
cd "chemin/vers/projet_nutrition_ag"
py -m pip install -r requirements.txt
```

> Sous Windows, utiliser `py` si la commande `python` pointe vers l'alias
> Microsoft Store. Sous Linux/macOS, remplacer `py` par `python3`.

## Utilisation

### Interface web React (principale)

Deux terminaux sont nécessaires : le backend FastAPI et le frontend Vite.

```bash
# Terminal 1 — backend (depuis projet_nutrition_ag/)
py -m pip install -r requirements.txt
py -m uvicorn api:app --reload

# Terminal 2 — frontend (depuis projet_nutrition_ag/frontend/)
npm install
npm run dev
```

Ouvrir ensuite <http://localhost:5173>. Le serveur Vite redirige les appels
`/api/*` vers `http://127.0.0.1:8000`.

1. Page **Profil** : saisir le profil du sportif, calculer la cible et ajuster
   les paramètres de l'AG (population, générations, taux de mutation, graine
   optionnelle pour la reproductibilité).
2. Page **Aliments** : rechercher et filtrer par catégorie, cocher/décocher les
   aliments, modifier les prix et les quantités maximales.
3. Page **Résultats** : menu détaillé, coût AG, référence simplexe, écart en
   pourcentage, totaux vs cible et courbe de convergence.

Pour servir le build de production : `npm run build` puis `npm run preview`
(ou servir `frontend/dist/` derrière le backend).

### Interface graphique Tkinter (alternative)

```bash
py gui.py
```

1. Onglet **Profil** : saisir sexe, âge, poids, taille, activité, objectif et
   type de sport, puis cliquer sur **Calculer la cible**.
2. Onglet **Aliments** : cocher les aliments autorisés, modifier si besoin les
   prix et les quantités maximales (46 aliments issus de la base Monoprix).
3. Cliquer sur **Optimiser le menu (algorithme génétique)**.

Les résultats s'affichent dans l'onglet **Résultats** : menu détaillé, coût AG,
référence simplexe, écart en pourcentage, totaux nutritionnels et courbe de
convergence.

### Scripts en ligne de commande

```bash
py -X utf8 aliments.py    # vérifie le chargement de la base par défaut
py -X utf8 profil.py      # teste le calcul de la cible
py -X utf8 ag.py          # lance l'AG sur un profil d'exemple
py -X utf8 baseline.py    # calcule l'optimum par simplexe
```

L'option `-X utf8` force l'UTF-8 dans le terminal Windows et évite les accents
illisibles. Les scripts `ag.py` et `baseline.py` utilisent un profil codé en dur
et n'ont pas besoin de la GUI.

### Pipeline web scraping Monoprix

```bash
# 1) Collecte des prix (cache HTML dans web_scraping/brut/)
py -X utf8 web_scraping/scraper_monoprix.py

# 2) Construction de la base nutritionnelle (prix + macros)
py -X utf8 web_scraping/construire_base.py
#    option : --par-type N pour garder les N produits les moins chers par type

# 3) Contrôles qualité
py -X utf8 web_scraping/validation.py

# 4) Comparaison AG sur l'ancienne et la nouvelle base
py -X utf8 web_scraping/validation.py --comparer
```

Le scraper peut être relancé avec `--sans-cache` pour forcer le téléchargement,
`--max-pages` pour limiter le nombre de pages par catégorie et `--sortie` pour
changer le fichier de sortie.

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

### 2. Collecte des prix Monoprix (`scraper_monoprix.py`)

- 11 catégories du site `courses.monoprix.tn` (fruits, légumes, boucherie,
  poissonnerie, conserves, pâtes/riz/légumes secs, huiles, lait, œufs, yaourts, pains).
- Filtrage par mots-clés : seuls les aliments adaptés aux sportifs sont retenus
  (les sauces, biscuits, boissons sucrées, etc. sont exclus).
- Extraction du nom, prix (TND), conditionnement, catégorie et date de relevé.
- Cache HTML dans `web_scraping/brut/` pour éviter de retélécharger les pages ;
  pause entre les requêtes et lecture de `robots.txt`.
- Résultat : `produits_monoprix.csv` — **532 produits** relevés le 2026-12-15.

### 3. Décomposition nutritionnelle (`nutrition.py` + `reference_nutrition.csv`)

- `reference_nutrition.csv` décrit **46 types d'aliments** avec, pour 100 g :
  `kcal`, `proteines`, `glucides`, `lipides`, plus `max_g` (quantité max/jour),
  `categorie`, `densite` (pour les liquides : huiles, lait) et `poids_unite_g`
  (œufs, kiwi, salade).
- Chaque produit est rattaché à un type par mots-clés présents dans le nom
  (`mots_cles`, alternatives séparées par `|`, mots obligatoires reliés par `+`)
  et par liste d'exclusions (`exclure`).
- Le mot `conserve` (déduit de la catégorie) distingue les conserves des produits
  secs (ex. pois chiches secs vs conserve).
- Le conditionnement n'est utilisé qu'en second recours pour les produits laitiers
  (ex. `Yaourt ... - nature`) afin d'éviter les confusions avec les arômes
  (`Pomme-Vanille`, etc.).
- Calculs : prix au kg à partir du prix et du conditionnement (`le kg`,
  `500 g`, `3 x 160 g`, `1 L`, `0,9 L`, `5 Litres`, `la pièce`, `6 pièces`, …),
  conversion des litres en kg via la densité, poids total via le poids unitaire
  pour les produits vendus à la pièce/aux œufs.

### 4. Construction et validation de la base (`construire_base.py`, `validation.py`)

- `construire_base.py` regroupe les produits par type, **garde le produit le
  moins cher par type** (`--par-type 1` par défaut) et écrit :
  - `aliments_nouvelle.csv` : **46 aliments** au format de l'ancienne base, avec
    colonnes supplémentaires (`categorie`, `produit_source`, `date_releve`,
    `source_nutrition`) ;
  - `rapport_non_retenus.csv` : **171 produits** écartés, dont 151 non reconnus /
    exclus (sauces, produits sucrés, etc.) et 20 avec un conditionnement illisible.
- Bilan : 532 produits lus → 171 rejetés → 315 variantes reconnues mais plus
  chères que le produit retenu pour leur type → **46 aliments**.
- `validation.py` contrôle : valeurs numériques présentes, noms uniques, valeurs
  non négatives, cohérence `protéines + glucides + lipides ≤ 100 g`, cohérence
  kcal/macros, prix au kg plausible, `max_g` suffisant.
- `aliments.py` charge par défaut `web_scraping/aliments_nouvelle.csv` ; l'ancienne
  base `aliments.csv` reste disponible pour comparaison.

### 5. Algorithme génétique (`ag.py`)

- **Chromosome** : un entier par aliment, en pas de 10 g, borné par
  `max_g // 10`.
- **Population initiale** : tirages aléatoires rendus creux (40 % de gènes à 0).
- **Fitness à minimiser** : `coût + λ × pénalité`, avec `λ = 200`.
- **Pénalités** : calories hors de ±2 %, protéines inférieures à la cible, glucides hors de ±10 %, lipides hors de la bande 20–35 % des calories.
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

### 6. Référence exacte (`baseline.py`)

Le simplexe minimise le coût sous les mêmes contraintes que l'AG, mais avec des
quantités **continues en grammes**. L'AG travaillant par pas de 10 g, le simplexe
fournit une borne inférieure du coût, pas exactement l'optimum du problème discret.

## Format des données

`web_scraping/aliments_nouvelle.csv` contient les colonnes suivantes (les sept
premières sont celles attendues par `aliments.py`, les suivantes sont
informatives) :

```csv
nom,prix_kg,kcal,proteines,glucides,lipides,max_g,categorie,produit_source,date_releve,source_nutrition
Poulet entier,9.49,195.0,19.0,0.0,13.0,300.0,Viandes,Poulet pac djaija,2026-12-15,table générique
```

Les valeurs nutritionnelles sont données pour 100 g, le prix en TND/kg et
`max_g` en grammes par jour. L'ancienne base `aliments.csv` utilise le même
format minimal `nom,prix_kg,kcal,proteines,glucides,lipides,max_g`.

## Résultats de référence

Profil par défaut : homme, 25 ans, 75 kg, 178 cm, activité modérée, maintien, sport mixte
(cible : 2701 kcal, 135 g protéines, 75 g lipides, 371 g glucides).

| Indicateur | Nouvelle base (46 aliments, Monoprix) | Ancienne base (20 aliments) |
|---|---|---|
| Coût simplexe (continu) | 3,68 TND | 4,18 TND |
| Coût AG (graine 1) | 7,88 TND (pénalité nulle) | 5,03 TND (pénalité nulle) |
| Totaux AG (graine 1) | 2705 kcal, 135 P, 360 G, 77 L | — |
| Optimum discret (pas de 10 g) | à calculer (référence MILP prévue) | 4,27 TND |

> **Point d'attention** : sur la nouvelle base, l'écart entre l'AG (7,88 TND) et le
> simplexe (3,68 TND) est très important (+114 %). L'AG converge vers des optimums
> locaux ; c'est le chantier prioritaire d'amélioration (voir Limites et perspectives).

Les résultats varient d'un lancement à l'autre lorsque aucune graine n'est
fixée. L'interface web et l'API permettent de renseigner une graine ; l'interface
Tkinter n'offre pas encore cette option.

## Vérification rapide

```bash
py -X utf8 profil.py
# {'kcal': 2701, 'proteines': 135, 'lipides': 75, 'glucides': 371}

py -X utf8 baseline.py
# Coût optimal (simplexe) : 3.68 TND

py -X utf8 ag.py
# Coût : 7.88 TND | pénalité : 0.0000

py -X utf8 web_scraping/validation.py
# 46 aliments contrôlés.
# Aucun problème détecté.
```

## Interface web React (implémentée)

L'interface Tkinter a été complétée par une interface web React communicant avec
le backend Python.

- **Backend** — `api.py` (FastAPI) :
  - `GET /api/aliments` : liste des aliments (prix, macros, max, catégorie)
  - `GET /api/options` : valeurs possibles pour le profil (sexes, activités,
    objectifs, sports)
  - `POST /api/cible` : calcul de la cible à partir du profil
  - `POST /api/optimiser` : lancement de l'AG + simplexe, retour du menu, du coût,
    de la pénalité, des totaux, de la courbe de convergence et de la référence
  - CORS autorisé pour `http://localhost:5173` et `http://127.0.0.1:5173`
- **Frontend** — dossier `frontend/` (React 18 + Vite, MUI, React Router,
  Recharts, Framer Motion) :
  - `ProfilForm` : profil sportif et affichage de la cible
  - `ParametresAG` : population, générations, taux de mutation, graine
  - `AlimentTable` : recherche, filtre par catégorie, sélection des aliments,
    prix et quantités max modifiables
  - `Resultats` : menu, coût AG vs simplexe, écart %, totaux vs cible
  - `CourbeConvergence` : graphique Recharts de la fitness par génération
  - Layout responsive (`TopBar`, `SideNav`, `BottomNav`, bouton flottant
    d'optimisation), notifications et thème clair/sombre
- **Build** : `frontend/dist/` contient un build de production à jour.

## Limites et perspectives

- **Écart AG / simplexe** : sur la nouvelle base, l'AG (7,88 TND) est très loin du
  simplexe (3,68 TND). Pistes : recherche locale (AG mémétique), mutation guidée,
  opérateur de réparation des solutions infaisables, multi-démarrage / plusieurs
  graines, référence MILP discrète (pas de 10 g) pour une comparaison plus juste.
- **Valeurs nutritionnelles génériques** : la décomposition provient d'une table de
  référence par type d'aliment, pas des étiquettes exactes des produits Monoprix.
- **Prix datés** : relevé unique du 2026-12-15, à rafraîchir périodiquement ; le
  scraper dépend de la structure HTML du site et de `robots.txt`.
- **Produits écartés** : 171 produits non retenus (151 non reconnus/exclus, 20 avec
  conditionnement illisible) ; certains formats (`400 g + 75 g gratuit`,
  « la botte », « tranches ») ne sont pas encore gérés.
- **GUI Tkinter** : la grille de 46 aliments peut déborder de la fenêtre ;
  l'interface web React (responsive) est désormais l'interface principale.
- **Reproductibilité** : une graine est disponible dans l'interface web et l'API
  (`graine`), mais reste absente de l'interface Tkinter.
- **Tests** : pas encore de tests automatisés.
- **Perspectives** : référence MILP discrète (pas de 10 g), export du menu,
  ajout d'aliments depuis l'interface, suivi de l'évolution des prix.
- **Reverse proxy** : `frontend/vite.config.js` contient un `allowedHosts`
  spécifique à un tunnel ngrok de développement, à adapter ou retirer pour un
  autre déploiement.
