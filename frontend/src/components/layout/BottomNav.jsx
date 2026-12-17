import { NavLink } from 'react-router-dom'
import { Box, Paper, Typography } from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import { NAV_ITEMS } from './navItems.js'
import { RADIUS } from '../../theme.js'

export default function BottomNav({ nbActifs }) {
  const theme = useTheme()
  const p = theme.palette

  return (
    <Paper
      component="nav"
      aria-label="Navigation principale"
      elevation={0}
      sx={{
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: theme.zIndex.appBar,
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'stretch',
        gap: 1,
        px: 1.5,
        pt: 1,
        pb: 'calc(8px + env(safe-area-inset-bottom))',
        borderTop: `1px solid ${p.outlineVariant}`,
        bgcolor: alpha(p.background.paper, 0.92),
        backdropFilter: 'blur(14px)',
        borderTopLeftRadius: '20px',
        borderTopRightRadius: '20px',
        boxShadow: '0 -4px 24px rgba(15,17,36,0.08)',
      }}
    >
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon
        return (
          <Box
            key={item.path}
            component={NavLink}
            to={item.path}
            end
            aria-label={item.label}
            sx={{
              flex: 1,
              maxWidth: 120,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 0.5,
              py: 0.5,
              textDecoration: 'none',
              color: p.onSurfaceVariant,
              borderRadius: `${RADIUS.sm}px`,
              transition: 'color 200ms ease',
              '&.active': { color: p.onSurface },
              '& .nav-pill': {
                position: 'relative',
                width: 56,
                height: 30,
                borderRadius: '999px',
                display: 'grid',
                placeItems: 'center',
                transition: 'background-color 200ms ease, width 250ms cubic-bezier(0.2, 0, 0, 1)',
              },
              '&.active .nav-pill': {
                bgcolor: p.secondaryContainer,
                color: p.onSecondaryContainer,
              },
            }}
          >
            <Box className="nav-pill">
              <Icon sx={{ fontSize: 22 }} />
              {item.path === '/aliments' && nbActifs !== undefined && (
                <Box
                  component="span"
                  className="nav-badge"
                  sx={{
                    position: 'absolute',
                    top: 3,
                    right: 7,
                    minWidth: 17,
                    height: 17,
                    px: 0.4,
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
            </Box>
            <Typography component="span" sx={{ fontSize: '.72rem', fontWeight: 500, letterSpacing: '.2px', lineHeight: 1.2 }}>
              {item.label}
            </Typography>
          </Box>
        )
      })}
    </Paper>
  )
}
