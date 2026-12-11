import { Box, Link as MuiLink, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import ResponsiveImage from '../common/ResponsiveImage';
import { textLinkSx } from '../blocks/Blocks';

export interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  priority?: boolean;
  link?: string;
}

/** Ein Angebot in der Übersicht: Bild, Titel, kurzer Text und der Link zur Seite. Ohne Kartenrahmen. */
export default function ServiceCard({ title, description, image, priority = false, link }: ServiceCardProps) {
  const base = image.replace(/^\//, '').replace(/\.[a-zA-Z0-9]+$/, '');
  const slug = title
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return (
    <Box
      component="article"
      itemScope
      itemType="https://schema.org/Service"
      id={slug}
      sx={{ width: '100%', display: 'flex', flexDirection: 'column', scrollMarginTop: 120 }}
    >
      <ResponsiveImage
        name={base}
        dir="/optimized"
        alt=""
        widths={[320, 400, 600, 800, 1200]}
        sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 900px) 45vw, 360px"
        priority={priority}
        objectFit="cover"
        aspectRatio="4 / 3"
        intrinsicWidth={800}
        intrinsicHeight={600}
        imgProps={{ itemProp: 'image' }}
      />
      <meta itemProp="areaServed" content="Lübeck, Schleswig-Holstein, Deutschland" />
      <meta itemProp="serviceType" content={title} />
      <Typography variant="h3" component="h3" sx={{ mt: 2.5, mb: 0 }} itemProp="name">
        {title}
      </Typography>
      <Typography variant="body2" component="p" sx={{ mt: 1.25, mb: 0, flexGrow: 1 }} itemProp="description">
        {description}
      </Typography>
      {link && (
        <MuiLink
          component={RouterLink}
          to={link}
          aria-label={`Mehr erfahren: ${title}`}
          sx={{ ...textLinkSx, mt: 2, alignSelf: 'flex-start', fontFamily: 'medium, sans-serif', fontSize: '0.95rem' }}
        >
          Mehr erfahren
        </MuiLink>
      )}
    </Box>
  );
}
