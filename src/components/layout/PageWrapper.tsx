import { PropsWithChildren } from 'react';
import { Box, Container } from '@mui/material';

export interface PageWrapperProps {
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | false;
  paddingX?: number;
}

export default function PageWrapper({
  children,
  maxWidth = 'md',
  paddingX = 1,
}: PropsWithChildren<PageWrapperProps>) {
  return (
    <Box
      component="main"
      sx={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '96%',
        mt: { xs: 4, sm: 8 },
        mb: { xs: 4, sm: 8 },
        px: { xs: paddingX, sm: paddingX * 2 },
      }}
    >
      <Container maxWidth={maxWidth} disableGutters>
        {children}
      </Container>
    </Box>
  );
}
