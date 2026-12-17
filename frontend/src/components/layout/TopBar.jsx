import { AppBar, Box, IconButton, Toolbar, Typography } from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import MenuRoundedIcon from '@mui/icons-material/MenuRounded'
import FitnessCenterRoundedIcon from '@mui/icons-material/FitnessCenterRounded'
import ThemeToggle from '../ui/ThemeToggle.jsx'
import { RADIUS } from '../../theme.js'

export default function TopBar({ onOpenDrawer, showMenuButton, title, subtitle }) {
  const theme = useTheme()
  const p = theme.palette
  const isDark = p.mode === 'dark'

  return (
    <AppBar
      position="sticky"
      sx={{
        top: 0,
        zIndex: theme.zIndex.appBar,
        bgcolor: alpha(p.background.default, 0.86),
        backdropFilter: 'blur(14px)',
        color: p.text.primary,
        borderBottom: `1px solid ${p.outlineVariant}`,
        transition: 'background-color 300ms ease, border-color 300ms ease',
      }}
    >
      <Toolbar
        sx={{
          gap: { xs: 1, sm: 1.5 },
          minHeight: { xs: 60, sm: 68 },
          px: { xs: 2, sm: 3, md: 4 },
        }}
      >
        {showMenuButton && (
          <IconButton
            edge="start"
            onClick={onOpenDrawer}
            aria-label="Ouvrir le menu de navigation"
            sx={{
              bgcolor: alpha(p.primary.main, isDark ? 0.1 : 0.05),
              borderRadius: `${RADIUS.md}px`,
            }}
          >
            <MenuRoundedIcon />
          </IconButton>
        )}

        <Box
          sx={{
            display: { xs: 'flex', sm: 'none' },
            alignItems: 'center',
            gap: 1,
            flexGrow: 1,
            minWidth: 0,
          }}
        >
          <Box
            sx={{
              width: 34,
              height: 34,
              borderRadius: `${RADIUS.sm}px`,
              display: 'grid',
              placeItems: 'center',
              color: '#fff',
              background: 'linear-gradient(135deg, #1A237E 0%, #3949AB 65%, #00BCD4 140%)',
              flexShrink: 0,
            }}
          >
            <FitnessCenterRoundedIcon sx={{ fontSize: 19 }} />
          </Box>
          <Typography noWrap component="h1" sx={{ fontWeight: 700, fontSize: '1rem' }}>
            {title}
          </Typography>
        </Box>

        <Box
          sx={{
            display: { xs: 'none', sm: 'flex' },
            alignItems: 'center',
            gap: 1.5,
            flexGrow: 1,
            minWidth: 0,
          }}
        >
          <Box sx={{ width: 3, height: 30, borderRadius: '999px', bgcolor: p.tertiary.main, opacity: 0.9 }} />
          <Box sx={{ minWidth: 0 }}>
            <Typography
              noWrap
              component="h1"
              sx={{
                fontSize: { sm: '1.125rem', md: '1.25rem' },
                fontWeight: 500,
                lineHeight: 1.25,
                letterSpacing: '-0.1px',
              }}
            >
              {title}
            </Typography>
            {subtitle && (
              <Typography noWrap variant="caption" color="text.secondary">
                {subtitle}
              </Typography>
            )}
          </Box>
        </Box>

        <ThemeToggle />
      </Toolbar>
    </AppBar>
  )
}
