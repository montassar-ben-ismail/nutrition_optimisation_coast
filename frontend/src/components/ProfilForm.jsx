import { Box, MenuItem, Typography } from '@mui/material'
import { motion, useReducedMotion } from 'framer-motion'
import { alpha, useTheme } from '@mui/material/styles'
import CalculateRoundedIcon from '@mui/icons-material/CalculateRounded'
import LocalFireDepartmentRoundedIcon from '@mui/icons-material/LocalFireDepartmentRounded'
import FitnessCenterRoundedIcon from '@mui/icons-material/FitnessCenterRounded'
import GrainRoundedIcon from '@mui/icons-material/GrainRounded'
import WaterDropRoundedIcon from '@mui/icons-material/WaterDropRounded'
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded'
import PersonRoundedIcon from '@mui/icons-material/PersonRounded'
import Card from './ui/Card.jsx'
import Button from './ui/Button.jsx'
import Chip from './ui/Chip.jsx'
import TextField from './ui/TextField.jsx'
import StatCard from './ui/StatCard.jsx'
import { RADIUS } from '../theme.js'

const EASE = [0.2, 0, 0, 1]

export default function ProfilForm({ profil, onChange, options, cible, onCalculer, nbAliments = 0 }) {
  const theme = useTheme()
  const p = theme.palette
  const isDark = p.mode === 'dark'
  const reduce = useReducedMotion()

  const champ = (nom) => ({
    value: profil[nom] ?? '',
    onChange: (e) => onChange({ ...profil, [nom]: e.target.value }),
  })

  const stats = cible
    ? [
        {
          label: 'Calories',
          value: `${cible.kcal}`,
          helper: 'kcal / jour',
          icon: LocalFireDepartmentRoundedIcon,
          tone: 'primary',
        },
        {
          label: 'Protéines',
          value: `${cible.proteines} g`,
          helper: 'Maintien et récupération',
          icon: FitnessCenterRoundedIcon,
          tone: 'secondary',
        },
        {
          label: 'Glucides',
          value: `${cible.glucides} g`,
          helper: 'Énergie disponible',
          icon: GrainRoundedIcon,
          tone: 'tertiary',
        },
        {
          label: 'Lipides',
          value: `${cible.lipides} g`,
          helper: '25 % des calories',
          icon: WaterDropRoundedIcon,
          tone: 'success',
        },
      ]
    : []

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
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
          sx={{ position: 'relative', zIndex: 1, p: { xs: 3, sm: 4, md: 5 }, maxWidth: 760 }}
        >
          <Chip
            label="Algorithme génétique · Programmation linéaire"
            tone="hero"
            sx={{
              mb: 2,
              // Autorise le retour à la ligne sur mobile au lieu de rogner le libellé.
              maxWidth: '100%',
              height: 'auto',
              minHeight: 30,
              py: 0.5,
              '& .MuiChip-label': { whiteSpace: 'normal', lineHeight: 1.35 },
            }}
          />
          <Typography variant="displayLarge" component="p" sx={{ color: '#FFFFFF', mb: 1.5 }}>
            Votre menu de sportif, optimisé au centime près.
          </Typography>
          <Typography variant="bodyLarge" sx={{ color: 'rgba(255,255,255,0.82)', maxWidth: 620 }}>
            Renseignez votre profil, choisissez vos aliments : l’algorithme génétique compose un menu
            journalier au coût minimal tout en respectant vos besoins en calories et macronutriments.
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2.5 }}>
            <Chip
              label={nbAliments ? `${nbAliments} aliments disponibles` : 'Base alimentaire Monoprix'}
              tone="hero"
            />
            <Chip label="Comparaison simplexe" tone="hero" />
            <Chip label="Reproductible avec une graine" tone="hero" />
          </Box>
        </Box>
      </Card>

      <Card>
        <Box sx={{ p: { xs: 2.5, sm: 3, md: 3.5 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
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
              gap: 2,
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(4, minmax(0, 1fr))' },
            }}
          >
            <TextField select label="Sexe" {...champ('sexe')}>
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
              {options.activites.map((v) => (
                <MenuItem key={v} value={v}>
                  {v}
                </MenuItem>
              ))}
            </TextField>
            <TextField select label="Objectif" {...champ('objectif')}>
              {options.objectifs.map((v) => (
                <MenuItem key={v} value={v}>
                  {v}
                </MenuItem>
              ))}
            </TextField>
            <TextField select label="Type de sport" {...champ('sport')}>
              {options.sports.map((v) => (
                <MenuItem key={v} value={v}>
                  {v}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.5, mt: 3 }}>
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
              mb: 1.5,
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
          <Box
            sx={{
              display: 'grid',
              gap: 2,
              gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(4, minmax(0, 1fr))' },
            }}
          >
            {stats.map((s, i) => (
              <StatCard key={s.label} {...s} delay={i * 0.06} />
            ))}
          </Box>
        </Box>
      ) : (
        <Card tonal sx={{ borderStyle: 'dashed' }}>
          <Box sx={{ p: { xs: 2.5, sm: 3 }, display: 'flex', alignItems: 'center', gap: 2 }}>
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
