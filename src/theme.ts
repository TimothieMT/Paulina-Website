import { createTheme, responsiveFontSizes } from '@mui/material/styles';

// Centralized MUI theme to enforce DRY & KISS across the app
// Note: Custom variants like body3/body4 are allowed via project type augmentation (see mui.d.ts)
const brandGreen = '#85ab7f';
const brandGray = '#737373';

let theme = createTheme({
  palette: {
    primary: {
      main: brandGreen,
    },
    text: {
      primary: '#111',
      secondary: brandGray,
    },
    background: {
      default: '#efeeee',
      paper: '#fff',
    },
  },
  typography: {
    h4: {
      fontFamily: 'medium, sans-serif',
      fontSize: '2rem',
      letterSpacing: 3,
      lineHeight: 1.5,
      color: brandGreen,
    },
    h1: {
      fontFamily: 'medium, sans-serif',
      fontSize: '2rem',
      letterSpacing: 3,
      lineHeight: 1.5,
    },
    h2: {
      fontFamily: 'regular, sans-serif',
      fontSize: '1.5rem',
      letterSpacing: 3,
      lineHeight: 1.5,
    },
    h6: {
      fontFamily: 'regular, sans-serif',
      fontSize: '1.5rem',
      letterSpacing: 3,
      lineHeight: 1.5,
      color: brandGreen,
    },
    h5: {
      fontFamily: 'medium, sans-serif',
      fontSize: '1.5rem',
      letterSpacing: 3,
      lineHeight: 1.5,
      color: brandGreen,
    },
    // Non-variant convenience for styled components when needed
    p: {
      fontFamily: 'thin, sans-serif',
      fontSize: '0.8rem',
      color: brandGray,
      letterSpacing: 3,
      lineHeight: 1.5,
    } as any,
    body1: {
      fontFamily: 'regular, sans-serif',
      fontSize: '1rem',
      color: brandGray,
      letterSpacing: 3,
      lineHeight: 1.5,
    },
    subtitle1: {
      fontFamily: 'light, sans-serif',
      fontSize: '1.1rem',
      color: brandGray,
      letterSpacing: 3,
      lineHeight: 1.5,
    },
    body2: {
      fontFamily: 'light, sans-serif',
      fontSize: '1rem',
      color: brandGray,
      letterSpacing: 3,
      lineHeight: 1.5,
    },
    // Custom variants used in the project (see src/mui.d.ts)
    body3: {
      fontFamily: 'regular, sans-serif',
      fontSize: '1.5rem',
      letterSpacing: 3,
      lineHeight: 1.5,
      color: brandGreen,
    } as any,
    body4: {
      fontFamily: 'medium, sans-serif',
      fontSize: '1rem',
      color: brandGray,
      letterSpacing: 3,
      lineHeight: 1.5,
    } as any,
    span: {
      fontFamily: 'light, sans-serif',
      fontSize: '1.1rem',
      letterSpacing: 3,
      lineHeight: 1.5,
      color: brandGreen,
    } as any,
  },
});

theme = responsiveFontSizes(theme);

export default theme;
