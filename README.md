# Nutrition du sportif à coût minimal — Algorithme génétique

Application Python qui compose un **menu journalier pour un sportif au coût
minimal** tout en respectant ses besoins caloriques et en macronutriments.
L'algorithme génétique (AG) est comparé à une solution de référence obtenue par
programmation linéaire (simplexe).

La base d'aliments utilisée par défaut provient d'un **scraping des prix
Monoprix Tunisie** : 532 produits relevés, décomposition nutritionnelle associée
par type d'aliment, et base finale de **46 aliments** avec prix au kg et valeurs
pour 100 g. L'ancienne base de 20 aliments reste disponible dans `aliments.csv`.

> **Contributeurs / agents** : l'avancement détaillé, les décisions produit, les
> règles de design et les points de vigilance sont documentés dans
> [`deepseek.md`](deepseek.md).

## Aperçu

| | |
|---|---|
| **Backend** | Python, FastAPI, NumPy, SciPy (HiGHS) |
| **Frontend** | React 18, Vite, Material UI 6 (Material Design 3), React Router, Recharts, Framer Motion |
| **Analytics** | Vercel Web Analytics (`@vercel/analytics/react`) |
| **Données** | Scraping Monoprix → 46 aliments (`web_scraping/aliments_nouvelle.csv`) |
| **Déploiement** | Vercel Services (frontend Vite + backend FastAPI) via `vercel.json` |

### Fonctionnalités

- Calcul personnalisé de la cible nutritionnelle (formule de Mifflin-St Jeor,
  niveau d'activité, objectif, type de sport).
- **Collecte web Monoprix** (`web_scraping/`) : scraping des prix et
  conditionnements, cache HTML local, respect de `robots.txt`.
- **Décomposition nutritionnelle** des produits : rattachement à un type
  d'aliment via une table de référence (kcal, protéines, glucides, lipides pour
  100 g) et calcul du prix au kg.
- Base finale de **46 aliments** (`web_scraping/aliments_nouvelle.csv`) avec
  prix, macros et quantités maximales (les prix ne sont pas modifiables dans
  l'interface).
- Optimisation du menu par algorithme génétique (coût minimal + pénalités).
- **Interface web React** (`frontend/`) : pages Profil, Aliments et Résultats,
  thème clair/sombre, responsive mobile/tablette/desktop, recherche et filtrage
  par catégorie, paramètres de l'AG (population, générations, mutation, graine).
- **API FastAPI** (`api.py`) : calcul de la cible, liste des aliments, options,
  lancement de l'optimisation (AG + simplexe).
- Courbe de convergence de l'AG (Recharts) et comparaison du coût de l'AG avec
  l'optimum du simplexe.
- Scripts exécutables sans interface pour tester chaque module.

## Structure du projet

| Fichier / dossier | Rôle |
|---|---|
| `aliments.py` | Chargement de la base d'aliments (par défaut `web_scraping/aliments_nouvelle.csv`) |
| `aliments.csv` | Ancienne base de 20 aliments (archive) |
| `profil.py` | Calcul de la cible nutritionnelle du sportif |
| `ag.py` | Algorithme génétique |
| `baseline.py` | Résolution exacte par programmation linéaire (SciPy) |
| `api.py` | Backend FastAPI pour l'interface web React |
| `requirements.txt` | Dépendances Python (`numpy`, `scipy`, `beautifulsoup4`, `fastapi`, `uvicorn`) |
| `web_scraping/` | Scraper Monoprix, tables de référence, construction et validation de la base |
| `frontend/` | Interface web React + Vite (MUI, React Router, Recharts, Framer Motion) |
| `frontend/src/api.js` | Unique point d'entrée réseau (`fetch` relatif `/api/...`) |
| `vercel.json` | Déploiement Vercel Services (service `frontend` Vite + service `backend` FastAPI) |
| `.python-version` | Version Python du runtime Vercel (`3.12`) |
| `deepseek.md` | Avancement, décisions produit et règles de design pour les agents |

### Pipeline de données (`web_scraping/`)

| Fichier | Rôle |
|---|---|
| `scraper_monoprix.py` | Scraper des produits Monoprix (prix, conditionnement, catégorie, date) |
| `produits_monoprix.csv` | 532 produits bruts issus du scraping (relevé du 2026-12-15) |
| `nutrition.py` | Reconnaissance du type d'aliment et chargement de la table de référence |
| `reference_nutrition.csv` | Table de référence : 46 types d'aliments, valeurs pour 100 g, mots-clés, exclusions |
| `construire_base.py` | Génère `aliments_nouvelle.csv` et `rapport_non_retenus.csv` |
| `aliments_nouvelle.csv` | Base finale : 46 aliments (prix au kg + décomposition calorique) |
| `rapport_non_retenus.csv` | Produits écartés et raison du rejet |
| `validation.py` | Contrôles qualité de la base + comparaison AG ancienne/nouvelle base |
| `brut/` | Cache HTML des pages téléchargées par le scraper (créé à l'exécution, ignoré par git) |

## Prérequis

- Python 3.10 ou plus récent
- `numpy`, `scipy`, `beautifulsoup4`, `fastapi`, `uvicorn` (voir `requirements.txt`)
- Node.js / npm (Node 18+) pour l'interface web React

## Installation

```bash
cd "chemin/vers/projet_nutrition_ag"
py -m pip install -r requirements.txt
```

> Sous Windows, utiliser `py` si la commande `python` pointe vers l'alias
> Microsoft Store. Sous Linux/macOS, remplacer `py` par `python3`.

## Utilisation

### Interface web React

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
   aliments (prix affichés en lecture seule).
3. Page **Résultats** : menu détaillé, coût AG, référence simplexe, écart en
   pourcentage, totaux vs cible et courbe de convergence.

Pour servir le build de production : `npm run build` puis `npm run preview`
(le backend FastAPI ne sert pas `frontend/dist/` directement ; le proxy `/api`
de `preview` prend le relais).

### Scripts en ligne de commande

```bash
py -X utf8 aliments.py    # vérifie le chargement de la base par défaut
py -X utf8 profil.py      # teste le calcul de la cible
py -X utf8 ag.py          # lance l'AG sur un profil d'exemple
py -X utf8 baseline.py    # calcule l'optimum par simplexe
```

L'option `-X utf8` force l'UTF-8 dans le terminal Windows et évite les accents
illisibles. Les scripts `ag.py` et `baseline.py` utilisent un profil codé en dur
et n'ont pas besoin de l'interface web.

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

| Activité | Jours/semaine (libellé interface) | Facteur |
|---|---|---|
| Sédentaire | 0 jour/semaine | 1,20 |
| Léger | 1–2 jours/semaine | 1,375 |
| Modéré | 3–4 jours/semaine | 1,55 |
| Intense | 5–6 jours/semaine | 1,725 |
| Très intense | 7 jours/semaine | 1,90 |

Les mentions entre parenthèses sont purement indicatives dans l'interface
(`LIBELLES_ACTIVITE` dans `ProfilForm.jsx`) ; la valeur envoyée à l'API reste
`Sédentaire`, `Léger`, etc.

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
  poissonnerie, conserves, pâtes/riz/légumes secs, huiles, lait, œufs, yaourts,
  pains).
- Filtrage par mots-clés : seuls les aliments adaptés aux sportifs sont retenus
  (sauces, biscuits, boissons sucrées, etc. exclus).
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
- `aliments.py` charge par défaut `web_scraping/aliments_nouvelle.csv` ;
  l'ancienne base `aliments.csv` reste disponible pour comparaison.

### 5. Algorithme génétique (`ag.py`)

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

Profil par défaut : homme, 25 ans, 75 kg, 178 cm, activité modérée, maintien,
sport mixte (cible : 2701 kcal, 135 g protéines, 75 g lipides, 371 g glucides).

| Indicateur | Nouvelle base (46 aliments, Monoprix) | Ancienne base (20 aliments) |
|---|---|---|
| Coût simplexe (continu) | 3,68 TND | 4,18 TND |
| Coût AG (graine 1) | 7,88 TND (pénalité nulle) | 5,03 TND (pénalité nulle) |
| Totaux AG (graine 1) | 2705 kcal, 135 P, 360 G, 77 L | — |
| Optimum discret (pas de 10 g) | à calculer (référence MILP prévue) | 4,27 TND |

> **Point d'attention** : sur la nouvelle base, l'écart entre l'AG (7,88 TND) et
> le simplexe (3,68 TND) est très important (+114 %). L'AG converge vers des
> optimums locaux ; c'est le chantier prioritaire d'amélioration (voir
> [Limites et perspectives](#limites-et-perspectives)).

Les résultats varient d'un lancement à l'autre lorsque aucune graine n'est
fixée. L'interface web et l'API permettent de renseigner une graine pour rendre
les résultats reproductibles.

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

## API et interface web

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
  - `ProfilForm` : profil sportif, cible et guide d'utilisation
  - `RepartitionCalorique` : carte « Calories totales » et répartition vers les
    cartes Protéines / Lipides / Glucides (grammes, kcal, % et barres)
  - `ParametresAG` : population, générations, taux de mutation, graine
  - `AlimentTable` : recherche, filtre par catégorie (chips), sélection ; prix en
    lecture seule ; cartes sur mobile, tableau sur desktop
  - `Resultats` : menu, coût AG vs simplexe, écart %, apports vs cible, alertes
    et courbe de convergence (`CourbeConvergence`, Recharts)
  - Layout responsive (`AppShell`, `TopBar`, `SideNav`, `BottomNav`, FAB),
    notifications `Snackbar` et thème clair/sombre (`ColorModeContext`)
- **Build** : `frontend/dist/` contient le build de production généré par
  `npm run build` (non versionné).

## Déploiement sur Vercel

Le projet se déploie en **un seul projet Vercel** avec
[Vercel Services](https://vercel.com/docs/services), configuré dans
`vercel.json` à la racine :

- service **`frontend`** (`root: "frontend/"`, framework Vite) : fichiers
  statiques + rewrite SPA `/(.*)` → `/index.html` pour `/profil`, `/aliments`
  et `/resultats` ;
- service **`backend`** (`root: "."`, framework FastAPI,
  `entrypoint: "api:app"`) : fonction Python serverless (`maxDuration: 60` s) ;
- rewrites racine : `/api/(.*)` → service `backend` (le chemin d'origine est
  conservé, donc les routes restent `/api/...`) et `/(.*)` → service `frontend`.
  Les appels sont same-origin : `frontend/src/api.js` et le CORS ne changent pas.

**Étapes** :

1. Pousser le dépôt sur GitHub (branche `scraping` ou `main`).
2. Vercel → **Add New… → Project** → importer le dépôt en laissant
   **Root Directory** à la racine (`.`), puis **Deploy**. Ne pas surcharger
   Build Command / Output Directory : chaque service utilise `vercel.json`.
3. Variante CLI : `npm i -g vercel`, `vercel login`, puis `vercel --prod` depuis
   la racine.
4. Activer **Web Analytics** dans l'onglet **Analytics** du projet Vercel
   (le composant `<Analytics />` de `@vercel/analytics/react` est déjà monté
   dans `frontend/src/main.jsx`).

Les étapes détaillées (test local avec `npx vercel@latest dev`, vérifications
après déploiement, limites) sont dans
[`deepseek.md`](deepseek.md#6-déploiement-vercel).

## Limites et perspectives

- **Écart AG / simplexe** : sur la nouvelle base, l'AG (7,88 TND) est très loin du
  simplexe (3,68 TND). Pistes : recherche locale (AG mémétique), mutation guidée,
  opérateur de réparation des solutions infaisables, multi-démarrage / plusieurs
  graines, référence MILP discrète (pas de 10 g).
- **Valeurs nutritionnelles génériques** : la décomposition provient d'une table de
  référence par type d'aliment, pas des étiquettes exactes des produits Monoprix.
- **Prix datés** : relevé unique du 2026-12-15, à rafraîchir périodiquement ; le
  scraper dépend de la structure HTML du site et de `robots.txt`.
- **Produits écartés** : 171 produits non retenus (151 non reconnus/exclus, 20 avec
  conditionnement illisible) ; certains formats (`400 g + 75 g gratuit`,
  « la botte », « tranches ») ne sont pas encore gérés.
- **Tests** : pas encore de tests automatisés.
- **Perspectives** : référence MILP discrète (pas de 10 g), export du menu,
  ajout d'aliments depuis l'interface, suivi de l'évolution des prix.

---

Pour toute modification : lire [`deepseek.md`](deepseek.md) (état d'avancement,
décisions produit, règles de design, checklist de validation).
