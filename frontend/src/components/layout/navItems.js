import PersonRoundedIcon from '@mui/icons-material/PersonRounded'
import RestaurantRoundedIcon from '@mui/icons-material/RestaurantRounded'
import InsightsRoundedIcon from '@mui/icons-material/InsightsRounded'

export const NAV_ITEMS = [
  {
    path: '/profil',
    label: 'Profil',
    icon: PersonRoundedIcon,
    title: 'Profil du sportif',
    subtitle: 'Calculez votre cible nutritionnelle personnalisée',
  },
  {
    path: '/aliments',
    label: 'Aliments',
    icon: RestaurantRoundedIcon,
    title: 'Base alimentaire',
    subtitle: 'Recherchez, filtrez et ajustez vos aliments',
  },
  {
    path: '/resultats',
    label: 'Résultats',
    icon: InsightsRoundedIcon,
    title: 'Résultats de l’optimisation',
    subtitle: 'Menu proposé, apports et convergence de l’AG',
  },
]
