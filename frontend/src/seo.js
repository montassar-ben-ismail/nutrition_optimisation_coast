// Méta SEO mises à jour à chaque changement de route (titre, description,
// canonical, Open Graph). En production, ces valeurs seront aussi pré-rendues
// côté HTML par route pour les robots qui n'exécutent pas JavaScript.

export const SITE_URL = 'https://nutritionoptimisationcost.vercel.app'

const PAGES = {
  '/profil': {
    title: 'Profil du sportif — NutriSport',
    description:
      'Calculez votre cible calorique et vos macronutriments (protéines, glucides, lipides) selon votre profil, votre activité et votre sport.',
  },
  '/aliments': {
    title: 'Base alimentaire — NutriSport',
    description:
      'Explorez 46 aliments avec leurs valeurs nutritionnelles pour 100 g et leurs prix au kg (relevé Monoprix Tunisie, en TND).',
  },
  '/resultats': {
    title: 'Résultats de l’optimisation — NutriSport',
    description:
      'Menu journalier au coût minimal par algorithme génétique, comparaison avec la référence en programmation linéaire et courbe de convergence.',
  },
}

function definirMeta(attribut, cle, valeur) {
  let balise = document.head.querySelector(`meta[${attribut}="${cle}"]`)
  if (!balise) {
    balise = document.createElement('meta')
    balise.setAttribute(attribut, cle)
    document.head.appendChild(balise)
  }
  balise.setAttribute('content', valeur)
}

export function appliquerSeo(pathname) {
  const page = PAGES[pathname] ?? PAGES['/profil']
  const chemin = PAGES[pathname] ? pathname : '/profil'
  const url = `${SITE_URL}${chemin}`

  document.title = page.title
  definirMeta('name', 'description', page.description)
  definirMeta('property', 'og:title', page.title)
  definirMeta('property', 'og:description', page.description)
  definirMeta('property', 'og:url', url)

  let canonical = document.head.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.appendChild(canonical)
  }
  canonical.href = url
}
