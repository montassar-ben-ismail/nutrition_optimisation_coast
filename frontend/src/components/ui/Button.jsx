import { Button as MuiButton } from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'

const VARIANT_MAP = {
  filled: { muiVariant: 'contained', color: 'primary' },
  tonal: { muiVariant: 'contained', color: 'secondary' },
  outlined: { muiVariant: 'outlined', color: 'primary' },
  text: { muiVariant: 'text', color: 'primary' },
  elevated: { muiVariant: 'contained', color: 'primary' },
}

export default function Button({ variant = 'filled', sx, disableElevation = true, ...props }) {
  const theme = useTheme()
  const p = theme.palette
  const isDark = p.mode === 'dark'
  const mapping = VARIANT_MAP[variant] ?? VARIANT_MAP.filled

  let variantSx
  if (variant === 'tonal') {
    variantSx = {
      backgroundColor: p.secondaryContainer,
      color: p.onSecondaryContainer,
      boxShadow: 'none',
      '&:hover': {
        backgroundColor: p.secondaryContainer,
        backgroundImage: `linear-gradient(${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(13,27,92,0.07)'}, ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(13,27,92,0.07)'})`,
        boxShadow: 'var(--md-shadow-soft)',
        transform: 'translateY(-1px)',
      },
      '&.Mui-disabled': {
        backgroundColor: alpha(p.onSurface, 0.12),
        color: alpha(p.onSurface, 0.38),
        boxShadow: 'none',
        backgroundImage: 'none',
      },
    }
  } else if (variant === 'elevated') {
    variantSx = {
      backgroundColor: p.background.paper,
      color: p.primary.main,
      border: `1px solid ${p.outlineVariant}`,
      boxShadow: 'var(--md-shadow-soft)',
      '&:hover': {
        backgroundColor: p.background.paper,
        backgroundImage: `linear-gradient(${alpha(p.primary.main, 0.06)}, ${alpha(p.primary.main, 0.06)})`,
        boxShadow: 'var(--md-shadow-hover)',
        transform: 'translateY(-1px)',
      },
      '&.Mui-disabled': {
        backgroundColor: alpha(p.onSurface, 0.08),
        color: alpha(p.onSurface, 0.38),
        boxShadow: 'none',
      },
    }
  }

  return (
    <MuiButton
      variant={mapping.muiVariant}
      color={mapping.color}
      disableElevation={disableElevation}
      sx={[variantSx, ...(Array.isArray(sx) ? sx : [sx])]}
      {...props}
    />
  )
}
