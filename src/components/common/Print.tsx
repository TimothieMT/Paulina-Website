import { Box, SxProps, Theme } from '@mui/material';
import ResponsiveImage, { ResponsiveImageProps } from './ResponsiveImage';
import { tokens } from '../../theme';

export interface PrintProps extends ResponsiveImageProps {
  /** Versatz der grünen Fläche hinter dem Bild in Pixeln. */
  offset?: number;
  sx?: SxProps<Theme>;
}

/** Ein Foto wie ein aufgelegter Abzug: scharfe Kanten, dahinter versetzt eine Fläche im Markengrün. */
export default function Print({ offset = 14, sx, containerSx, ...image }: PrintProps) {
  return (
    <Box sx={[{ position: 'relative', mr: `${offset}px`, mb: `${offset}px` }, ...(Array.isArray(sx) ? sx : [sx])]}>
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          transform: `translate(${offset}px, ${offset}px)`,
          backgroundColor: tokens.green,
        }}
      />
      <ResponsiveImage
        {...image}
        containerSx={{
          position: 'relative',
          boxShadow: '0 22px 44px -30px rgba(44,44,44,0.55)',
          ...(containerSx as object),
        }}
      />
    </Box>
  );
}
