import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Box, CircularProgress, Fab, Tooltip, useMediaQuery } from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import { motion, useReducedMotion } from 'framer-motion'
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded'
import TopBar from './TopBar.jsx'
import SideNav from './SideNav.jsx'
import BottomNav from './BottomNav.jsx'
import { NAV_ITEMS } from './navItems.js'
import { RADIUS } from '../../theme.js'

export default function AppShell({ children, onOptimiser, chargement, nbActifs }) {
  const theme = useTheme()
  const location = useLocation()
  const reduce = useReducedMotion()
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'))
  const isTabletUp = useMediaQuery(theme.breakpoints.up('sm'))
  const [drawerOpen, setDrawerOpen] = useState(false)

  const current = NAV_ITEMS.find((item) => location.pathname.startsWith(item.path)) ?? NAV_ITEMS[0]
  const sideMode = isDesktop ? 'permanent' : isTabletUp ? 'rail' : 'mobile'
  const p = theme.palette
  const isDark = p.mode === 'dark'
  // Bouton d'action principal : dégradé, ombre marquée et halo pulsant pour le rendre visible.
  const fabSx = {
    position: 'relative',
    overflow: 'visible',
    color: '#FFFFFF',
    fontWeight: 600,
    fontSize: '0.9375rem',
    letterSpacing: '0.2px',
    background: isDark
      ? 'linear-gradient(135deg, #3949AB 0%, #1E88E5 100%)'
      : 'linear-gradient(135deg, #1A237E 0%, #283593 48%, #1565C0 100%)',
    boxShadow: isDark
      ? '0 10px 26px rgba(30,136,229,0.42), 0 2px 6px rgba(0,0,0,0.45)'
      : '0 10px 26px rgba(26,35,126,0.38), 0 3px 8px rgba(26,35,126,0.22)',
    '&:hover': {
      background: isDark
        ? 'linear-gradient(135deg, #3F51B5 0%, #2196F3 100%)'
        : 'linear-gradient(135deg, #141C66 0%, #1E2A7A 48%, #0D47A1 100%)',
      boxShadow: isDark
        ? '0 14px 32px rgba(30,136,229,0.52), 0 3px 8px rgba(0,0,0,0.5)'
        : '0 14px 32px rgba(26,35,126,0.48), 0 4px 10px rgba(26,35,126,0.28)',
    },
    '&::after': {
      content: '""',
      position: 'absolute',
      inset: -4,
      borderRadius: `${RADIUS.lg + 4}px`,
      border: `2px solid ${alpha(isDark ? p.tertiary.main : p.primary.main, isDark ? 0.75 : 0.5)}`,
      pointerEvents: 'none',
      animation: reduce || chargement ? 'none' : 'md-halo 2.2s ease-out infinite',
    },
  }

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <SideNav
        mode={sideMode}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        nbActifs={nbActifs}
      />

      <Box sx={{ flexGrow: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <TopBar
          onOpenDrawer={() => setDrawerOpen(true)}
          showMenuButton={!isTabletUp}
          title={current.title}
          subtitle={current.subtitle}
        />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            width: '100%',
            maxWidth: 1320,
            mx: 'auto',
            px: { xs: 2, sm: 3, md: 4, lg: 5 },
            pt: { xs: 2.5, sm: 3.5, md: 4, lg: 5 },
            // Mobile : réserve la hauteur du FAB (56 px + 86 px) et de la BottomNav
            // pour que la dernière carte ne passe pas sous le bouton flottant.
            pb: {
              xs: 'calc(160px + env(safe-area-inset-bottom))',
              sm: 12,
              md: 12,
              lg: 14,
            },
          }}
        >
          {children}
        </Box>
      </Box>

      <Tooltip
        title={chargement ? 'Optimisation en cours…' : 'Optimiser le menu avec l’algorithme génétique'}
        placement="left"
      >
        <Box
          component="span"
          sx={{
            position: 'fixed',
            right: { xs: 16, sm: 24, md: 32 },
            bottom: { xs: 'calc(86px + env(safe-area-inset-bottom))', sm: 28 },
            zIndex: theme.zIndex.speedDial,
          }}
        >
          <motion.div
            whileHover={reduce || chargement ? undefined : { scale: 1.04 }}
            whileTap={reduce || chargement ? undefined : { scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
            style={{ display: 'inline-flex' }}
          >
            {isTabletUp ? (
              <Fab
                variant="extended"
                color="primary"
                onClick={onOptimiser}
                disabled={chargement}
                aria-label="Optimiser le menu avec l'algorithme génétique"
                sx={{ ...fabSx, minHeight: 60, pl: 2.75, pr: 3, borderRadius: `${RADIUS.lg}px` }}
              >
                {chargement ? (
                  <CircularProgress size={20} color="inherit" sx={{ mr: 1.25 }} />
                ) : (
                  <AutoAwesomeRoundedIcon sx={{ mr: 1 }} />
                )}
                {chargement ? 'Optimisation…' : 'Optimiser le menu'}
              </Fab>
            ) : (
              <Fab
                color="primary"
                onClick={onOptimiser}
                disabled={chargement}
                aria-label="Optimiser le menu avec l'algorithme génétique"
                sx={{ ...fabSx, width: 60, height: 60, borderRadius: `${RADIUS.lg}px` }}
              >
                {chargement ? <CircularProgress size={22} color="inherit" /> : <AutoAwesomeRoundedIcon />}
              </Fab>
            )}
          </motion.div>
        </Box>
      </Tooltip>

      {!isTabletUp && <BottomNav nbActifs={nbActifs} />}
    </Box>
  )
}
