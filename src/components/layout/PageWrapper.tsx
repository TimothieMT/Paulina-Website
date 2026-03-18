import { PropsWithChildren } from 'react';
import { Box, Container } from '@mui/material';

export interface PageWrapperProps {
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | false;
  paddingX?: number;
}

export default function PageWrapper({
  children,
  maxWidth = 'xl',
  paddingX = 2,
}: PropsWithChildren<PageWrapperProps>) {
  return (
    <Box
      component="main"
      sx={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        mt: { xs: 3, sm: 6 },
        mb: { xs: 6, sm: 10 },
        px: { xs: paddingX, sm: paddingX * 2 },
      }}
    >
      <Container maxWidth={maxWidth} disableGutters>
        {children}
      </Container>
    </Box>
  );
}
