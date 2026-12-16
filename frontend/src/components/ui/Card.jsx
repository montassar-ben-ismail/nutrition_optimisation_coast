import { Card as MuiCard } from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import { RADIUS } from '../../theme.js'

export default function Card({ hoverable = false, tonal = false, hero = false, sx, children, ...props }) {
  const theme = useTheme()
  const p = theme.palette

  return (
    <MuiCard
      {...props}
      sx={[
        {
          borderRadius: `${hero ? RADIUS.xl : RADIUS.md}px`,
          border: `1px solid ${p.outlineVariant}`,
          backgroundColor: tonal ? p.surfaceVariant : p.background.paper,
          backgroundImage: 'none',
          ...(hoverable && {
            '&:hover': {
              transform: 'translateY(-4px)',
              boxShadow: 'var(--md-shadow-hover)',
              borderColor: alpha(p.primary.main, 0.35),
            },
          }),
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {children}
    </MuiCard>
  )
}
