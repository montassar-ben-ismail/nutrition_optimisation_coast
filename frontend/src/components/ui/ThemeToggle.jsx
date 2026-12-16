import { IconButton, Tooltip } from '@mui/material'
import { AnimatePresence, motion } from 'framer-motion'
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded'
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded'
import { useColorMode } from '../../context/ColorModeContext.jsx'

export default function ThemeToggle() {
  const { mode, toggleColorMode } = useColorMode()
  const next = mode === 'light' ? 'sombre' : 'clair'

  return (
    <Tooltip title={mode === 'light' ? 'Passer en mode sombre' : 'Passer en mode clair'}>
      <IconButton
        onClick={toggleColorMode}
        aria-label={`Activer le mode ${next}`}
        sx={{
          width: 44,
          height: 44,
          borderRadius: '14px',
          border: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.paper',
          '&:hover': { bgcolor: 'action.hover' },
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={mode}
            initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
            style={{ display: 'flex' }}
          >
            {mode === 'light' ? <DarkModeRoundedIcon fontSize="small" /> : <LightModeRoundedIcon fontSize="small" />}
          </motion.span>
        </AnimatePresence>
      </IconButton>
    </Tooltip>
  )
}
