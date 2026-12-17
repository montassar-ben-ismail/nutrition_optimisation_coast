import { Box, Typography } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import { useReducedMotion } from 'framer-motion'
import { RADIUS } from '../theme.js'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

function ChartTooltip({ active, payload, label }) {
  const theme = useTheme()
  const p = theme.palette

  if (!active || !payload?.length) return null

  return (
    <Box
      sx={{
        px: 1.5,
        py: 1,
        borderRadius: `${RADIUS.sm}px`,
        bgcolor: p.background.paper,
        border: `1px solid ${p.outlineVariant}`,
        boxShadow: 'var(--md-shadow-hover)',
        minWidth: 150,
      }}
    >
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
        Génération {label}
      </Typography>
      <Typography variant="body2" sx={{ fontWeight: 600, color: p.primary.main }}>
        Fitness : {Number(payload[0].value).toFixed(2)}
      </Typography>
    </Box>
  )
}

export default function CourbeConvergence({ historique = [] }) {
  const theme = useTheme()
  const p = theme.palette
  const isDark = p.mode === 'dark'
  const reduce = useReducedMotion()

  const donnees = historique.map((valeur, i) => ({ generation: i + 1, fitness: valeur }))
  const couleurLigne = isDark ? '#9FA8DA' : p.primary.main
  const couleurAccent = p.tertiary.main
  const grille = isDark ? '#2A2D4A' : '#E6E8F4'
  const tick = { fill: p.text.secondary, fontSize: 11, fontFamily: 'Roboto, sans-serif' }

  return (
    <Box sx={{ width: '100%', height: { xs: 240, sm: 300, md: 340 } }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={donnees} margin={{ top: 10, right: 12, left: 0, bottom: 4 }}>
          <defs>
            <linearGradient id="mdFitnessFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={couleurLigne} stopOpacity={0.32} />
              <stop offset="100%" stopColor={couleurLigne} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="4 6" stroke={grille} vertical={false} />
          <XAxis
            dataKey="generation"
            tick={tick}
            tickLine={false}
            axisLine={false}
            tickMargin={10}
            minTickGap={28}
          />
          <YAxis
            width={58}
            tick={tick}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => Number(v).toFixed(1)}
            domain={['auto', 'auto']}
          />
          <Tooltip
            content={<ChartTooltip />}
            cursor={{ stroke: couleurAccent, strokeWidth: 1, strokeDasharray: '4 4' }}
          />
          <Area
            type="monotone"
            dataKey="fitness"
            name="Fitness"
            stroke={couleurLigne}
            strokeWidth={2.5}
            fill="url(#mdFitnessFill)"
            activeDot={{ r: 4, fill: couleurAccent, stroke: p.background.paper, strokeWidth: 2 }}
            dot={false}
            animationDuration={700}
            isAnimationActive={!reduce}
          />
        </AreaChart>
      </ResponsiveContainer>
    </Box>
  )
}
