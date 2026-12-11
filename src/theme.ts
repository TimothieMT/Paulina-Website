import { createTheme } from '@mui/material/styles';

// Markenfarben. Das Grün trägt Flächen, Linien und Schaltflächen. Als Textfarbe auf hellem
// Grund ist es zu kontrastarm, deshalb stehen Überschriften und Links in der dunklen Textfarbe.
const brandGreen = '#85ab7f';
const brandGreenDark = '#6d9368';
const textPrimary = '#2c2c2c';
const textSecondary = '#5c6370';
const paperBg = '#f8f7f4';

/** Farben und Maße, die auch außerhalb des Themes gebraucht werden. */
export const tokens = {
  green: brandGreen,
  greenDark: brandGreenDark,
  ink: textPrimary,
  text: textSecondary,
  paper: paperBg,
  sheet: '#ffffff',
  // Das Markengrün, stark aufgehellt: Hintergrund der Seitenköpfe.
  wash: '#e6ece2',
  line: 'rgba(44,44,44,0.14)',
  serif: '"Newsreader", "Iowan Old Style", "Palatino Linotype", Georgia, serif',
  sans: 'regular, "Helvetica Neue", Arial, sans-serif',
};

const heading = {
  fontFamily: tokens.serif,
  color: textPrimary,
  letterSpacing: '-0.012em',
  // Lange deutsche Wörter dürfen auf schmalen Bildschirmen getrennt werden, kurze nicht:
  // „Persönlichkeits-entwicklung“ ja, „Coa-ching“ nein.
  hyphens: 'auto' as const,
  hyphenateLimitChars: '14 6 6',
  WebkitHyphenateLimitBefore: 6,
  WebkitHyphenateLimitAfter: 6,
  overflowWrap: 'break-word' as const,
  textWrap: 'balance',
};

const pageTitle = {
  ...heading,
  fontWeight: 400,
  fontSize: 'clamp(2.1rem, 1.35rem + 3vw, 3.5rem)',
  lineHeight: 1.08,
};

const sectionTitle = {
  ...heading,
  fontWeight: 400,
  fontSize: 'clamp(1.55rem, 1.25rem + 1.1vw, 2.05rem)',
  lineHeight: 1.18,
};

const theme = createTheme({
  palette: {
    primary: {
      main: brandGreen,
      dark: brandGreenDark,
      contrastText: textPrimary,
    },
    text: {
      primary: textPrimary,
      secondary: textSecondary,
    },
    background: {
      default: paperBg,
      paper: '#ffffff',
    },
    divider: tokens.line,
  },
  shape: {
    borderRadius: 4,
  },
  typography: {
    fontFamily: tokens.sans,
    // Startseite: die große Überschrift im Seitenkopf.
    h1: {
      ...heading,
      fontWeight: 400,
      fontSize: 'clamp(2.35rem, 1.2rem + 4.6vw, 4.4rem)',
      lineHeight: 1.04,
      letterSpacing: '-0.02em',
    },
    // Seitentitel der Unterseiten.
    h4: pageTitle,
    // Abschnittsüberschriften.
    h2: sectionTitle,
    h5: sectionTitle,
    h6: sectionTitle,
    h3: {
      ...heading,
      fontWeight: 400,
      fontSize: 'clamp(1.25rem, 1.1rem + 0.5vw, 1.45rem)',
      lineHeight: 1.25,
    },
    p: {
      fontFamily: 'regular, sans-serif',
      fontSize: '0.95rem',
      color: textSecondary,
      lineHeight: 1.7,
    } as any,
    body1: {
      fontFamily: 'regular, sans-serif',
      fontSize: '1.0625rem',
      color: textSecondary,
      letterSpacing: 0,
      lineHeight: 1.75,
    },
    // Einleitungen unter den Seitentiteln.
    subtitle1: {
      fontFamily: 'light, sans-serif',
      fontSize: 'clamp(1.1rem, 1rem + 0.45vw, 1.3rem)',
      color: textPrimary,
      letterSpacing: 0,
      lineHeight: 1.6,
    },
    body2: {
      fontFamily: 'regular, sans-serif',
      fontSize: '0.95rem',
      color: textSecondary,
      letterSpacing: 0,
      lineHeight: 1.7,
    },
    caption: {
      fontFamily: 'regular, sans-serif',
      fontSize: '0.85rem',
      color: textSecondary,
      lineHeight: 1.6,
    },
    // Custom variants (see src/mui.d.ts)
    body3: sectionTitle as any,
    body4: {
      fontFamily: 'medium, sans-serif',
      fontSize: '1.0625rem',
      color: textPrimary,
      letterSpacing: 0,
      lineHeight: 1.7,
    } as any,
    span: {
      fontFamily: 'regular, sans-serif',
      fontSize: '1.0625rem',
      lineHeight: 1.75,
      color: textPrimary,
    } as any,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: paperBg },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 999,
          textTransform: 'none' as const,
          letterSpacing: 0,
          fontFamily: 'medium, sans-serif',
          fontSize: '0.95rem',
          lineHeight: 1.3,
          padding: '12px 26px',
          transition: 'background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease',
        },
        outlined: {
          borderColor: 'rgba(44,44,44,0.45)',
          color: textPrimary,
          padding: '11px 25px',
          '&:hover': {
            backgroundColor: 'rgba(133,171,127,0.18)',
            borderColor: textPrimary,
          },
        },
        contained: {
          backgroundColor: brandGreen,
          color: textPrimary,
          boxShadow: 'none',
          '&:hover': {
            backgroundColor: textPrimary,
            color: '#ffffff',
            boxShadow: 'none',
          },
        },
        text: {
          color: textPrimary,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#ffffff',
          backgroundImage: 'none',
          boxShadow: 'none',
          borderBottom: `1px solid ${tokens.line}`,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: tokens.line,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          backgroundColor: '#ffffff',
          fontFamily: 'regular, sans-serif',
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(44,44,44,0.32)',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: textPrimary,
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: brandGreenDark,
            borderWidth: 2,
          },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontFamily: 'regular, sans-serif',
          color: textSecondary,
          '&.Mui-focused': {
            color: textPrimary,
          },
        },
      },
    },
    MuiRadio: {
      styleOverrides: {
        root: {
          color: 'rgba(44,44,44,0.55)',
          '&.Mui-checked': {
            color: brandGreenDark,
          },
        },
      },
    },
  },
});

export default theme;
