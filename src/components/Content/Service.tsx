import { Helmet } from 'react-helmet';
import { Box, Typography, Card, CardContent } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { createTheme, ThemeProvider } from '@mui/material/styles';

const customTheme = createTheme({
  typography: {
    h4: {
      fontFamily: 'medium, sans-serif',
      fontSize: '2rem',
      letterSpacing: 3,
      lineHeight: 1.5,
      color: '#85ab7f',
    },
    h1: {
      fontFamily: 'medium, sans-serif',
      fontSize: '2rem',
      letterSpacing: 3,
      lineHeight: 1.5,
    },
    h2: {
      fontFamily: 'regular, sans-serif',
      fontSize: '1.5rem',
      letterSpacing: 3,
      lineHeight: 1.5,
    },
    h6: {
      fontFamily: 'regular, sans-serif',
      fontSize: '1.5rem',
      letterSpacing: 3,
      lineHeight: 1.5,
      color: '#85ab7f',
    },
    h5: {
      fontFamily: 'medium, sans-serif',
      fontSize: '1.5rem',
      letterSpacing: 3,
      lineHeight: 1.5,
      color: '#85ab7f',
    },
    p: {
      fontFamily: 'thin, sans-serif',
      fontSize: '0.8rem',
      color: '#737373',
      letterSpacing: 3,
      lineHeight: 1.5,
    },
    body1: {
      fontFamily: 'regular, sans-serif',
      fontSize: '1rem',
      color: '#737373',
      letterSpacing: 3,
      lineHeight: 1.5,
    },
    subtitle1: {
      fontFamily: 'light, sans-serif',
      fontSize: '1.1rem',
      color: '#737373',
      letterSpacing: 3,
      lineHeight: 1.5,
    },
    body2: {
      fontFamily: 'light, sans-serif',
      fontSize: '1rem',
      color: '#737373',
      letterSpacing: 3,
      lineHeight: 1.5,
    },
    body3: {
      fontFamily: 'regular, sans-serif',
      fontSize: '1.5rem',
      letterSpacing: 3,
      lineHeight: 1.5,
      color: '#85ab7f',
    }
  },
});

const services = [
  {
    title: 'Psychotherapie',
    description:
      'In der Psychotherapie lernen Sie, effektive Bewältigungsstrategien zu entwickeln, um mit Stress und emotionalen Belastungen umzugehen. Systemische Ansätze helfen Ihnen dabei, tief verwurzelte Verhaltensmuster zu erkennen und langfristig Ressourcen zu aktivieren, um mehr innere Ruhe und Zufriedenheit zu erlangen.',
    image: '/psychotherapie.jpg',
  },
  {
    title: 'Paartherapie',
    description:
      'Die Paartherapie bietet Ihnen einen geschützten Raum, um Kommunikationsprobleme zu erkennen und gemeinsam nachhaltige Lösungen zu erarbeiten. Mit professioneller Unterstützung können Sie Ihre Beziehung stärken und wertvolle Erkenntnisse gewinnen.',
    image: '/couple.jpg',
  },
  {
    title: 'Persönlichkeitsentwicklung',
    description:
      'Das Angebot zur Persönlichkeitsentwicklung fördert Ihre individuelle Entfaltung und unterstützt Sie dabei, Ihr Selbstbewusstsein nachhaltig zu stärken. Entdecken Sie Ihre Potenziale und lernen Sie, diese gezielt für Ihre persönliche und berufliche Weiterentwicklung einzusetzen.',
    image: '/persoenlichkeitsentwicklung.jpg',
  },
  {
    title: 'Angstbewältigung',
    description:
      'In den Sitzungen zur Angstbewältigung unterstütze ich Sie dabei, Ängste systematisch zu verstehen und Schritt für Schritt zu reduzieren. Themenbeispiele sind Prüfungsangst, Lampenfieber oder sozialen Unsicherheiten und andere. Erfahren Sie, wie Sie innere Blockaden überwinden, wieder mehr Selbstvertrauen entwickeln und langfristig mehr Lebensfreude gewinnen können.',
    image: '/angstbewältigung.jpg',
  },
  {
    title: 'Familientherapie',
    description:
      'Die Familientherapie unterstützt Familien dabei, bestehende Konflikte offen anzusprechen und gemeinsam konstruktive Lösungsansätze zu entwickeln. Fördern Sie eine harmonische Kommunikation und ein respektvolles Miteinander in Ihrem familiären Umfeld.',
    image: '/familientherapie.jpg',
  },
  {
    title: 'Mutterschaft',
    description:
      'Die Zeit der Mutterschaft bringt viele Veränderungen und Herausforderungen mit sich. Meine Begleitung hilft Ihnen, sich in der neuen Rolle zurechtzufinden, Ihr Selbstvertrauen zu stärken und einen liebevollen Umgang mit sich selbst und Ihrem Kind zu pflegen. Gemeinsam finden wir Wege, die Freuden und Anforderungen der Mutterschaft ressourcenreich und erfüllt zu erleben.',
    image: '/park.jpg',
  },
  {
    title: 'Elternschaft',
    description:
      'Eltern zu sein bedeutet, Verantwortung zu übernehmen und täglich neue Entscheidungen zu treffen. Ich unterstützen Sie dabei, Erziehungsziele klar zu definieren, einen wertschätzenden Umgang mit Ihrem Kind zu fördern und Konflikte konstruktiv zu lösen. Stärken Sie Ihre elterlichen Kompetenzen und schaffen Sie eine stabile, liebevolle Familienatmosphäre.',
    image: '/kids.jpg',
  },
  {
    title: 'Hypnose',
    description:
        'Hypnose ist eine bewährte Methode, um Zugang zum Unterbewusstsein zu erhalten und innere Blockaden zu lösen. In einem entspannten Zustand können neue Perspektiven entwickelt, Ängste abgebaut und persönliche Ziele effektiver erreicht werden. Entdecken Sie, wie Hypnose Sie auf dem Weg zu mehr Wohlbefinden und innerer Balance unterstützen kann.',
    image: '/clouds-4811772_1280.jpg',
  }
];

const Service = () => {
  const ResponsiveCardImage = ({ image, alt }: { image: string; alt: string }) => {
    const base = image.replace(/^\//, '').replace(/\.[a-zA-Z0-9]+$/, '');
    return (
      <Box sx={{ width: '100%', height: 200, overflow: 'hidden', borderTopLeftRadius: '4px', borderTopRightRadius: '4px' }}>
        <picture>
          <source
            type="image/avif"
            srcSet={`/optimized/${base}-400.avif 400w, /optimized/${base}-800.avif 800w, /optimized/${base}-1200.avif 1200w`}
            sizes="(min-width: 900px) 400px, 90vw"
          />
          <source
            type="image/webp"
            srcSet={`/optimized/${base}-400.webp 400w, /optimized/${base}-800.webp 800w, /optimized/${base}-1200.webp 1200w`}
            sizes="(min-width: 900px) 400px, 90vw"
          />
          <Box component="img" src={image} alt={alt} loading="lazy" decoding="async" sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        </picture>
      </Box>
    );
  };
  return (
    <ThemeProvider theme={customTheme}>
      <Helmet>
        <title>Meine Leistungen – Systemische Therapeutin und Beraterin in Lübeck | Paulina Tolk</title>
        <meta
            name="description"
            content="Entdecken Sie unsere individuellen psychotherapeutischen Leistungen: Psychotherapie, Paartherapie, Persönlichkeitsentwicklung, Angstbewältigung und Familientherapie in Lübeck."
        />
        <link rel="canonical" href="https://www.therapie-tolk.de/services"/>
      </Helmet>
      <Box
          component="section"
          aria-labelledby="services-heading"
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          mt: { xs: 4, sm: 8 },
          mb: { xs: 4, sm: 8 },
        }}
        minHeight={{ xs: 'auto', md: '80vh' }}
      >
        <Box
          sx={{
            backgroundColor: '#efeeee',
            width: { xs: '90%', sm: '70%' },
            p: { xs: 2, sm: 4 },
            textAlign: 'left',
          }}
        >
          <Typography
            variant="h4"
            component="h2"
            gutterBottom
            id="services-heading"
            textAlign="center"
          >
            Meine angebotenen Leistungen
          </Typography>
          <Typography variant="subtitle1" component="p" color="textSecondary" mb={4} textAlign={'center'}>
            Individuelle psychologische Beratung für Ihr Wohlbefinden – von Therapie über Konfliktlösung bis Persönlichkeitsentwicklung.
          </Typography>

          <Grid
            size={{ xs: 12, md: 5 }}
            container
            spacing={4}
            component="ul"
            sx={{ listStyle: 'none', p: 0, m: 0, justifyContent: 'center' }}
          >
            {services.map((service, index) => (
              <Card sx={{ maxWidth: 450, backgroundColor: '#efeeee', border: '1px solid #737373', height: 'auto' }} key={index}>
                <ResponsiveCardImage image={service.image} alt={service.title} />
                <CardContent>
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
                    {service.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {service.description}
                  </Typography>
                </CardContent>
              </Card>
            ))}
            <Typography component="p" textAlign={'center'}>
              Unabhängig von Ihrem individuellen Anliegen dürfen Sie sich vertrauensvoll an mich wenden. Ihr Thema ist bei mir willkommen und wird mit Wertschätzung und Professionalität und Offenheit behandelt.            </Typography>
          </Grid>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default Service;