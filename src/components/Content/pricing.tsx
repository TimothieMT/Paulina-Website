import { Helmet } from 'react-helmet';
import { Box, Card, CardContent, Typography } from '@mui/material';
import Grid from '@mui/material/Grid2';
import PageWrapper from '../layout/PageWrapper';
// Theme is provided globally via ThemeProvider in index.tsx

const services = [
  {
    title: 'Einzelsetting',
    head: 'Therapiestunde (50 Minuten)',
    price: '139 €',
    description:
      'Im Rahmen der Einzeltherapie haben Sie die Möglichkeit, sich in einem geschützten Umfeld mit Ihren Anliegen auseinanderzusetzen. Gemeinsam betrachten wir Ihre Lebenssituation und erarbeiten individuelle Lösungsansätze.',
    subtitle:
      'Die Kosten der systemischen Therapie trägt die Klientin/der Klient auf Selbstzahlerbasis in Eigenleistung.',
  },
  {
    title: 'Multi-Personen-Setting',
    head: 'Therapiestunde (50 Minuten)',
    price: '196 €',
    description:
      'In der Multi-Personen-Therapie können Sie gemeinsam mit Ihrem Partner oder anderen Bezugspersonen an Ihren Themen arbeiten. Ich unterstütze Sie dabei, Ihre Beziehungen zu stärken und Konflikte zu lösen.',
    subtitle:
      'Die Kosten der systemischen Therapie trägt die Klientin/der Klient auf Selbstzahlerbasis in Eigenleistung.',
  }
];

const Pricing = () => {
  return (
    <>
      <Helmet>
        <title>Kostenübersicht – Systemische Therapeutin und Beraterin in Lübeck | Paulina Tolk</title>
        <meta
            name="description"
            content="Detaillierte Kostenübersicht zur systemischen Therapie. Erfahren Sie mehr über Honorar, Terminwahrnehmung, Zahlungsziel, Absagefristen und Ausfallhonorare in der Psychotherapie Praxis in Lübeck."
        />
        <link rel="canonical" href="https://www.therapie-tolk.de/pricing"/>
      </Helmet>
      <PageWrapper maxWidth="md">
        <Box component="article" sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          backgroundColor: (t) => t.palette.background.default,
          width: '90%',
          p: { xs: 2, sm: 4 },
        }}>
          <Typography variant="h4" component="h1" id="overview-heading" gutterBottom>
            Kostenübersicht
          </Typography>
          <Typography component="p" sx={{ mt: 2 }}>
            Die Kosten der systemischen Therapie trägt die Klientin/der Klient auf Selbstzahlerbasis in Eigenleistung.
          </Typography>
          <Grid
            size={{ xs: 12, md: 6 }}
            container
            spacing={8}
            component="ul"
            sx={{ listStyle: 'none', p: 0, m: 0, mt: 7, justifyContent: 'center' }}
          >
            {services.map((service, index) => (
              <Card sx={{ maxWidth: 345, backgroundColor: '#efeeee', border: '1px solid #737373' }} key={index}>
                <CardContent>
                  <Typography gutterBottom variant="body3" component="div">
                    {service.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', marginBottom: 2 }}>
                    {service.head}
                  </Typography>
                  <Typography variant="h6" sx={{ color: 'text.secondary' }}>
                    {service.price}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', mt: 3 }}>
                    {service.description}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Grid>
          <script type="application/ld+json">
            {JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'OfferCatalog',
              name: 'Therapieangebote',
              itemListElement: services.map((s) => ({
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: s.title,
                  description: s.description,
                },
                priceSpecification: {
                  '@type': 'PriceSpecification',
                  price: parseFloat((s.price || '0').replace(/[^0-9.,]/g, '').replace(',', '.')),
                  priceCurrency: 'EUR',
                },
              })),
              url: 'https://www.therapie-tolk.de/pricing',
            })}
          </script>
        </Box>
      </PageWrapper>
    </>
  );
};

export default Pricing;