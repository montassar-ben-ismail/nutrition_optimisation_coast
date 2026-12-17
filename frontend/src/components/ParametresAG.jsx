import { Box, Typography } from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import TuneRoundedIcon from '@mui/icons-material/TuneRounded'
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined'
import Card from './ui/Card.jsx'
import TextField from './ui/TextField.jsx'
import { RADIUS } from '../theme.js'

export default function ParametresAG({ params, onChange }) {
  const theme = useTheme()
  const p = theme.palette
  const isDark = p.mode === 'dark'

  const champ = (nom, htmlInput = {}) => ({
    value: params[nom],
    onChange: (e) => onChange({ ...params, [nom]: e.target.value }),
    slotProps: { htmlInput },
  })

  return (
    <Card>
      <Box sx={{ p: { xs: 2.5, sm: 3, md: 3.5 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: `${RADIUS.md}px`,
              display: 'grid',
              placeItems: 'center',
              bgcolor: alpha(p.secondary.main, isDark ? 0.22 : 0.1),
              color: isDark ? '#C5CAE9' : p.secondary.main,
              flexShrink: 0,
            }}
          >
            <TuneRoundedIcon />
          </Box>
          <Box>
            <Typography variant="titleLarge" component="h2" sx={{ fontWeight: 500 }}>
              Paramètres de l’algorithme génétique
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Ajustez la recherche évolutionnaire ou conservez les valeurs par défaut.
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gap: { xs: 2, md: 2.5 },
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(4, minmax(0, 1fr))' },
          }}
        >
          <TextField
            label="Taille de la population"
            type="number"
            helperText="Minimum 10 individus"
            {...champ('taille_pop', { min: 10 })}
          />
          <TextField
            label="Nombre de générations"
            type="number"
            helperText="Minimum 1 génération"
            {...champ('generations', { min: 1 })}
          />
          <TextField
            label="Taux de mutation (0 à 1)"
            type="number"
            helperText="Ex. 0,10"
            {...champ('p_mutation', { step: 0.01, min: 0, max: 1 })}
          />
          <TextField
            label="Graine (optionnelle)"
            type="number"
            helperText="Vide = aléatoire ; 1 = reproductible"
            {...champ('graine', { min: 0 })}
          />
        </Box>

        <Box
          sx={{
            mt: 3,
            p: { xs: 2, sm: 2.5 },
            borderRadius: `${RADIUS.md}px`,
            bgcolor: p.tertiaryContainer,
            color: p.onTertiaryContainer,
            display: 'flex',
            alignItems: 'flex-start',
            gap: 1.5,
          }}
        >
          <InfoOutlinedIcon sx={{ fontSize: 20, mt: '1px', flexShrink: 0 }} />
          <Typography variant="body2" sx={{ color: 'inherit' }}>
            L’algorithme minimise <strong>coût + 200 × pénalité</strong> avec une population de 100
            individus sur 300 générations par défaut. Avec la graine <strong>1</strong>, le menu de
            référence coûte 7,88 TND.
          </Typography>
        </Box>
      </Box>
    </Card>
  )
}
