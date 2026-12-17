import {
  Alert,
  Box,
  CircularProgress,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  useMediaQuery,
} from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import LocalFireDepartmentRoundedIcon from '@mui/icons-material/LocalFireDepartmentRounded'
import FitnessCenterRoundedIcon from '@mui/icons-material/FitnessCenterRounded'
import GrainRoundedIcon from '@mui/icons-material/GrainRounded'
import WaterDropRoundedIcon from '@mui/icons-material/WaterDropRounded'
import SavingsRoundedIcon from '@mui/icons-material/SavingsRounded'
import ScienceRoundedIcon from '@mui/icons-material/ScienceRounded'
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded'
import RestaurantRoundedIcon from '@mui/icons-material/RestaurantRounded'
import TrackChangesRoundedIcon from '@mui/icons-material/TrackChangesRounded'
import ShowChartRoundedIcon from '@mui/icons-material/ShowChartRounded'
import InsightsRoundedIcon from '@mui/icons-material/InsightsRounded'
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded'
import Card from './ui/Card.jsx'
import Button from './ui/Button.jsx'
import Chip from './ui/Chip.jsx'
import StatCard from './ui/StatCard.jsx'
import CourbeConvergence from './CourbeConvergence.jsx'
import { RADIUS } from '../theme.js'

const NUTRIMENTS = [
  {
    key: 'kcal',
    label: 'Calories',
    unit: 'kcal',
    icon: LocalFireDepartmentRoundedIcon,
    colorKey: 'primary',
  },
  {
    key: 'proteines',
    label: 'Protéines',
    unit: 'g',
    icon: FitnessCenterRoundedIcon,
    colorKey: 'secondary',
  },
  {
    key: 'glucides',
    label: 'Glucides',
    unit: 'g',
    icon: GrainRoundedIcon,
    colorKey: 'tertiary',
  },
  {
    key: 'lipides',
    label: 'Lipides',
    unit: 'g',
    icon: WaterDropRoundedIcon,
    colorKey: 'success',
  },
]

function EnTeteSection({ icon: Icon, titre, sousTitre, action }) {
  const theme = useTheme()
  const p = theme.palette
  const isDark = p.mode === 'dark'
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 1.5,
        flexWrap: 'wrap',
        mb: 2,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: `${RADIUS.md}px`,
            display: 'grid',
            placeItems: 'center',
            bgcolor: alpha(p.primary.main, isDark ? 0.22 : 0.09),
            color: isDark ? '#C5CAE9' : p.primary.main,
            flexShrink: 0,
          }}
        >
          <Icon sx={{ fontSize: 21 }} />
        </Box>
        <Box>
          <Typography variant="h5" component="h2" sx={{ fontWeight: 500, lineHeight: 1.25 }}>
            {titre}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {sousTitre}
          </Typography>
        </Box>
      </Box>
      {action}
    </Box>
  )
}

export default function Resultats({
  resultat,
  cible,
  chargement = false,
  onOptimiser,
  onOuvrirAliments,
}) {
  const theme = useTheme()
  const p = theme.palette
  const isDark = p.mode === 'dark'
  const petitEcran = useMediaQuery(theme.breakpoints.down('sm'))

  if (!resultat) {
    return (
      <Card hero sx={{ borderStyle: 'dashed' }}>
        <Box
          sx={{
            p: { xs: 3, sm: 5 },
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 2,
          }}
        >
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: `${RADIUS.xl}px`,
              display: 'grid',
              placeItems: 'center',
              bgcolor: p.tertiaryContainer,
              color: p.onTertiaryContainer,
            }}
          >
            <InsightsRoundedIcon sx={{ fontSize: 32 }} />
          </Box>
          <Typography variant="headlineLarge" component="h2" sx={{ fontWeight: 500 }}>
            Aucun menu optimisé pour l’instant
          </Typography>
          <Typography variant="bodyLarge" color="text.secondary" sx={{ maxWidth: 560 }}>
            Lancez l’algorithme génétique pour obtenir un menu journalier au coût minimal, comparé à
            la solution de référence du simplexe.
          </Typography>
          <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', justifyContent: 'center', mt: 1 }}>
            <Button
              variant="filled"
              size="large"
              startIcon={
                chargement ? <CircularProgress size={18} color="inherit" /> : <AutoAwesomeRoundedIcon />
              }
              onClick={onOptimiser}
              disabled={chargement}
            >
              {chargement ? 'Optimisation en cours…' : 'Lancer l’optimisation'}
            </Button>
            <Button
              variant="tonal"
              size="large"
              startIcon={<RestaurantRoundedIcon />}
              onClick={onOuvrirAliments}
            >
              Choisir les aliments
            </Button>
          </Box>
          <Typography variant="caption" color="text.secondary">
            Astuce : définissez une graine dans les paramètres AG pour un résultat reproductible.
          </Typography>
        </Box>
      </Card>
    )
  }

  const t = resultat.totaux
  const c = resultat.cible || cible || { kcal: 0, proteines: 0, glucides: 0, lipides: 0 }
  const ref = resultat.reference
  const historique = resultat.historique || []
  const fitnessFinale = historique.length ? historique[historique.length - 1] : resultat.fitness
  const couleurs = {
    primary: p.primary.main,
    secondary: p.secondary.main,
    tertiary: p.tertiary.main,
    success: p.success.main,
  }

  const ecartEleve = ref && Math.abs(ref.ecart_pct) > 25

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box
        sx={{
          display: 'grid',
          gap: 2,
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, minmax(0, 1fr))',
            md: 'repeat(4, minmax(0, 1fr))',
          },
        }}
      >
        <StatCard
          label="Coût AG"
          value={`${resultat.cout.toFixed(2)} TND`}
          helper="par jour"
          icon={SavingsRoundedIcon}
          tone="primary"
        />
        <StatCard
          label="Référence simplexe"
          value={ref ? `${ref.cout.toFixed(2)} TND` : 'Indisponible'}
          helper="borne inférieure continue"
          icon={ScienceRoundedIcon}
          tone="secondary"
          delay={0.05}
        />
        <StatCard
          label="Écart de l’AG"
          value={ref ? `${ref.ecart_pct >= 0 ? '+' : ''}${ref.ecart_pct.toFixed(1)} %` : '—'}
          helper="par rapport au simplexe"
          icon={TrendingUpRoundedIcon}
          tone={ref && Math.abs(ref.ecart_pct) > 25 ? 'warning' : 'success'}
          delay={0.1}
        />
        <StatCard
          label="Pénalité"
          value={resultat.penalite.toFixed(4)}
          helper={resultat.penalite > 0 ? 'contraintes non satisfaites' : 'toutes contraintes respectées'}
          icon={resultat.penalite > 0 ? ErrorOutlineRoundedIcon : CheckCircleRoundedIcon}
          tone={resultat.penalite > 0 ? 'error' : 'success'}
          delay={0.15}
        />
      </Box>

      {resultat.penalite > 0 && (
        <Alert severity="warning">
          La cible n’est pas entièrement atteinte avec cette sélection. Autorisez davantage d’aliments
          ou augmentez les quantités maximales.
        </Alert>
      )}

      {ecartEleve && (
        <Alert severity="info">
          L’écart avec le simplexe reste élevé : l’AG travaille par pas de 10 g et peut converger vers
          un optimum local. Essayez une autre graine ou augmentez le nombre de générations.
        </Alert>
      )}

      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1.55fr) minmax(0, 1fr)' },
          alignItems: 'start',
        }}
      >
        <Card sx={{ overflow: 'hidden' }}>
          <Box sx={{ p: { xs: 2.5, sm: 3 }, pb: { xs: 1.5, sm: 2 } }}>
            <EnTeteSection
              icon={RestaurantRoundedIcon}
              titre="Menu proposé"
              sousTitre={`${resultat.menu.length} aliments · ${resultat.cout.toFixed(2)} TND par jour`}
              action={<Chip label={`${resultat.menu.length} aliments`} tone="tonal" />}
            />
          </Box>

          {petitEcran ? (
            <Box sx={{ px: 2, pb: 2.5, display: 'flex', flexDirection: 'column', gap: 1 }}>
              {resultat.menu.map((m) => (
                <Box
                  key={m.nom}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 1.5,
                    p: 1.25,
                    borderRadius: `${RADIUS.sm}px`,
                    bgcolor: alpha(p.primary.main, isDark ? 0.12 : 0.04),
                    border: `1px solid ${p.outlineVariant}`,
                  }}
                >
                  <Box sx={{ minWidth: 0 }}>
                    <Typography sx={{ fontWeight: 500, fontSize: '.9rem', lineHeight: 1.3 }}>
                      {m.nom}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {Math.round(m.grammes)} g
                    </Typography>
                  </Box>
                  <Typography sx={{ fontWeight: 600, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>
                    {m.cout.toFixed(2)} TND
                  </Typography>
                </Box>
              ))}
            </Box>
          ) : (
            <TableContainer sx={{ overflowX: 'auto', overflowY: 'hidden' }}>
              <Table size="small" aria-label="Menu proposé par l'algorithme génétique">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ pl: { xs: 2.5, sm: 3 } }}>Aliment</TableCell>
                    <TableCell align="right">Quantité (g)</TableCell>
                    <TableCell align="right" sx={{ pr: { xs: 2.5, sm: 3 } }}>
                      Coût (TND)
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {resultat.menu.map((m) => (
                    <TableRow key={m.nom} hover>
                      <TableCell sx={{ pl: { xs: 2.5, sm: 3 } }}>
                        <Typography sx={{ fontWeight: 500, fontSize: '.9rem' }}>{m.nom}</Typography>
                      </TableCell>
                      <TableCell align="right" sx={{ fontVariantNumeric: 'tabular-nums', color: 'text.secondary' }}>
                        {Math.round(m.grammes)} g
                      </TableCell>
                      <TableCell
                        align="right"
                        sx={{
                          pr: { xs: 2.5, sm: 3 },
                          fontWeight: 500,
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {m.cout.toFixed(2)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}

          <Box
            sx={{
              px: { xs: 2.5, sm: 3 },
              py: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 2,
              borderTop: `1px solid ${p.outlineVariant}`,
              bgcolor: alpha(p.primary.main, isDark ? 0.1 : 0.035),
            }}
          >
            <Typography variant="labelLarge" color="text.secondary">
              Total journalier
            </Typography>
            <Typography sx={{ fontWeight: 600, color: p.primary.main, fontVariantNumeric: 'tabular-nums' }}>
              {resultat.cout.toFixed(2)} TND / jour
            </Typography>
          </Box>
        </Card>

        <Card>
          <Box sx={{ p: { xs: 2.5, sm: 3 } }}>
            <EnTeteSection
              icon={TrackChangesRoundedIcon}
              titre="Apports vs cible"
              sousTitre="Totaux obtenus comparés à votre cible nutritionnelle."
            />
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              {NUTRIMENTS.map((n) => {
                const obtenu = Number(t[n.key] ?? 0)
                const cibleVal = Number(c[n.key] ?? 0)
                const ratio = cibleVal > 0 ? (obtenu / cibleVal) * 100 : 0
                const delta = ratio - 100
                const atteinte = Math.abs(delta) <= 5
                const couleur = couleurs[n.colorKey]
                const Icon = n.icon
                return (
                  <Box key={n.key}>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 1,
                        flexWrap: 'wrap',
                        mb: 0.75,
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Icon sx={{ fontSize: 18, color: couleur }} />
                        <Typography variant="labelLarge" sx={{ fontWeight: 500 }}>
                          {n.label}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {Math.round(obtenu)} / {Math.round(cibleVal)} {n.unit}
                        </Typography>
                      </Box>
                      <Chip
                        size="small"
                        label={
                          atteinte
                            ? 'Cible atteinte'
                            : `${delta > 0 ? '+' : ''}${delta.toFixed(1)} %`
                        }
                        tone={atteinte ? 'success' : Math.abs(delta) <= 10 ? 'tonal' : 'warning'}
                      />
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={Math.min(100, Math.max(0, ratio))}
                      aria-label={`${n.label} : ${Math.round(ratio)} % de la cible`}
                      sx={{
                        '& .MuiLinearProgress-bar': { backgroundColor: couleur },
                      }}
                    />
                  </Box>
                )
              })}
            </Box>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2.5 }}>
              Les barres sont plafonnées à 100 % ; le pourcentage exact est indiqué à droite.
            </Typography>
          </Box>
        </Card>
      </Box>

      <Card>
        <Box sx={{ p: { xs: 2.5, sm: 3 }, pb: { xs: 1, sm: 1.5 } }}>
          <EnTeteSection
            icon={ShowChartRoundedIcon}
            titre="Convergence de l’algorithme génétique"
            sousTitre="Fitness minimale (coût + pénalités) à chaque génération."
            action={
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Chip label={`${historique.length} générations`} tone="tonal" size="small" />
                <Chip
                  label={`Fitness finale ${Number(fitnessFinale).toFixed(2)}`}
                  tone="primary"
                  size="small"
                />
              </Box>
            }
          />
        </Box>
        <Box sx={{ px: { xs: 1.5, sm: 2.5 }, pb: { xs: 2, sm: 2.5 }, pt: 0 }}>
          <CourbeConvergence historique={historique} />
        </Box>
      </Card>
    </Box>
  )
}
