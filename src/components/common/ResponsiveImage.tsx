import React from 'react';
import { Box, SxProps, Theme } from '@mui/material';

type ImgLoading = 'lazy' | 'eager';
type ImgDecoding = 'async' | 'auto' | 'sync';

export interface ResponsiveImageProps {
  name: string;
  dir?: string;
  widths?: number[];
  formats?: Array<'avif' | 'webp'>;
  alt: string;
  sizes?: string;
  loading?: ImgLoading;
  decoding?: ImgDecoding;
  priority?: boolean;
  fallbackSrc?: string;
  aspectRatio?: string;
  intrinsicWidth?: number;
  intrinsicHeight?: number;
  objectFit?: React.CSSProperties['objectFit'];
  borderRadius?: number | string;
  imgProps?: React.ImgHTMLAttributes<HTMLImageElement>;
  containerSx?: SxProps<Theme>;
  imgSx?: SxProps<Theme>;
}

const defaultWidths = [400, 800, 1200, 1600];

export function ResponsiveImage({
  name,
  dir = '/optimized',
  widths = defaultWidths,
  formats = ['avif'],
  alt,
  sizes = '(min-width: 900px) 50vw, 90vw',
  loading = 'lazy',
  decoding = 'async',
  priority = false,
  fallbackSrc,
  aspectRatio,
  intrinsicWidth,
  intrinsicHeight,
  objectFit = 'cover',
  imgProps,
  containerSx,
  imgSx,
}: ResponsiveImageProps) {
  const makeSrcSet = (ext: string) =>
    widths.map((w) => `${dir}/${name}-${w}.${ext} ${w}w`).join(', ');

  const firstFormat = formats[0] ?? 'avif';
  const fallback =
    fallbackSrc || `${dir}/${name}-${Math.min(...widths)}.${firstFormat}`;

  const fetchPriority = priority ? 'high' : 'auto';
  const finalLoading: ImgLoading = priority ? 'eager' : loading;

  // Try to compute height from aspect ratio if only width provided
  let widthAttr = intrinsicWidth;
  let heightAttr = intrinsicHeight;
  if (!heightAttr && aspectRatio && widthAttr) {
    const parts = aspectRatio.split('/').map((p) => Number(String(p).trim()));
    if (parts.length === 2 && parts.every((n) => !Number.isNaN(n) && n > 0)) {
      const [w, h] = parts;
      const ratio = w / h;
      heightAttr = Math.round(widthAttr / ratio);
    }
  }

  return (
    <Box component="picture" sx={{ display: 'block', ...(containerSx || {}) }}>
      {formats.map((fmt) => (
        <source
          key={fmt}
          type={`image/${fmt}`}
          srcSet={makeSrcSet(fmt)}
          sizes={sizes}
        />)
      )}
      <Box
        component="img"
        src={fallback}
        alt={alt}
        loading={finalLoading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        width={widthAttr}
        height={heightAttr}
        sx={{
          width: '100%',
          display: 'block',
          objectFit,
          ...(aspectRatio ? { aspectRatio } : {}),
          ...(imgSx || {}),
        }}
        {...imgProps}
      />
    </Box>
  );
}

export default ResponsiveImage;
