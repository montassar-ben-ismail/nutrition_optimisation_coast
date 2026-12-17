import { Box, MenuItem, Typography, useMediaQuery } from '@mui/material'
import { motion, useReducedMotion } from 'framer-motion'
import { alpha, useTheme } from '@mui/material/styles'
import CalculateRoundedIcon from '@mui/icons-material/CalculateRounded'
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded'
import PersonRoundedIcon from '@mui/icons-material/PersonRounded'
import Card from './ui/Card.jsx'
import Button from './ui/Button.jsx'
import Chip from './ui/Chip.jsx'
import TextField from './ui/TextField.jsx'
import RepartitionCalorique from './RepartitionCalorique.jsx'
import { RADIUS } from '../theme.js'

const EASE = [0.2, 0, 0, 1]

// Libellés affichés uniquement : la valeur envoyée à l'API reste le niveau d'activité.
const LIBELLES_ACTIVITE = {
  Sédentaire: 'Sédentaire (0 jour/semaine)',
  Léger: 'Léger (1–2 jours/semaine)',
  Modéré: 'Modéré (3–4 jours/semaine)',
  Intense: 'Intense (5–6 jours/semaine)',
  'Très intense': 'Très intense (7 jours/semaine)',
}

// Versions longues sur grand écran, versions courtes en dessous pour que
// chaque étape tienne sur une seule ligne dès 720 px de large.
const GUIDE_ETAPES = [
  {
    longue:
      'Renseignez vos informations personnelles, puis cliquez sur « Calculer la cible » pour déterminer vos besoins nutritionnels journaliers.',
    courte: 'Renseignez vos informations, cliquez sur « Calculer la cible ».',
  },
  {
    longue: 'Sélectionnez les aliments que vous souhaitez acheter (au moins 3 aliments).',
    courte: 'Sélectionnez au moins 3 aliments à acheter.',
  },
  {
    longue:
      'Cliquez sur « Optimiser le menu » pour générer un menu journalier au coût minimal, tout en respectant vos besoins nutritionnels.',
    courte: 'Cliquez sur « Optimiser le menu » pour votre menu au coût minimal.',
  },
]

export default function ProfilForm({ profil, onChange, options, cible, onCalculer }) {
  const theme = useTheme()
  const p = theme.palette
  const isDark = p.mode === 'dark'
  const reduce = useReducedMotion()
  // Texte complet quand la carte est assez large, sinon version courte.
  const guideComplet = useMediaQuery('(min-width:1360px)')
  // Une seule ligne par étape dès 720 px de large.
  const guideUneLigne = useMediaQuery('(min-width:720px)')

  const champ = (nom) => ({
    value: profil[nom] ?? '',
    onChange: (e) => onChange({ ...profil, [nom]: e.target.value }),
  })

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2.5, md: 3.5 } }}>
      <Card
        hero
        sx={{
          position: 'relative',
          overflow: 'hidden',
          color: '#FFFFFF',
          border: 'none',
          background: 'linear-gradient(135deg, #1A237E 0%, #283593 52%, #3949AB 100%)',
          boxShadow: '0 18px 40px rgba(26, 35, 126, 0.28)',
        }}
      >
        <Box aria-hidden="true" sx={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <Box
            sx={{
              position: 'absolute',
              width: 340,
              height: 340,
              borderRadius: '50%',
              top: -140,
              right: -80,
              background: 'radial-gradient(circle, rgba(0,188,212,0.38) 0%, rgba(0,188,212,0) 68%)',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              width: 260,
              height: 260,
              borderRadius: '50%',
              bottom: -130,
              right: 120,
              background: 'radial-gradient(circle, rgba(197,202,233,0.28) 0%, rgba(197,202,233,0) 70%)',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              width: 150,
              height: 150,
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.12)',
              top: 36,
              right: 90,
              display: { xs: 'none', sm: 'block' },
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              width: 220,
              height: 220,
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.08)',
              top: -30,
              right: 20,
              display: { xs: 'none', sm: 'block' },
            }}
          />
        </Box>
        <Box
          component={motion.div}
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          sx={{ position: 'relative', zIndex: 1, p: { xs: 3, sm: 4, md: 5 }, maxWidth: 1100 }}
        >
          <Typography variant="displayLarge" component="p" sx={{ color: '#FFFFFF', mb: 1.5 }}>
            Votre menu de sportif, optimisé au centime près.
          </Typography>
          <Typography variant="bodyLarge" sx={{ color: 'rgba(255,255,255,0.82)', maxWidth: 620 }}>
            Renseignez votre profil, choisissez vos aliments : notre solution compose un menu
            journalier au coût minimal tout en respectant vos besoins en calories et macronutriments.
          </Typography>
          <Box sx={{ mt: 3 }}>
            <Typography
              variant="labelLarge"
              component="h2"
              sx={{ color: '#FFFFFF', fontWeight: 600, mb: 1 }}
            >
              Guide d’utilisation
            </Typography>
            <Box
              component="ol"
              sx={{
                m: 0,
                p: 0,
                listStyle: 'none',
                display: 'flex',
                flexDirection: 'column',
                gap: 1,
              }}
            >
              {GUIDE_ETAPES.map((etape, i) => (
                <Box
                  component="li"
                  key={i}
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: '18px minmax(0, 1fr)',
                    columnGap: 1,
                    alignItems: 'baseline',
                  }}
                >
                  <Typography
                    component="span"
                    variant="body2"
                    aria-hidden="true"
                    sx={{
                      color: '#FFFFFF',
                      fontWeight: 600,
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {i + 1}.
                  </Typography>
                  <Typography
                    component="span"
                    variant="body2"
                    sx={{
                      color: 'rgba(255,255,255,0.82)',
                      whiteSpace: guideUneLigne ? 'nowrap' : 'normal',
                    }}
                  >
                    {guideComplet ? etape.longue : etape.courte}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Card>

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
                bgcolor: alpha(p.primary.main, isDark ? 0.22 : 0.09),
                color: isDark ? '#C5CAE9' : p.primary.main,
                flexShrink: 0,
              }}
            >
              <PersonRoundedIcon />
            </Box>
            <Box>
              <Typography variant="titleLarge" component="h2" sx={{ fontWeight: 500 }}>
                Votre profil
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Formule de Mifflin-St Jeor, activité, objectif et discipline sportive.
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
            <TextField select label="Sexe" {...champ('sexe')}>
              <MenuItem value="" disabled>
                Sélectionner…
              </MenuItem>
              {options.sexes.map((v) => (
                <MenuItem key={v} value={v}>
                  {v}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              label="Âge (ans)"
              type="number"
              {...champ('age')}
              slotProps={{ htmlInput: { min: 10, max: 100 } }}
            />
            <TextField
              label="Poids (kg)"
              type="number"
              {...champ('poids')}
              slotProps={{ htmlInput: { min: 30, max: 250, step: 0.5 } }}
            />
            <TextField
              label="Taille (cm)"
              type="number"
              {...champ('taille')}
              slotProps={{ htmlInput: { min: 120, max: 230 } }}
            />
            <TextField
              select
              label="Niveau d'activité"
              {...champ('activite')}
              sx={{ gridColumn: { sm: 'span 2', md: 'span 2' } }}
            >
              <MenuItem value="" disabled>
                Sélectionner…
              </MenuItem>
              {options.activites.map((v) => (
                <MenuItem key={v} value={v}>
                  {LIBELLES_ACTIVITE[String(v).trim()] ?? v}
                </MenuItem>
              ))}
            </TextField>
            <TextField select label="Objectif" {...champ('objectif')}>
              <MenuItem value="" disabled>
                Sélectionner…
              </MenuItem>
              {options.objectifs.map((v) => (
                <MenuItem key={v} value={v}>
                  {v}
                </MenuItem>
              ))}
            </TextField>
            <TextField select label="Type de sport" {...champ('sport')}>
              <MenuItem value="" disabled>
                Sélectionner…
              </MenuItem>
              {options.sports.map((v) => (
                <MenuItem key={v} value={v}>
                  {v}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.5, mt: 3.5 }}>
            <Button
              variant="filled"
              size="large"
              startIcon={<CalculateRoundedIcon />}
              onClick={onCalculer}
              sx={{ minWidth: { xs: '100%', sm: 'auto' } }}
            >
              Calculer la cible
            </Button>
            <Typography variant="body2" color="text.secondary">
              Mise à jour instantanée de vos besoins quotidiens.
            </Typography>
          </Box>
        </Box>
      </Card>

      {cible ? (
        <Box>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 1.5,
              mb: { xs: 2, md: 2.5 },
              flexWrap: 'wrap',
            }}
          >
            <Box>
              <Typography variant="titleLarge" component="h2" sx={{ fontWeight: 500 }}>
                Cible nutritionnelle
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Vos besoins journaliers estimés.
              </Typography>
            </Box>
            <Chip label="Cible calculée" tone="success" icon={<AutoAwesomeRoundedIcon />} />
          </Box>
          <RepartitionCalorique cible={cible} />
        </Box>
      ) : (
        <Card tonal sx={{ borderStyle: 'dashed' }}>
          <Box
            sx={{
              p: { xs: 2.5, sm: 3, md: 3.5 },
              display: 'flex',
              alignItems: 'center',
              gap: { xs: 2, md: 2.5 },
            }}
          >
            <Box
              sx={{
                width: 46,
                height: 46,
                borderRadius: `${RADIUS.md}px`,
                display: 'grid',
                placeItems: 'center',
                bgcolor: p.tertiaryContainer,
                color: p.onTertiaryContainer,
                flexShrink: 0,
              }}
            >
              <AutoAwesomeRoundedIcon />
            </Box>
            <Box>
              <Typography sx={{ fontWeight: 500 }}>Votre cible apparaîtra ici</Typography>
              <Typography variant="body2" color="text.secondary">
                Cliquez sur « Calculer la cible » pour découvrir vos besoins en calories, protéines,
                glucides et lipides.
              </Typography>
            </Box>
          </Box>
        </Card>
      )}
    </Box>
  )
}
