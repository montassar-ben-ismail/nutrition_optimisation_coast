import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Box, CircularProgress, Fab, Tooltip, useMediaQuery } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import { motion, useReducedMotion } from 'framer-motion'
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded'
import TopBar from './TopBar.jsx'
import SideNav from './SideNav.jsx'
import BottomNav from './BottomNav.jsx'
import { NAV_ITEMS } from './navItems.js'

export default function AppShell({ children, onOptimiser, chargement, nbActifs }) {
  const theme = useTheme()
  const location = useLocation()
  const reduce = useReducedMotion()
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'))
  const isTabletUp = useMediaQuery(theme.breakpoints.up('sm'))
  const [drawerOpen, setDrawerOpen] = useState(false)

  const current = NAV_ITEMS.find((item) => location.pathname.startsWith(item.path)) ?? NAV_ITEMS[0]
  const sideMode = isDesktop ? 'permanent' : isTabletUp ? 'rail' : 'mobile'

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
            px: { xs: 2, sm: 3, md: 4 },
            py: { xs: 2.5, md: 4 },
            // Mobile : réserve la hauteur du FAB (56 px + 86 px) et de la BottomNav
            // pour que la dernière carte ne passe pas sous le bouton flottant.
            pb: {
              xs: 'calc(160px + env(safe-area-inset-bottom))',
              sm: 12,
              md: 12,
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
                sx={{ pr: 2.5 }}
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
