import { Card, CardContent, Typography, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import ResponsiveImage from '../common/ResponsiveImage';

export interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  priority?: boolean;
  link?: string;
}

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
  const shortDescription = description.length > 240 ? `${description.slice(0, 240).trim()}…` : description;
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
        widths={[320, 400, 600, 800, 1200]}
        sizes="(max-width: 600px) calc(100vw - 32px), (max-width: 1200px) 42vw, 360px"
        priority={priority}
        objectFit="cover"
        aspectRatio="4 / 3"
        intrinsicWidth={800}
        intrinsicHeight={600}
        imgProps={{ itemProp: 'image' }}
      />
      <CardContent sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, gap: 1.5 }}>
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
        <Typography variant="subtitle1" component="p" sx={{ color: 'text.secondary', flexGrow: 1 }} itemProp="description">
          {description}
        </Typography>
        {link && (
          <Button
            component={RouterLink}
            to={link}
            variant="outlined"
            color="primary"
            fullWidth
            sx={{ mt: 'auto', '&:hover': { backgroundColor: '#85ab7f', color: '#efeeee' } }}
          >
            Mehr erfahren
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
