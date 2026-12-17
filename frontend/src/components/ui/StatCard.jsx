import { Box, Typography } from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import { motion, useReducedMotion } from 'framer-motion'
import Card from './Card.jsx'
import { RADIUS } from '../../theme.js'

export default function StatCard({ icon: Icon, label, value, helper, tone = 'primary', delay = 0 }) {
  const theme = useTheme()
  const p = theme.palette
  const isDark = p.mode === 'dark'
  const reduce = useReducedMotion()

  const tones = {
    primary: {
      bg: alpha(p.primary.main, isDark ? 0.22 : 0.1),
      fg: isDark ? '#C5CAE9' : p.primary.main,
    },
    secondary: { bg: p.secondaryContainer, fg: p.onSecondaryContainer },
    tertiary: { bg: p.tertiaryContainer, fg: p.onTertiaryContainer },
    success: {
      bg: alpha(p.success.main, isDark ? 0.2 : 0.13),
      fg: isDark ? p.success.main : '#1B5E20',
    },
    error: { bg: p.errorContainer, fg: p.onErrorContainer },
    warning: {
      bg: alpha(p.warning.main, isDark ? 0.2 : 0.15),
      fg: isDark ? p.warning : '#7A4600',
    },
  }
  const palette = tones[tone] ?? tones.primary

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: reduce ? 0 : delay, ease: [0.2, 0, 0, 1] }}
      style={{ height: '100%' }}
    >
      <Card hoverable sx={{ height: '100%' }}>
        <Box
          sx={{
            p: { xs: 2.25, sm: 2.75 },
            display: 'flex',
            flexDirection: 'column',
            gap: 1.5,
            height: '100%',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: `${RADIUS.md}px`,
                display: 'grid',
                placeItems: 'center',
                bgcolor: palette.bg,
                color: palette.fg,
                flexShrink: 0,
              }}
            >
              {Icon && <Icon sx={{ fontSize: 22 }} />}
            </Box>
            <Typography variant="labelLarge" color="text.secondary" sx={{ fontWeight: 500 }}>
              {label}
            </Typography>
          </Box>
          <Typography
            component="p"
            sx={{
              fontSize: { xs: '1.375rem', sm: '1.5rem' },
              fontWeight: 500,
              lineHeight: 1.2,
              letterSpacing: '-0.2px',
            }}
          >
            {value}
          </Typography>
          {helper && (
            <Typography variant="body2" color="text.secondary">
              {helper}
            </Typography>
          )}
        </Box>
      </Card>
    </motion.div>
  )
}
