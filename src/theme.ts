import { createTheme, responsiveFontSizes } from '@mui/material/styles';

const brandGreen = '#85ab7f';
const textPrimary = '#2c2c2c';
const textSecondary = '#5c6370';
const paperBg = '#f8f7f4';

let theme = createTheme({
  palette: {
    primary: {
      main: brandGreen,
      dark: '#6d9368',
    },
    text: {
      primary: textPrimary,
      secondary: textSecondary,
    },
    background: {
      default: paperBg,
      paper: '#ffffff',
    },
    divider: 'rgba(0,0,0,0.08)',
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    h4: {
      fontFamily: 'medium, sans-serif',
      fontSize: '2rem',
      letterSpacing: 0.8,
      lineHeight: 1.4,
      color: brandGreen,
    },
    h1: {
      fontFamily: 'medium, sans-serif',
      fontSize: '2rem',
      letterSpacing: 0.8,
      lineHeight: 1.4,
    },
    h2: {
      fontFamily: 'regular, sans-serif',
      fontSize: '1.5rem',
      letterSpacing: 0.6,
      lineHeight: 1.4,
    },
    h6: {
      fontFamily: 'regular, sans-serif',
      fontSize: '1.5rem',
      letterSpacing: 0.6,
      lineHeight: 1.4,
      color: brandGreen,
    },
    h5: {
      fontFamily: 'medium, sans-serif',
      fontSize: '1.5rem',
      letterSpacing: 0.6,
      lineHeight: 1.4,
      color: brandGreen,
    },
    p: {
      fontFamily: 'light, sans-serif',
      fontSize: '0.9rem',
      color: textSecondary,
      letterSpacing: 0.2,
      lineHeight: 1.75,
    } as any,
    body1: {
      fontFamily: 'regular, sans-serif',
      fontSize: '1rem',
      color: textSecondary,
      letterSpacing: 0.3,
      lineHeight: 1.75,
    },
    subtitle1: {
      fontFamily: 'light, sans-serif',
      fontSize: '1.05rem',
      color: textSecondary,
      letterSpacing: 0.3,
      lineHeight: 1.75,
    },
    body2: {
      fontFamily: 'light, sans-serif',
      fontSize: '0.95rem',
      color: textSecondary,
      letterSpacing: 0.2,
      lineHeight: 1.75,
    },
    // Custom variants (see src/mui.d.ts)
    body3: {
      fontFamily: 'regular, sans-serif',
      fontSize: '1.4rem',
      letterSpacing: 0.5,
      lineHeight: 1.4,
      color: brandGreen,
    } as any,
    body4: {
      fontFamily: 'medium, sans-serif',
      fontSize: '1rem',
      color: textSecondary,
      letterSpacing: 0.3,
      lineHeight: 1.75,
    } as any,
    span: {
      fontFamily: 'light, sans-serif',
      fontSize: '1.05rem',
      letterSpacing: 0.3,
      lineHeight: 1.75,
      color: brandGreen,
    } as any,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 8px rgba(0,0,0,0.07), 0 1px 3px rgba(0,0,0,0.05)',
          border: 'none',
          borderRadius: 12,
          backgroundColor: '#ffffff',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none' as const,
          letterSpacing: 0.4,
          fontFamily: 'regular, sans-serif',
          padding: '8px 20px',
          transition: 'all 0.2s ease',
        },
        outlined: {
          borderColor: brandGreen,
          color: brandGreen,
          '&:hover': {
            backgroundColor: brandGreen,
            color: '#ffffff',
            borderColor: brandGreen,
          },
        },
        contained: {
          backgroundColor: brandGreen,
          color: '#ffffff',
          boxShadow: 'none',
          '&:hover': {
            backgroundColor: '#6d9368',
            boxShadow: 'none',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#ffffff',
          backgroundImage: 'none',
          boxShadow: '0 1px 12px rgba(0,0,0,0.07)',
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
          borderColor: 'rgba(0,0,0,0.08)',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          backgroundColor: '#ffffff',
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: brandGreen,
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: brandGreen,
          },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          '&.Mui-focused': {
            color: brandGreen,
          },
        },
      },
    },
  },
});

theme = responsiveFontSizes(theme);

export default theme;
