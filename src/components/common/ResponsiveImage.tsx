import React from 'react';
import { Box } from '@mui/material';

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
  objectFit?: React.CSSProperties['objectFit'];
  borderRadius?: number | string;
  imgProps?: React.ImgHTMLAttributes<HTMLImageElement>;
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
  objectFit = 'cover',
  imgProps,
}: ResponsiveImageProps) {
  const makeSrcSet = (ext: string) =>
    widths.map((w) => `${dir}/${name}-${w}.${ext} ${w}w`).join(', ');

  const firstFormat = formats[0] ?? 'avif';
  const fallback =
    fallbackSrc || `${dir}/${name}-${Math.min(...widths)}.${firstFormat}`;

  const fetchPriority = priority ? 'high' : 'auto';
  const finalLoading: ImgLoading = priority ? 'eager' : loading;

  return (
    <Box component="picture" sx={{ display: 'block' }}>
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
        sx={{
          width: '100%',
          display: 'block',
          objectFit,
          ...(aspectRatio ? { aspectRatio } : {}),
        }}
        {...imgProps}
      />
    </Box>
  );
}

export default ResponsiveImage;
