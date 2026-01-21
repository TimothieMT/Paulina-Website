import '@mui/material/styles';
import { CSSProperties } from 'react';

declare module '@mui/material/styles' {
  interface TypographyVariants {
    p: CSSProperties;
    body3: CSSProperties;
    span: CSSProperties;
  }

  interface TypographyVariantsOptions {
    p?: CSSProperties;
    body3?: CSSProperties;
    span?: CSSProperties;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    p: true;
    body3: true;
    span: true;
  }
}

// 2. TypeScript-Typen erweitern
declare module '@mui/material/styles' {
  interface TypographyVariants {
    body4: React.CSSProperties;
  }

  // allow configuration using `createTheme`
  interface TypographyVariantsOptions {
    body4?: React.CSSProperties;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    body4: true;
  }
}