import { Box } from '@mui/material'
import { RADIUS } from '../../theme.js'

export function SkeletonBlock({ width = '100%', height = 16, radius = RADIUS.sm, sx }) {
  // `sx` multiplierait un nombre par theme.shape.borderRadius : on force l'unité px.
  const borderRadius = typeof radius === 'number' ? `${radius}px` : radius
  return (
    <Box
      aria-hidden="true"
      className="md-shimmer"
      sx={[
        { width, height, borderRadius, flexShrink: 0 },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    />
  )
}

export default function SkeletonCard({ lines = 3 }) {
  return (
    <Box
      sx={{
        p: 3,
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: `${RADIUS.md}px`,
        bgcolor: 'background.paper',
      }}
    >
      <SkeletonBlock width="42%" height={22} sx={{ mb: 2 }} />
      {Array.from({ length: lines }).map((_, i) => (
        <SkeletonBlock
          key={i}
          width={i % 2 === 0 ? '100%' : '78%'}
          height={14}
          sx={{ mb: i === lines - 1 ? 0 : 1.5 }}
        />
      ))}
    </Box>
  )
}
