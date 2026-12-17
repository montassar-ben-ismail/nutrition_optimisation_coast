import { useMemo, useState } from 'react'
import {
  Alert,
  Box,
  Checkbox,
  InputAdornment,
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
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import DoneAllRoundedIcon from '@mui/icons-material/DoneAllRounded'
import CheckBoxOutlineBlankRoundedIcon from '@mui/icons-material/CheckBoxOutlineBlankRounded'
import SearchOffRoundedIcon from '@mui/icons-material/SearchOffRounded'
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded'
import RestaurantRoundedIcon from '@mui/icons-material/RestaurantRounded'
import Card from './ui/Card.jsx'
import Button from './ui/Button.jsx'
import TextField from './ui/TextField.jsx'
import Chip from './ui/Chip.jsx'
import { SkeletonBlock } from './ui/SkeletonCard.jsx'
import { RADIUS } from '../theme.js'

const TOUTES = 'Toutes'

// Affichage en lecture seule du prix au kg, format français (ex. 5,52).
const formatPrix = (valeur) => {
  const n = Number(valeur)
  return Number.isFinite(n)
    ? n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : '—'
}

export default function AlimentTable({
  aliments,
  onToggle,
  onToggleAll,
  chargement = false,
  erreurChargement = '',
  onReessayer,
}) {
  const theme = useTheme()
  const p = theme.palette
  const isDark = p.mode === 'dark'
  const cartes = useMediaQuery(theme.breakpoints.down('md'))
  const [recherche, setRecherche] = useState('')
  const [categorie, setCategorie] = useState(TOUTES)

  const categories = useMemo(() => {
    const set = new Set(aliments.map((a) => a.categorie).filter(Boolean))
    return [TOUTES, ...Array.from(set).sort((a, b) => a.localeCompare(b, 'fr'))]
  }, [aliments])

  const filtres = useMemo(() => {
    const t = recherche.trim().toLowerCase()
    return aliments
      .map((a, index) => ({ ...a, index }))
      .filter((a) => {
        const matchTexte =
          !t || a.nom.toLowerCase().includes(t) || (a.categorie || '').toLowerCase().includes(t)
        const matchCategorie = categorie === TOUTES || a.categorie === categorie
        return matchTexte && matchCategorie
      })
  }, [aliments, recherche, categorie])

  const nbActifs = aliments.filter((a) => a.actif).length
  const nbFiltresActifs = filtres.filter((a) => a.actif).length
  const tousFiltresActifs = filtres.length > 0 && nbFiltresActifs === filtres.length
  const certainsFiltresActifs = nbFiltresActifs > 0 && !tousFiltresActifs

  const reinitialiser = () => {
    setRecherche('')
    setCategorie(TOUTES)
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2.5, md: 3.5 } }}>
      <Card>
        <Box
          sx={{
            p: { xs: 2.5, sm: 3, md: 3.5 },
            display: 'flex',
            flexDirection: 'column',
            gap: { xs: 2, sm: 2.5 },
          }}
        >
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: 1.5,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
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
                <RestaurantRoundedIcon />
              </Box>
              <Box>
                <Typography variant="titleLarge" component="h2" sx={{ fontWeight: 500 }}>
                  Base alimentaire
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Choisissez les aliments autorisés pour votre menu.
                </Typography>
              </Box>
            </Box>
            {!chargement && !erreurChargement && (
              <Chip
                label={`${nbActifs} / ${aliments.length} sélectionnés`}
                tone={aliments.length > 0 && nbActifs === aliments.length ? 'success' : 'primary'}
              />
            )}
          </Box>

          <Box
            sx={{
              display: 'grid',
              gap: 2,
              gridTemplateColumns: { xs: '1fr', sm: 'minmax(0, 1fr) auto' },
              alignItems: 'start',
            }}
          >
            <TextField
              label="Rechercher un aliment ou une catégorie"
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchRoundedIcon fontSize="small" color="action" />
                    </InputAdornment>
                  ),
                },
              }}
            />
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              <Button
                variant="tonal"
                size="small"
                startIcon={<DoneAllRoundedIcon />}
                onClick={() => onToggleAll(true)}
                disabled={chargement}
              >
                Tout cocher
              </Button>
              <Button
                variant="outlined"
                size="small"
                startIcon={<CheckBoxOutlineBlankRoundedIcon />}
                onClick={() => onToggleAll(false)}
                disabled={chargement}
              >
                Tout décocher
              </Button>
            </Box>
          </Box>

          {!chargement && categories.length > 2 && (
            <Box
              role="group"
              aria-label="Filtrer par catégorie"
              sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}
            >
              {categories.map((c) => (
                <Chip
                  key={c}
                  label={c}
                  selectable
                  selected={categorie === c}
                  onClick={() => setCategorie(categorie === c ? TOUTES : c)}
                />
              ))}
            </Box>
          )}
        </Box>
      </Card>

      {chargement ? (
        <Card>
          <Box sx={{ p: { xs: 2.5, sm: 3, md: 3.5 }, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
              <SkeletonBlock width="35%" height={22} />
              <SkeletonBlock width={90} height={26} />
            </Box>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <SkeletonBlock key={i} height={44} radius={RADIUS.sm} />
            ))}
          </Box>
        </Card>
      ) : erreurChargement ? (
        <Alert
          severity="error"
          action={
            <Button
              color="inherit"
              size="small"
              variant="text"
              startIcon={<RefreshRoundedIcon />}
              onClick={onReessayer}
            >
              Réessayer
            </Button>
          }
        >
          Impossible de charger les aliments : {erreurChargement}
        </Alert>
      ) : aliments.length === 0 ? (
        <Alert severity="info">Aucun aliment n’est disponible dans la base.</Alert>
      ) : filtres.length === 0 ? (
        <Card tonal sx={{ borderStyle: 'dashed' }}>
          <Box
            sx={{
              p: { xs: 3, sm: 4, md: 4.5 },
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: 2,
            }}
          >
            <Box
              sx={{
                width: 52,
                height: 52,
                borderRadius: `${RADIUS.lg}px`,
                display: 'grid',
                placeItems: 'center',
                bgcolor: alpha(p.primary.main, isDark ? 0.2 : 0.08),
                color: isDark ? '#C5CAE9' : p.primary.main,
              }}
            >
              <SearchOffRoundedIcon />
            </Box>
            <Typography sx={{ fontWeight: 500 }}>Aucun aliment ne correspond à votre recherche</Typography>
            <Typography variant="body2" color="text.secondary">
              Essayez un autre mot-clé ou réinitialisez les filtres.
            </Typography>
            <Button variant="tonal" size="small" onClick={reinitialiser}>
              Réinitialiser les filtres
            </Button>
          </Box>
        </Card>
      ) : cartes ? (
        <Box
          sx={{
            display: 'grid',
            gap: { xs: 1.5, sm: 2 },
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
          }}
        >
          {filtres.map((a) => (
            <Card
              key={a.nom}
              hoverable
              sx={{
                borderColor: a.actif ? alpha(p.primary.main, isDark ? 0.5 : 0.28) : p.outlineVariant,
                backgroundColor: a.actif
                  ? isDark
                    ? alpha(p.primary.main, 0.08)
                    : alpha(p.primary.main, 0.025)
                  : p.background.paper,
              }}
            >
              <Box sx={{ p: { xs: 2, sm: 2.5 }, display: 'flex', flexDirection: 'column', gap: 1.75 }}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                  <Checkbox
                    checked={a.actif}
                    onChange={() => onToggle(a.index)}
                    slotProps={{ input: { 'aria-label': `Sélectionner ${a.nom}` } }}
                    sx={{ mt: -0.25, ml: -0.5 }}
                  />
                  <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Typography sx={{ fontWeight: 500, lineHeight: 1.3 }}>{a.nom}</Typography>
                    <Box sx={{ mt: 0.75 }}>
                      <Chip
                        label={a.categorie || 'Autre'}
                        size="small"
                        tone={a.actif ? 'tonal' : 'default'}
                      />
                    </Box>
                  </Box>
                </Box>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 1,
                    px: 1.25,
                    py: 1,
                    borderRadius: `${RADIUS.sm}px`,
                    bgcolor: alpha(p.onSurface, isDark ? 0.06 : 0.03),
                  }}
                >
                  <Typography component="span" variant="body2" color="text.secondary">
                    Prix
                  </Typography>
                  <Box
                    component="span"
                    sx={{ fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}
                  >
                    {formatPrix(a.prix_kg)} TND/kg
                  </Box>
                </Box>
              </Box>
            </Card>
          ))}
        </Box>
      ) : (
        <Card sx={{ overflow: 'hidden' }}>
          {/*
            Le tableau touche les coins supérieurs de la Card : le TableContainer
            porte le rayon interne (12px - 1px de bordure) et clippe le header,
            tandis que les premier/dernier <th> arrondis permettent au fond de
            suivre la courbure (utile aussi pendant un scroll horizontal).
          */}
          <TableContainer
            sx={{
              overflowX: 'auto',
              overflowY: 'hidden',
              borderTopLeftRadius: `${RADIUS.md - 1}px`,
              borderTopRightRadius: `${RADIUS.md - 1}px`,
            }}
          >
            <Table
              size="small"
              aria-label="Liste des aliments"
              sx={{
                // `separate` est nécessaire pour que le border-radius des <th> soit
                // peint (`collapse` l'ignore sur les cellules d'en-tête).
                borderCollapse: 'separate',
                borderSpacing: 0,
                '& .MuiTableCell-root': { py: { xs: 1, sm: 1.25 } },
              }}
            >
              <TableHead>
                <TableRow>
                  <TableCell
                    padding="checkbox"
                    sx={{
                      pl: 2.5,
                      borderTopLeftRadius: `${RADIUS.md - 1}px`,
                    }}
                  >
                    <Checkbox
                      checked={tousFiltresActifs}
                      indeterminate={certainsFiltresActifs}
                      onChange={() => onToggleAll(!tousFiltresActifs)}
                      slotProps={{ input: { 'aria-label': 'Tout sélectionner' } }}
                    />
                  </TableCell>
                  <TableCell>Aliment</TableCell>
                  <TableCell>Catégorie</TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      pr: 2.5,
                      borderTopRightRadius: `${RADIUS.md - 1}px`,
                    }}
                  >
                    Prix (TND/kg)
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filtres.map((a) => (
                  <TableRow
                    key={a.nom}
                    hover
                    selected={a.actif}
                    sx={{
                      '&.Mui-selected': { backgroundColor: alpha(p.primary.main, isDark ? 0.1 : 0.04) },
                      '&.Mui-selected:hover': {
                        backgroundColor: alpha(p.primary.main, isDark ? 0.14 : 0.07),
                      },
                    }}
                  >
                    <TableCell padding="checkbox" sx={{ pl: 2.5 }}>
                      <Checkbox
                        checked={a.actif}
                        onChange={() => onToggle(a.index)}
                        slotProps={{ input: { 'aria-label': `Sélectionner ${a.nom}` } }}
                      />
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ fontWeight: 500, fontSize: '.9rem' }}>{a.nom}</Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={a.categorie || 'Autre'}
                        size="small"
                        tone={a.actif ? 'tonal' : 'default'}
                      />
                    </TableCell>
                    <TableCell align="right" sx={{ width: 132, pr: 2.5 }}>
                      <Box
                        component="span"
                        sx={{ fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}
                      >
                        {formatPrix(a.prix_kg)}
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Box
            sx={{
              px: { xs: 2.5, sm: 3 },
              py: { xs: 1.5, sm: 1.75 },
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 2,
              flexWrap: 'wrap',
              borderTop: `1px solid ${p.outlineVariant}`,
              bgcolor: alpha(p.primary.main, isDark ? 0.08 : 0.025),
            }}
          >
            <Typography variant="body2" color="text.secondary">
              {filtres.length} aliment(s) affiché(s) · {nbFiltresActifs} sélectionné(s)
            </Typography>
          </Box>
        </Card>
      )}
    </Box>
  )
}
