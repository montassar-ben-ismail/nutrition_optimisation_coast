import { Box, Chip, Drawer, IconButton, List, ListItemButton, Tooltip, Typography } from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import { NavLink as RouterNavLink } from 'react-router-dom'
import FitnessCenterRoundedIcon from '@mui/icons-material/FitnessCenterRounded'
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import { NAV_ITEMS } from './navItems.js'
import { RADIUS } from '../../theme.js'

const DRAWER_WIDTH = 280
const RAIL_WIDTH = 88

function Brand({ compact = false }) {
  if (compact) {
    return (
      <Box
        sx={{
          width: 48,
          height: 48,
          borderRadius: `${RADIUS.lg}px`,
          display: 'grid',
          placeItems: 'center',
          color: '#fff',
          background: 'linear-gradient(135deg, #1A237E 0%, #3949AB 65%, #00BCD4 140%)',
          boxShadow: 'var(--md-shadow-soft)',
          flexShrink: 0,
        }}
      >
        <FitnessCenterRoundedIcon />
      </Box>
    )
  }
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        p: 1.75,
        borderRadius: `${RADIUS.lg}px`,
        color: '#fff',
        background: 'linear-gradient(135deg, #1A237E 0%, #3949AB 65%, #00BCD4 145%)',
        boxShadow: 'var(--md-shadow-soft)',
        position: 'relative',
        overflow: 'hidden',
        flexGrow: 1,
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          width: 120,
          height: 120,
          borderRadius: '50%',
          bgcolor: 'rgba(255,255,255,0.08)',
          top: -48,
          right: -30,
        }}
      />
      <Box
        sx={{
          width: 42,
          height: 42,
          borderRadius: `${RADIUS.md}px`,
          display: 'grid',
          placeItems: 'center',
          bgcolor: 'rgba(255,255,255,0.16)',
          flexShrink: 0,
          position: 'relative',
        }}
      >
        <FitnessCenterRoundedIcon sx={{ fontSize: 22 }} />
      </Box>
      <Box sx={{ position: 'relative' }}>
        <Typography component="p" sx={{ fontWeight: 700, fontSize: '1.05rem', letterSpacing: '.2px', lineHeight: 1.2 }}>
          NutriSport
        </Typography>
        <Typography component="p" sx={{ fontSize: '.72rem', color: 'rgba(255,255,255,.78)', letterSpacing: '.3px' }}>
          Menu minimal · AG
        </Typography>
      </Box>
    </Box>
  )
}

function TipCard() {
  const theme = useTheme()
  const p = theme.palette
  return (
    <Box
      sx={{
        p: 2,
        borderRadius: `${RADIUS.lg}px`,
        bgcolor: p.surfaceVariant,
        border: `1px solid ${alpha(p.outlineVariant, 0.8)}`,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.75 }}>
        <AutoAwesomeRoundedIcon sx={{ fontSize: 18, color: p.tertiary.main }} />
        <Typography variant="labelLarge" sx={{ fontWeight: 600 }}>
          Astuce
        </Typography>
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.5 }}>
        Fixez une graine dans les paramètres AG pour reproduire exactement un menu.
      </Typography>
    </Box>
  )
}

function NavItem({ item, badge, onNavigate }) {
  const theme = useTheme()
  const p = theme.palette
  const isDark = p.mode === 'dark'
  const Icon = item.icon

  return (
    <ListItemButton
      component={RouterNavLink}
      to={item.path}
      end
      onClick={onNavigate}
      aria-label={item.label}
      sx={{
        borderRadius: '999px',
        px: 2,
        py: 1.25,
        minHeight: 52,
        gap: 1.5,
        color: p.onSurfaceVariant,
        fontWeight: 500,
        fontSize: '.9375rem',
        transition: 'background-color 200ms ease, color 200ms ease',
        '&:hover': { backgroundColor: alpha(p.primary.main, isDark ? 0.12 : 0.06), color: p.onSurface },
        '&.active': {
          backgroundColor: p.secondaryContainer,
          color: p.onSecondaryContainer,
          fontWeight: 600,
        },
      }}
    >
      <Box component="span" sx={{ display: 'flex', color: 'inherit' }}>
        <Icon sx={{ fontSize: 22 }} />
      </Box>
      <Box component="span" sx={{ flexGrow: 1 }}>
        {item.label}
      </Box>
      {badge !== undefined && (
        <Chip
          label={badge}
          size="small"
          sx={{
            height: 22,
            fontSize: '.72rem',
            bgcolor: isDark ? 'rgba(255,255,255,0.14)' : 'rgba(26,35,126,0.12)',
            color: 'inherit',
            '& .MuiChip-label': { px: 1 },
          }}
        />
      )}
    </ListItemButton>
  )
}

export default function SideNav({ mode = 'permanent', open = false, onClose, nbActifs }) {
  const theme = useTheme()
  const p = theme.palette
  const isDark = p.mode === 'dark'

  if (mode === 'permanent') {
    return (
      <Drawer
        variant="permanent"
        sx={{
          width: DRAWER_WIDTH,
          flexShrink: 0,
          display: { xs: 'none', md: 'block' },
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            boxSizing: 'border-box',
            px: 2,
            py: 2.5,
            display: 'flex',
            flexDirection: 'column',
            gap: 2.5,
            borderRight: `1px solid ${p.outlineVariant}`,
            bgcolor: p.background.paper,
          },
        }}
      >
        <Brand />
        <Box component="nav" aria-label="Navigation principale">
          <Typography
            variant="overline"
            color="text.secondary"
            sx={{ px: 1.5, mb: 0.5, display: 'block', fontWeight: 600 }}
          >
            Navigation
          </Typography>
          <List disablePadding sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
            {NAV_ITEMS.map((item) => (
              <NavItem key={item.path} item={item} badge={item.path === '/aliments' ? nbActifs : undefined} />
            ))}
          </List>
        </Box>
        <Box sx={{ mt: 'auto', display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <TipCard />
          <Typography variant="caption" color="text.secondary" sx={{ px: 1.5 }}>
            v1.0 · Material Design 3
          </Typography>
        </Box>
      </Drawer>
    )
  }

  if (mode === 'rail') {
    return (
      <Drawer
        variant="permanent"
        sx={{
          width: RAIL_WIDTH,
          flexShrink: 0,
          display: { xs: 'none', sm: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            width: RAIL_WIDTH,
            boxSizing: 'border-box',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2.5,
            py: 2.5,
            px: 1,
            borderRight: `1px solid ${p.outlineVariant}`,
            bgcolor: p.background.paper,
          },
        }}
      >
        <Tooltip title="NutriSport" placement="right">
          <Box component="span" sx={{ display: 'inline-flex' }}>
            <Brand compact />
          </Box>
        </Tooltip>
        <Box
          component="nav"
          aria-label="Navigation principale"
          sx={{ display: 'flex', flexDirection: 'column', gap: 1.25, width: '100%', alignItems: 'center' }}
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <Tooltip key={item.path} title={item.label} placement="right">
                <ListItemButton
                  component={RouterNavLink}
                  to={item.path}
                  end
                  aria-label={item.label}
                  sx={{
                    width: 68,
                    minHeight: 64,
                    borderRadius: `${RADIUS.lg}px`,
                    flexDirection: 'column',
                    justifyContent: 'center',
                    gap: 0.5,
                    px: 0.5,
                    py: 1,
                    color: p.onSurfaceVariant,
                    position: 'relative',
                    '&:hover': { bgcolor: alpha(p.primary.main, isDark ? 0.12 : 0.06), color: p.onSurface },
                    '&.active': {
                      bgcolor: p.secondaryContainer,
                      color: p.onSecondaryContainer,
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        left: 0,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: 4,
                        height: 28,
                        borderRadius: '0 4px 4px 0',
                        bgcolor: p.primary.main,
                      },
                    },
                  }}
                >
                  <Icon sx={{ fontSize: 22 }} />
                  <Typography
                    component="span"
                    sx={{ fontSize: '.6875rem', fontWeight: 500, letterSpacing: '.2px', lineHeight: 1.2, textAlign: 'center' }}
                  >
                    {item.label}
                  </Typography>
                  {item.path === '/aliments' && nbActifs !== undefined && (
                    <Box
                      component="span"
                      aria-hidden="true"
                      sx={{
                        position: 'absolute',
                        top: 6,
                        right: 9,
                        minWidth: 18,
                        height: 18,
                        px: 0.5,
                        borderRadius: '999px',
                        bgcolor: p.primary.main,
                        color: p.onPrimary,
                        fontSize: '.625rem',
                        fontWeight: 700,
                        display: 'grid',
                        placeItems: 'center',
                      }}
                    >
                      {nbActifs}
                    </Box>
                  )}
                </ListItemButton>
              </Tooltip>
            )
          })}
        </Box>
      </Drawer>
    )
  }

  // Mobile (< 600 px) : drawer temporaire
  return (
    <Drawer
      variant="temporary"
      open={open}
      onClose={onClose}
      ModalProps={{ keepMounted: true }}
      sx={{
        display: { xs: 'block', sm: 'none' },
        '& .MuiDrawer-paper': {
          width: DRAWER_WIDTH,
          boxSizing: 'border-box',
          px: 2,
          py: 2.5,
          display: 'flex',
          flexDirection: 'column',
          gap: 2.5,
          bgcolor: p.background.paper,
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Brand />
        <IconButton onClick={onClose} aria-label="Fermer le menu de navigation">
          <CloseRoundedIcon />
        </IconButton>
      </Box>
      <Box component="nav" aria-label="Navigation principale">
        <Typography
          variant="overline"
          color="text.secondary"
          sx={{ px: 1.5, mb: 0.5, display: 'block', fontWeight: 600 }}
        >
          Navigation
        </Typography>
        <List disablePadding sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
          {NAV_ITEMS.map((item) => (
            <NavItem
              key={item.path}
              item={item}
              badge={item.path === '/aliments' ? nbActifs : undefined}
              onNavigate={onClose}
            />
          ))}
        </List>
      </Box>
      <Box sx={{ mt: 'auto', display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        <TipCard />
        <Typography variant="caption" color="text.secondary" sx={{ px: 1.5 }}>
          v1.0 · Material Design 3
        </Typography>
      </Box>
    </Drawer>
  )
}
