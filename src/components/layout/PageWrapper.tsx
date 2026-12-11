import { PropsWithChildren } from 'react';
import { Box } from '@mui/material';

/**
 * Hauptbereich einer Seite über die volle Breite. Die Abstände und die Inhaltsbreite
 * regeln die Bausteine darin (`PageHeader`, `Shell`), damit Flächen bis zum Rand laufen können.
 */
export default function PageWrapper({ children, flush = false }: PropsWithChildren<{ flush?: boolean }>) {
  return (
    // `flush`: Die Seite endet mit einer Fläche, die direkt an die Fußzeile anschließt.
    <Box component="main" sx={{ position: 'relative', width: '100%', pb: flush ? 0 : { xs: 9, md: 13 } }}>
      {children}
    </Box>
  );
}
