import { Card, CardContent, Typography } from '@mui/material';
import ResponsiveImage from '../common/ResponsiveImage';

export interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  priority?: boolean;
}

export default function ServiceCard({ title, description, image, priority = false }: ServiceCardProps) {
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
    <Card
      component="article"
      itemScope
      itemType="https://schema.org/Service"
      id={slug}
      sx={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: (t) => t.palette.background.default, border: '1px solid', borderColor: '#85ab7f' }}
    >
      <ResponsiveImage
        name={base}
        dir="/optimized"
        alt={title}
        widths={[320, 600, 800, 1200]}
        sizes="(max-width: 600px) 88vw, (max-width: 1200px) 42vw, 240px"
        priority={priority}
        objectFit="cover"
        aspectRatio="4 / 3"
        intrinsicWidth={800}
        intrinsicHeight={600}
        imgProps={{ itemProp: 'image' }}
      />
      <CardContent sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <meta itemProp="areaServed" content="Lübeck, Schleswig-Holstein, Deutschland" />
        <meta itemProp="serviceType" content={title} />
        <meta itemProp="category" content="Psychotherapie, Systemische Therapie" />
        <Typography
          gutterBottom
          variant="body3"
          sx={{
            wordBreak: 'break-word',
            whiteSpace: 'normal',
            lineHeight: 1.3,
            minHeight: { xs: 0, sm: 'unset' },
            textAlign: 'left',
          }}
          itemProp="name"
        >
          {title}
        </Typography>
        <Typography variant="subtitle1" component="p" sx={{ color: 'text.secondary', mt: 1 }} itemProp="description">
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
}
