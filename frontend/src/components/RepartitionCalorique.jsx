import { Box, LinearProgress, Typography } from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import LocalFireDepartmentRoundedIcon from '@mui/icons-material/LocalFireDepartmentRounded'
import FitnessCenterRoundedIcon from '@mui/icons-material/FitnessCenterRounded'
import GrainRoundedIcon from '@mui/icons-material/GrainRounded'
import WaterDropRoundedIcon from '@mui/icons-material/WaterDropRounded'
import ArrowDownwardRoundedIcon from '@mui/icons-material/ArrowDownwardRounded'
import Card from './ui/Card.jsx'
import { RADIUS } from '../theme.js'

// Ordre d'affichage : protéines, lipides, glucides.
const MACROS = [
  { key: 'proteines', label: 'Protéines', icon: FitnessCenterRoundedIcon, colorKey: 'secondary', kcalParG: 4 },
  { key: 'lipides', label: 'Lipides', icon: WaterDropRoundedIcon, colorKey: 'success', kcalParG: 9 },
  { key: 'glucides', label: 'Glucides', icon: GrainRoundedIcon, colorKey: 'tertiary', kcalParG: 4 },
]

const HAUTEUR_COLONNE = 288

function ConnecteurFleches() {
  const theme = useTheme()
  const p = theme.palette
  const couleur = p.primary.main
  const opacite = p.mode === 'dark' ? 0.8 : 0.55

  return (
    <Box
      aria-hidden="true"
      sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', justifyContent: 'center' }}
    >
      <svg width="84" height={HAUTEUR_COLONNE} viewBox={`0 0 84 ${HAUTEUR_COLONNE}`} fill="none">
        <defs>
          <marker
            id="fleche-repartition"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill={couleur} />
          </marker>
        </defs>
        {[44, 144, 244].map((y) => (
          <path
            key={y}
            d={y === 144 ? 'M 2 144 L 76 144' : `M 2 144 C 34 144, 30 ${y}, 76 ${y}`}
            stroke={couleur}
            strokeWidth="2"
            strokeOpacity={opacite}
            strokeLinecap="round"
            markerEnd="url(#fleche-repartition)"
          />
        ))}
      </svg>
    </Box>
  )
}

export default function RepartitionCalorique({ cible }) {
  const theme = useTheme()
  const p = theme.palette
  const isDark = p.mode === 'dark'
  const total = Number(cible?.kcal) || 0

  const lignes = MACROS.map((m) => {
    const grammes = Number(cible?.[m.key]) || 0
    const kcal = Math.round(grammes * m.kcalParG)
    const pct = total > 0 ? Math.round((kcal / total) * 100) : 0
    const style = {
      secondary: {
        bg: p.secondaryContainer,
        fg: p.onSecondaryContainer,
        couleur: p.secondary.main,
      },
      tertiary: {
        bg: p.tertiaryContainer,
        fg: p.onTertiaryContainer,
        couleur: p.tertiary.main,
      },
      success: {
        bg: alpha(p.success.main, isDark ? 0.2 : 0.13),
        fg: isDark ? p.success.main : '#1B5E20',
        couleur: p.success.main,
      },
    }[m.colorKey]
    return { ...m, grammes, kcal, pct, ...style }
  })

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: 'minmax(220px, 300px) 84px minmax(0, 1fr)' },
        columnGap: 0,
        rowGap: 1.5,
        alignItems: 'stretch',
      }}
    >
      <Card sx={{ height: '100%' }}>
        <Box
          sx={{
            p: { xs: 2.5, sm: 3 },
            height: '100%',
            display: 'flex',
            flexDirection: { xs: 'row', md: 'column' },
            alignItems: { xs: 'center', md: 'flex-start' },
            justifyContent: 'center',
            gap: 1.5,
            bgcolor: alpha(p.primary.main, isDark ? 0.16 : 0.055),
          }}
        >
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: `${RADIUS.md}px`,
              display: 'grid',
              placeItems: 'center',
              bgcolor: alpha(p.primary.main, isDark ? 0.28 : 0.12),
              color: isDark ? '#C5CAE9' : p.primary.main,
              flexShrink: 0,
            }}
          >
            <LocalFireDepartmentRoundedIcon />
          </Box>
          <Box>
            <Typography variant="labelLarge" color="text.secondary" sx={{ display: 'block' }}>
              Calories totales
            </Typography>
            <Typography
              component="p"
              sx={{
                fontWeight: 500,
                fontSize: { xs: '1.75rem', md: '2.25rem' },
                lineHeight: 1.1,
                letterSpacing: '-0.3px',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {cible.kcal}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              kcal / jour
            </Typography>
          </Box>
        </Box>
      </Card>

      <ConnecteurFleches />

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 1.5,
          height: { md: HAUTEUR_COLONNE },
        }}
      >
        <Box
          aria-hidden="true"
          sx={{
            display: { xs: 'flex', md: 'none' },
            justifyContent: 'center',
            color: p.primary.main,
          }}
        >
          <ArrowDownwardRoundedIcon />
        </Box>

        {lignes.map((l) => {
          const Icon = l.icon
          return (
            <Card key={l.key} sx={{ flex: { md: 1 }, minHeight: { md: 0 } }}>
              <Box
                sx={{
                  px: 2,
                  py: 1.75,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  gap: 1,
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Box
                    sx={{
                      width: 38,
                      height: 38,
                      borderRadius: `${RADIUS.md}px`,
                      display: 'grid',
                      placeItems: 'center',
                      bgcolor: l.bg,
                      color: l.fg,
                      flexShrink: 0,
                    }}
                  >
                    <Icon sx={{ fontSize: 21 }} />
                  </Box>
                  <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Typography
                      variant="labelLarge"
                      color="text.secondary"
                      sx={{ display: 'block', lineHeight: 1.2 }}
                    >
                      {l.label}
                    </Typography>
                    <Typography sx={{ fontWeight: 500, lineHeight: 1.25 }}>
                      {l.grammes} g
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: 'right', flexShrink: 0 }}>
                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontSize: '.9375rem',
                        lineHeight: 1.25,
                        color: l.couleur,
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {l.kcal} kcal
                    </Typography>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ display: 'block', whiteSpace: 'nowrap' }}
                    >
                      {l.pct} % des calories
                    </Typography>
                  </Box>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={Math.min(100, Math.max(0, l.pct))}
                  aria-label={`${l.label} : ${l.pct} % des calories`}
                  sx={{
                    height: 6,
                    borderRadius: '999px',
                    bgcolor: alpha(l.couleur, isDark ? 0.2 : 0.12),
                    '& .MuiLinearProgress-bar': { backgroundColor: l.couleur, borderRadius: '999px' },
                  }}
                />
              </Box>
            </Card>
          )
        })}
      </Box>
    </Box>
  )
}
