import { Card, CardContent, Typography } from '@mui/material';
import ResponsiveImage from '../common/ResponsiveImage';

export interface ServiceCardProps {
  title: string;
  description: string;
  image: string; // path like "/psychotherapie.jpg"
}

export default function ServiceCard({ title, description, image }: ServiceCardProps) {
  const base = image.replace(/^\//, '').replace(/\.[a-zA-Z0-9]+$/, '');
  return (
    <Card sx={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: (t) => t.palette.background.default, border: '1px solid', borderColor: 'text.secondary' }}>
      <ResponsiveImage name={base} dir="/optimized" alt={title} sizes="(min-width: 900px) 400px, 100vw" objectFit="cover" imgProps={{ style: { height: 200 } }} />
      <CardContent sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <Typography
          gutterBottom
          variant="body3"
          component="div"
          sx={{
            wordBreak: 'break-word',
            whiteSpace: 'normal',
            fontSize: { xs: '1.1rem', sm: '1.5rem' },
            lineHeight: 1.3,
            minHeight: { xs: 0, sm: 'unset' },
            textAlign: 'left',
          }}
        >
          {title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1 }}>
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
}
