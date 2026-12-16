import { alpha, createTheme } from '@mui/material/styles'

export const RADIUS = { xs: 4, sm: 8, md: 12, lg: 16, xl: 28 }

export const MD3_TOKENS = {
  light: {
    primary: '#1A237E',
    onPrimary: '#FFFFFF',
    primaryContainer: '#3F51B5',
    onPrimaryContainer: '#E8EAF6',
    secondary: '#3949AB',
    onSecondary: '#FFFFFF',
    secondaryContainer: '#C5CAE9',
    onSecondaryContainer: '#0D1B5C',
    tertiary: '#00BCD4',
    onTertiary: '#00363D',
    tertiaryContainer: '#B2EBF2',
    onTertiaryContainer: '#00363D',
    surface: '#FAFAFC',
    surfacePaper: '#FFFFFF',
    surfaceVariant: '#E8EAF6',
    onSurface: '#1C1B1F',
    onSurfaceVariant: '#49454F',
    outline: '#79747E',
    outlineVariant: '#CAC4D0',
    error: '#B3261E',
    onError: '#FFFFFF',
    errorContainer: '#F9DEDC',
    onErrorContainer: '#410E0B',
    success: '#2E7D32',
    onSuccess: '#FFFFFF',
    warning: '#B26A00',
    onWarning: '#FFFFFF',
    info: '#0277BD',
    onInfo: '#FFFFFF',
  },
  dark: {
    primary: '#9FA8DA',
    onPrimary: '#0D1B5C',
    primaryContainer: '#3F51B5',
    onPrimaryContainer: '#E8EAF6',
    secondary: '#C5CAE9',
    onSecondary: '#0D1B5C',
    secondaryContainer: '#2B3270',
    onSecondaryContainer: '#DDE1FF',
    tertiary: '#4DD0E1',
    onTertiary: '#00363D',
    tertiaryContainer: '#005662',
    onTertiaryContainer: '#B2EBF2',
    surface: '#0F1124',
    surfacePaper: '#161A31',
    surfaceVariant: '#1C1F3A',
    onSurface: '#E3E1E8',
    onSurfaceVariant: '#B9B7C9',
    outline: '#8E8CA0',
    outlineVariant: '#343755',
    error: '#F2B8B5',
    onError: '#601410',
    errorContainer: '#8C1D18',
    onErrorContainer: '#F9DEDC',
    success: '#81C784',
    onSuccess: '#0B3D0F',
    warning: '#FFB74D',
    onWarning: '#4A2800',
    info: '#4DD0E1',
    onInfo: '#00363D',
  },
}

const FONT = '"Roboto", "Segoe UI", system-ui, sans-serif'

export function getTheme(mode = 'light') {
  const t = MD3_TOKENS[mode] ?? MD3_TOKENS.light
  const isDark = mode === 'dark'

  const shadows = Array.from({ length: 25 }, (_, i) => {
    if (i === 0) return 'none'
    return isDark
      ? `0 ${i}px ${i * 3}px rgba(0,0,0,${Math.min(0.12 + i * 0.02, 0.45)})`
      : `0 ${i}px ${i * 3}px rgba(26,35,126,${Math.min(0.05 + i * 0.015, 0.2)})`
  })

  return createTheme({
    breakpoints: { values: { xs: 0, sm: 600, md: 1024, lg: 1280, xl: 1536 } },
    palette: {
      mode,
      primary: {
        main: t.primary,
        contrastText: t.onPrimary,
        light: t.primaryContainer,
        dark: isDark ? '#BCC4EE' : '#10175A',
      },
      secondary: {
        main: t.secondary,
        contrastText: t.onSecondary,
        light: t.secondaryContainer,
        dark: isDark ? '#DDE1FF' : '#27347F',
      },
      tertiary: { main: t.tertiary, contrastText: t.onTertiary },
      error: {
        main: t.error,
        contrastText: t.onError,
        light: isDark ? '#F9DEDC' : '#D32F2F',
        dark: isDark ? '#8C1D18' : '#8C1D18',
      },
      success: {
        main: t.success,
        contrastText: t.onSuccess,
        light: isDark ? '#A5D6A7' : '#4CAF50',
        dark: isDark ? '#4CAF50' : '#1B5E20',
      },
      warning: {
        main: t.warning,
        contrastText: t.onWarning,
        light: isDark ? '#FFCC80' : '#FFA726',
        dark: isDark ? '#B26A00' : '#8A5300',
      },
      info: {
        main: t.info,
        contrastText: t.onInfo,
        light: isDark ? '#80DEEA' : '#29B6F6',
        dark: isDark ? '#01579B' : '#01579B',
      },
      background: { default: t.surface, paper: t.surfacePaper },
      text: { primary: t.onSurface, secondary: t.onSurfaceVariant },
      divider: t.outlineVariant,
      action: {
        hover: alpha(t.onSurface, isDark ? 0.08 : 0.05),
        selected: alpha(t.primary, 0.12),
        focus: alpha(t.primary, 0.16),
        disabled: alpha(t.onSurface, 0.38),
        disabledBackground: alpha(t.onSurface, 0.12),
      },
      // Token utilisé par les badges de compteur (texte sur fond primary plein).
      onPrimary: t.onPrimary,
      primaryContainer: t.primaryContainer,
      onPrimaryContainer: t.onPrimaryContainer,
      secondaryContainer: t.secondaryContainer,
      onSecondaryContainer: t.onSecondaryContainer,
      tertiaryContainer: t.tertiaryContainer,
      onTertiaryContainer: t.onTertiaryContainer,
      errorContainer: t.errorContainer,
      onErrorContainer: t.onErrorContainer,
      surfaceVariant: t.surfaceVariant,
      onSurface: t.onSurface,
      onSurfaceVariant: t.onSurfaceVariant,
      outline: t.outline,
      outlineVariant: t.outlineVariant,
    },
    shadows,
    // MUI multiplie les valeurs numériques de borderRadius passées via `sx` par ce facteur.
    // Les rayons du thème sont donc exprimés en pixels ("12px") dans tous les `sx`.
    shape: { borderRadius: RADIUS.md },
    typography: {
      fontFamily: FONT,
      displayLarge: {
        fontSize: 'clamp(2.5rem, 5.5vw, 3.5625rem)',
        fontWeight: 400,
        lineHeight: 1.12,
        letterSpacing: '-0.25px',
      },
      headlineLarge: {
        fontSize: 'clamp(1.75rem, 3.4vw, 2rem)',
        fontWeight: 400,
        lineHeight: 1.25,
        letterSpacing: '-0.1px',
      },
      titleLarge: { fontSize: '1.375rem', fontWeight: 400, lineHeight: 1.3 },
      bodyLarge: { fontSize: '1rem', fontWeight: 400, lineHeight: 1.5, letterSpacing: '0.5px' },
      labelLarge: { fontSize: '0.875rem', fontWeight: 500, lineHeight: 1.4, letterSpacing: '0.1px' },
      h1: { fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: 400, lineHeight: 1.2 },
      h2: { fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 400, lineHeight: 1.25 },
      h3: { fontSize: '1.375rem', fontWeight: 400, lineHeight: 1.3 },
      h4: { fontSize: '1.25rem', fontWeight: 400, lineHeight: 1.35 },
      h5: { fontSize: '1.125rem', fontWeight: 500, lineHeight: 1.35 },
      h6: { fontSize: '1rem', fontWeight: 500, lineHeight: 1.5, letterSpacing: '0.15px' },
      subtitle1: { fontSize: '1rem', fontWeight: 500, lineHeight: 1.5, letterSpacing: '0.15px' },
      subtitle2: { fontSize: '0.875rem', fontWeight: 500, lineHeight: 1.57, letterSpacing: '0.1px' },
      body1: { fontSize: '1rem', fontWeight: 400, lineHeight: 1.5, letterSpacing: '0.5px' },
      body2: { fontSize: '0.875rem', fontWeight: 400, lineHeight: 1.47, letterSpacing: '0.17px' },
      button: { fontSize: '0.875rem', fontWeight: 500, letterSpacing: '0.1px', textTransform: 'none' },
      caption: { fontSize: '0.75rem', fontWeight: 400, lineHeight: 1.4, letterSpacing: '0.4px' },
      overline: {
        fontSize: '0.6875rem',
        fontWeight: 500,
        lineHeight: 1.6,
        letterSpacing: '0.8px',
        textTransform: 'uppercase',
      },
    },
    variantMapping: {
      displayLarge: 'h1',
      headlineLarge: 'h2',
      titleLarge: 'h3',
      bodyLarge: 'p',
      labelLarge: 'span',
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: t.surface,
            color: t.onSurface,
            fontFamily: FONT,
            transition: 'background-color 300ms ease, color 300ms ease',
          },
        },
      },
      MuiPaper: { defaultProps: { elevation: 0 }, styleOverrides: { root: { backgroundImage: 'none' } } },
      MuiCard: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            borderRadius: RADIUS.md,
            border: `1px solid ${t.outlineVariant}`,
            backgroundColor: t.surfacePaper,
            backgroundImage: 'none',
            boxShadow: 'none',
            transition:
              'transform 250ms cubic-bezier(0.2, 0, 0, 1), box-shadow 250ms cubic-bezier(0.2, 0, 0, 1), border-color 250ms cubic-bezier(0.2, 0, 0, 1), background-color 250ms ease',
          },
        },
      },
      MuiAppBar: {
        defaultProps: { elevation: 0, color: 'transparent' },
        styleOverrides: { root: { backgroundImage: 'none', boxShadow: 'none' } },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            borderRadius: RADIUS.lg,
            textTransform: 'none',
            fontWeight: 500,
            letterSpacing: '0.1px',
            fontSize: '0.875rem',
            minHeight: 42,
            paddingInline: 22,
            fontFamily: FONT,
            transition:
              'transform 250ms cubic-bezier(0.2, 0, 0, 1), box-shadow 250ms cubic-bezier(0.2, 0, 0, 1), background-color 200ms ease, color 200ms ease, border-color 200ms ease',
            '&:active': { transform: 'scale(0.98)' },
          },
          sizeSmall: { minHeight: 34, paddingInline: 14, borderRadius: RADIUS.md, fontSize: '0.8125rem' },
          sizeLarge: { minHeight: 50, paddingInline: 28, fontSize: '0.9375rem' },
          startIcon: { marginLeft: -4, marginRight: 8 },
          endIcon: { marginLeft: 8, marginRight: -4 },
          containedPrimary: {
            backgroundColor: t.primary,
            color: t.onPrimary,
            boxShadow: 'var(--md-shadow-soft)',
            '&:hover': {
              backgroundColor: isDark ? '#B4BCE4' : '#141C66',
              boxShadow: 'var(--md-shadow-hover)',
              transform: 'translateY(-1px)',
            },
            '&.Mui-disabled': {
              backgroundColor: alpha(t.onSurface, 0.12),
              color: alpha(t.onSurface, 0.38),
              boxShadow: 'none',
            },
          },
          outlinedPrimary: {
            borderColor: t.outline,
            color: t.primary,
            '&:hover': { borderColor: t.primary, backgroundColor: alpha(t.primary, isDark ? 0.12 : 0.06) },
          },
          textPrimary: { '&:hover': { backgroundColor: alpha(t.primary, isDark ? 0.12 : 0.07) } },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            borderRadius: RADIUS.lg,
            color: 'inherit',
            transition: 'background-color 200ms ease, transform 250ms cubic-bezier(0.2, 0, 0, 1)',
            '&:hover': { backgroundColor: alpha(t.onSurface, isDark ? 0.08 : 0.06) },
          },
        },
      },
      MuiFab: {
        defaultProps: { color: 'primary' },
        styleOverrides: {
          root: {
            borderRadius: RADIUS.lg,
            textTransform: 'none',
            fontWeight: 500,
            letterSpacing: '0.1px',
            boxShadow: 'var(--md-shadow-hover)',
            backgroundColor: t.primary,
            color: t.onPrimary,
            '&:hover': { backgroundColor: isDark ? '#B4BCE4' : '#141C66' },
          },
          extended: { paddingInline: 22, minHeight: 56, gap: 4 },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: RADIUS.sm,
            fontWeight: 500,
            letterSpacing: '0.1px',
            fontFamily: FONT,
            height: 30,
            transition: 'background-color 200ms ease, border-color 200ms ease, color 200ms ease',
          },
          sizeSmall: { height: 26, fontSize: '0.8125rem' },
          label: { paddingInline: 10 },
          labelSmall: { paddingInline: 8 },
          icon: { marginLeft: 8, marginRight: -4 },
        },
      },
      MuiTextField: { defaultProps: { variant: 'outlined', size: 'small', fullWidth: true } },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: RADIUS.sm,
            fontSize: '0.9375rem',
            minHeight: 46,
            backgroundColor: isDark ? alpha('#FFFFFF', 0.02) : alpha('#FFFFFF', 0.7),
            transition: 'background-color 200ms ease, box-shadow 200ms ease',
            '& .MuiOutlinedInput-notchedOutline': { borderColor: t.outline, transition: 'border-color 200ms ease' },
            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: t.onSurfaceVariant },
            '&.Mui-focused': { backgroundColor: t.surfacePaper, boxShadow: `0 0 0 3px ${alpha(t.primary, 0.14)}` },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: t.primary, borderWidth: 2 },
            '&.Mui-error .MuiOutlinedInput-notchedOutline': { borderColor: t.error },
          },
          input: { padding: '12px 14px' },
          notchedOutline: { borderRadius: RADIUS.sm },
        },
      },
      MuiInputLabel: {
        styleOverrides: {
          root: {
            color: t.onSurfaceVariant,
            fontSize: '0.9375rem',
            '&.Mui-focused': { color: t.primary },
            '&.Mui-error': { color: t.error },
          },
        },
      },
      MuiFormHelperText: {
        styleOverrides: { root: { marginLeft: 4, marginRight: 0, fontSize: '0.75rem', lineHeight: 1.4 } },
      },
      MuiTableCell: {
        styleOverrides: {
          root: { borderColor: t.outlineVariant, fontSize: '0.875rem', padding: '12px 16px' },
          head: {
            color: t.onSurfaceVariant,
            fontWeight: 500,
            fontSize: '0.75rem',
            letterSpacing: '0.6px',
            textTransform: 'uppercase',
            backgroundColor: t.surfaceVariant,
            whiteSpace: 'nowrap',
            borderBottom: `1px solid ${t.outlineVariant}`,
          },
          sizeSmall: { padding: '10px 14px' },
        },
      },
      MuiTableRow: {
        styleOverrides: {
          root: { transition: 'background-color 180ms ease', '&:last-child td': { borderBottom: 0 } },
        },
      },
      // Conteneur scrollable des tableaux : le scroll horizontal reste interne et aucun
      // débordement vertical ne vient rogner les coins arrondis de la carte parente.
      MuiTableContainer: {
        styleOverrides: {
          root: { overflowX: 'auto', overflowY: 'hidden' },
        },
      },
      MuiCheckbox: {
        styleOverrides: {
          root: { padding: 6, borderRadius: 8, '& .MuiSvgIcon-root': { fontSize: 22 } },
        },
      },
      MuiLinearProgress: {
        styleOverrides: {
          root: { height: 8, borderRadius: 999, backgroundColor: alpha(t.primary, isDark ? 0.2 : 0.12) },
          bar: { borderRadius: 999 },
        },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            backgroundColor: isDark ? '#E3E1E8' : '#1C1B1F',
            color: isDark ? '#1C1B1F' : '#FFFFFF',
            borderRadius: RADIUS.sm,
            fontSize: '0.75rem',
            fontWeight: 500,
            padding: '6px 10px',
            boxShadow: '0 4px 14px rgba(0,0,0,0.25)',
          },
          arrow: { color: isDark ? '#E3E1E8' : '#1C1B1F' },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            borderRadius: RADIUS.md,
            border: `1px solid ${t.outlineVariant}`,
            boxShadow: 'var(--md-shadow-hover)',
            marginTop: 4,
            backgroundImage: 'none',
            backgroundColor: t.surfacePaper,
          },
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: {
            borderRadius: RADIUS.sm,
            marginInline: 6,
            marginBlock: 2,
            fontSize: '0.9375rem',
            minHeight: 40,
            '&:hover': { backgroundColor: alpha(t.primary, isDark ? 0.12 : 0.07) },
            '&.Mui-selected': { backgroundColor: alpha(t.primary, isDark ? 0.2 : 0.12), color: t.primary },
            '&.Mui-selected:hover': { backgroundColor: alpha(t.primary, isDark ? 0.26 : 0.16) },
          },
        },
      },
      MuiDrawer: { styleOverrides: { paper: { backgroundImage: 'none', backgroundColor: t.surfacePaper } } },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: RADIUS.xl,
            border: `1px solid ${t.outlineVariant}`,
            backgroundImage: 'none',
            backgroundColor: t.surfacePaper,
            boxShadow: '0 24px 60px rgba(15, 17, 36, 0.35)',
          },
        },
      },
      MuiBackdrop: {
        styleOverrides: {
          root: { backgroundColor: 'rgba(15, 17, 36, 0.45)', backdropFilter: 'blur(6px)' },
        },
      },
      MuiAlert: {
        styleOverrides: {
          root: {
            borderRadius: RADIUS.md,
            alignItems: 'center',
            fontSize: '0.875rem',
            lineHeight: 1.45,
            '& .MuiAlert-icon': { fontSize: 22 },
          },
          standardError: {
            backgroundColor: t.errorContainer,
            color: t.onErrorContainer,
            border: `1px solid ${alpha(t.error, 0.25)}`,
            '& .MuiAlert-icon': { color: t.error },
          },
          standardWarning: {
            backgroundColor: isDark ? '#3E2A08' : '#FFF3E0',
            color: isDark ? '#FFE0B2' : '#5A3500',
            border: `1px solid ${alpha(t.warning, 0.3)}`,
            '& .MuiAlert-icon': { color: t.warning },
          },
          standardInfo: {
            backgroundColor: isDark ? '#122B4A' : '#E3F2FD',
            color: isDark ? '#BBDEFB' : '#0D3A5C',
            border: `1px solid ${alpha(t.info, 0.3)}`,
            '& .MuiAlert-icon': { color: t.info },
          },
          standardSuccess: {
            backgroundColor: isDark ? '#0F2E1A' : '#E8F5E9',
            color: isDark ? '#C8E6C9' : '#1B5E20',
            border: `1px solid ${alpha(t.success, 0.3)}`,
            '& .MuiAlert-icon': { color: t.success },
          },
          filledSuccess: { backgroundColor: isDark ? '#1B5E20' : t.success, color: '#FFFFFF' },
          filledError: { backgroundColor: isDark ? '#8C1D18' : t.error, color: '#FFFFFF' },
          filledWarning: { backgroundColor: isDark ? '#8A5300' : '#8A5300', color: '#FFFFFF' },
          filledInfo: { backgroundColor: isDark ? '#0D3A5C' : t.info, color: '#FFFFFF' },
          action: { paddingTop: 0, paddingBottom: 0, marginRight: 0 },
        },
      },
      MuiDivider: { styleOverrides: { root: { borderColor: t.outlineVariant } } },
    },
  })
}

export default getTheme
