import { PropsWithChildren } from 'react';
import { Box, SxProps, Theme } from '@mui/material';

export interface ShellProps {
  /** Maximale Breite des Inhalts in Pixeln. */
  width?: number;
  sx?: SxProps<Theme>;
  component?: React.ElementType;
}

/** Zentrierte Inhaltsspalte mit einheitlichen Seitenrändern. Alle Seiten richten sich daran aus. */
export default function Shell({ children, width = 1180, sx, component = 'div' }: PropsWithChildren<ShellProps>) {
  return (
    <Box
      component={component}
      sx={[
        {
          width: '100%',
          maxWidth: width + 2 * 48,
          mx: 'auto',
          px: { xs: '20px', sm: '32px', md: '48px' },
          boxSizing: 'border-box',
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {children}
    </Box>
  );
}
