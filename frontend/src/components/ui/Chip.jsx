import { Chip as MuiChip } from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import CheckRoundedIcon from '@mui/icons-material/CheckRounded'
import { RADIUS } from '../../theme.js'

export default function Chip({
  tone = 'default',
  selected = false,
  selectable = false,
  onClick,
  icon,
  sx,
  label,
  ...props
}) {
  const theme = useTheme()
  const p = theme.palette
  const isDark = p.mode === 'dark'

  const tones = {
    default: { backgroundColor: p.surfaceVariant, color: p.onSurfaceVariant },
    tonal: { backgroundColor: p.secondaryContainer, color: p.onSecondaryContainer },
    primary: {
      backgroundColor: alpha(p.primary.main, isDark ? 0.22 : 0.1),
      color: isDark ? '#C5CAE9' : p.primary.main,
    },
    tertiary: { backgroundColor: p.tertiaryContainer, color: p.onTertiaryContainer },
    success: {
      backgroundColor: alpha(p.success.main, isDark ? 0.2 : 0.12),
      color: isDark ? p.success.main : '#1B5E20',
    },
    error: { backgroundColor: p.errorContainer, color: p.onErrorContainer },
    warning: {
      backgroundColor: alpha(p.warning.main, isDark ? 0.2 : 0.15),
      color: isDark ? p.warning : '#7A4600',
    },
    hero: {
      backgroundColor: 'rgba(255,255,255,0.14)',
      color: '#FFFFFF',
      border: '1px solid rgba(255,255,255,0.28)',
      backdropFilter: 'blur(8px)',
    },
  }

  const base = selectable
    ? selected
      ? {
          backgroundColor: p.secondaryContainer,
          color: p.onSecondaryContainer,
          border: '1px solid transparent',
          fontWeight: 600,
        }
      : {
          backgroundColor: 'transparent',
          color: p.onSurfaceVariant,
          border: `1px solid ${p.outlineVariant}`,
          '&:hover': {
            backgroundColor: alpha(p.primary.main, isDark ? 0.1 : 0.06),
            borderColor: p.outline,
          },
        }
    : tones[tone] ?? tones.default

  return (
    <MuiChip
      label={label}
      onClick={onClick}
      clickable={Boolean(onClick)}
      icon={selectable && selected ? <CheckRoundedIcon /> : icon}
      sx={[
        {
          borderRadius: `${RADIUS.sm}px`,
          fontWeight: 500,
          ...base,
          '& .MuiChip-icon': { color: 'inherit', fontSize: 16, marginLeft: '8px', marginRight: '-4px' },
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...props}
    />
  )
}
