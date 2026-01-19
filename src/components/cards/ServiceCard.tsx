import { Card, CardContent, Typography } from '@mui/material';
import ResponsiveImage from '../common/ResponsiveImage';

export interface ServiceCardProps {
  title: string;
  description: string;
  image: string; // path like "/psychotherapie.jpg"
}

export default function ServiceCard({ title, description, image }: ServiceCardProps) {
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
        sizes="(min-width: 900px) 400px, 100vw"
        objectFit="cover"
        imgProps={{ style: { height: 200 }, itemProp: 'image', loading: 'lazy', decoding: 'async' }}
      />
      <CardContent sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <meta itemProp="areaServed" content="Lübeck, Schleswig-Holstein, Deutschland" />
        <meta itemProp="serviceType" content={title} />
        <meta itemProp="category" content="Psychotherapie, Systemische Therapie" />
        <Typography
          gutterBottom
          variant="body3"
          component="h3"
          sx={{
            wordBreak: 'break-word',
            whiteSpace: 'normal',
            fontSize: { xs: '1.1rem', sm: '1.5rem' },
            lineHeight: 1.3,
            minHeight: { xs: 0, sm: 'unset' },
            textAlign: 'left',
          }}
          itemProp="name"
        >
          {title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1 }} itemProp="description">
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
}
