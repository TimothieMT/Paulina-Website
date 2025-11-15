import { Helmet } from 'react-helmet';
import { Box, Typography } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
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
    },
    body4: {
      fontFamily: 'medium, sans-serif',
      fontSize: '1rem',
      color: '#737373',
      letterSpacing: 3,
      lineHeight: 1.5,
    },
  },
});

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
  border: 'none',
}));

const Content = () => {
  return (
      <ThemeProvider theme={customTheme}>
        <Helmet>
          <title>Systemische Therapie – Systemische Therapeutin und Beraterin in Lübeck | Paulina Tolk</title>
          <meta
              name="description"
              content="Erfahren Sie mehr über den Ansatz der systemischen Therapie, bei der der Mensch als Teil eines größeren sozialen Kontexts betrachtet wird. Optimieren Sie Ihre Beziehungen und Kommunikationsmuster."
          />
          <link rel="canonical" href="https://www.therapie-tolk.de/" />
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "Systemische Therapie Paulina Tolk",
              url: "https://www.therapie-tolk.de/",
              image: "https://www.therapie-tolk.de/titelbild.jpg",
              areaServed: "Lübeck und Online",
              priceRange: "€€",
              description:
                "Systemische Therapie und Beratung für Einzelpersonen, Paare und Familien in Lübeck und online.",
            })}
          </script>
          {/* Preload the LCP hero image on the homepage */}
          <link rel="preload" as="image" href="/titelbild.jpg" fetchpriority="high"/>
        </Helmet>

        <Grid
            container
            marginTop={5}
            sx={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-around',
            }}
            minHeight={{ xs: 'auto', md: '80vh' }}
        >
          <Grid size={{ xs: 12, md: 6 }} alignContent={'center'} padding={0}>
            <Item sx={{ backgroundColor: '#efeeee', boxShadow: 'none', padding: 0 }}>
              <picture>
                <source type="image/avif" srcSet="/optimized/forestBeach-800.avif 800w, /optimized/forestBeach-1200.avif 1200w, /optimized/forestBeach-1600.avif 1600w" sizes="(min-width: 900px) 50vw, 100vw" />
                <source type="image/webp" srcSet="/optimized/forestBeach-800.webp 800w, /optimized/forestBeach-1200.webp 1200w, /optimized/forestBeach-1600.webp 1600w" sizes="(min-width: 900px) 50vw, 100vw" />
                <Box
                  component="img"
                  src="/forestBeach.jpg"
                  alt="Ein schmaler, geschwungener Sandweg führt durch einen lichten Wald mit hohen, schlanken Bäumen entlang einer sanften, grasbewachsenen Böschung direkt am Meer."
                  loading="lazy"
                  decoding="async"
                  sx={{
                    width: '100%',
                    aspectRatio: '3 / 2',
                    borderTopLeftRadius: '6px',
                    borderTopRightRadius: '6px',
                    borderBottomRightRadius: 0,
                    borderBottomLeftRadius: '6px',
                  }}
                />
              </picture>
            </Item>
          </Grid>
          <Grid
              size={{ xs: 12, md: 6 }}
              width={'600px'}
              alignContent={'center'}
              sx={{
                paddingLeft: { xs: '40px', md: '40px' },
              }}
          >
            <Item sx={{ backgroundColor: '#efeeee', boxShadow: 'none', width: '90%' }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                <Typography variant="body1" textAlign={'start'} mb={2} gutterBottom>
                  <Typography variant="body3">Herzlich willkommen!</Typography>
                </Typography>
                <Typography variant="body4" textAlign={'start'} sx={{ float: 'left' }} mb={2} gutterBottom>
                  Psychotherapie für Einzelpersonen, Paare, Familien und andere Mehrpersonensettings.
                </Typography>
                <Typography variant="body4" textAlign={'start'} sx={{ float: 'left' }} mb={4} gutterBottom>
                  Sowohl von überall aus in Form von Online-Therapie als auch vor Ort in der Lübecker Altstadt möglich.
                </Typography>
              </Box>
              <Typography variant="body1" textAlign={'start'} mb={2} gutterBottom>
                Die systemische Therapie ist ein ganzheitlicher Ansatz, der Menschen in ihrem Facettenreichtum und Kontext betrachtet.
              </Typography>
              <Typography variant="body1" textAlign={'start'} mb={2} gutterBottom>
                Jeder Mensch erlebt die Welt auf seine Weise, geprägt von individuellen Erfahrungen und Perspektiven. Entsprechend steht jeder vor Herausforderungen, die passgenaue und auf die eigene Situation abgestimmte Lösungen erfordern.
              </Typography>
              <Typography variant="body1" textAlign={'start'} mb={2} gutterBottom>
                Ich lade Sie ein, aus starren, potenziell dysfunktionalen und festgefahrenen kognitiven Mustern auszubrechen, um gemeinsam mit mir Ihre persönlichen Ressourcen zu entdecken.
              </Typography>
              <Typography variant="body1" textAlign={'start'} mb={2} gutterBottom>
                Rückenwind dürfen Sie in Ihren Herausforderungen erfahren mithilfe von Möglichkeitsräumen und multidimensionalen Perspektiven finden Sie neue Wege zu dynamischen Veränderungen, neuen Lösungen und einem erfüllteren Leben.
              </Typography>
              <Typography variant="body1" textAlign={'start'} mb={2} gutterBottom>
                So entsteht Raum für mehr Stärke, Leichtigkeit und Zufriedenheit.
              </Typography>
            </Item>
          </Grid>
          <Grid
              size={{ xs: 12, md: 6 }}
              width={'600px'}
              alignContent={'start'}
              sx={{
                paddingLeft: { xs: '40px', md: '30px' },
              }}
              marginTop={3}
          >
            <Item sx={{ backgroundColor: '#efeeee', boxShadow: 'none', width: '90%' }}>
              <Typography variant="body1" textAlign={'start'} mb={2} gutterBottom>
                <Typography variant="body3">Was ist systemische Psychotherapie?</Typography>
              </Typography>
              <Typography variant="body1" textAlign={'start'} mb={2} gutterBottom>
                Die systemische Therapie ist ein Ansatz, der den Menschen nicht isoliert, sondern als Teil eines größeren sozialen Kontexts betrachtet.
              </Typography>
              <Typography variant="body1" textAlign={'start'} mb={2} gutterBottom>
                Im Mittelpunkt stehen das persönliche Erleben sowie die Wechselwirkungen in Familien, Partnerschaften und anderen sozialen Gruppen, die oft den Kern individueller Probleme bilden.
              </Typography>
              <Typography variant="body1" textAlign={'start'} mb={2} gutterBottom>
                Insgesamt unterstützt die systemische Therapie dabei, Konflikte zu lösen, gesündere Beziehungsstrukturen zu entwickeln und nachhaltige Veränderungen im gesamten System zu bewirken.
              </Typography>

              <Typography variant="body1" textAlign={'start'} mb={2} gutterBottom>
                <Typography variant="body3">Wie kann ich Ihnen helfen?</Typography>
              </Typography>
              <Typography variant="body1" textAlign={'start'} mb={2} gutterBottom>
                Ob Sie sich in einer persönlichen Krise befinden, Beziehungsprobleme haben oder einfach nur das Gefühl haben, festzustecken: Ich biete Ihnen einen sicheren Raum, in dem Sie sich öffnen, Erkenntnisse erlangen und wachsen können.
              </Typography>
              <Typography variant="body1" textAlign={'start'} mb={2} gutterBottom>
                Gemeinsam arbeiten wir daran, Ihre Lebensqualität zu verbessern und neue Perspektiven zu entwickeln. Nun ist die richtige Zeit für neue Impulse und mögliche Veränderungen gekommen!
              </Typography>
              <Typography variant="body1" textAlign={'start'} mb={2} gutterBottom>
                Die systemische Therapie ist ein wirksames und wissenschaftlich anerkanntes psychotherapeutisches Richtlinienverfahren.
              </Typography>
            </Item>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }} alignContent={'center'} marginBottom={2} marginTop={1}>
            <Item sx={{ backgroundColor: '#efeeee', boxShadow: 'none', padding: 0 }}>
              <picture>
                <source type="image/avif" srcSet="/optimized/titelbild-800.avif 800w, /optimized/titelbild-1200.avif 1200w, /optimized/titelbild-1600.avif 1600w" sizes="(min-width: 900px) 50vw, 100vw" />
                <source type="image/webp" srcSet="/optimized/titelbild-800.webp 800w, /optimized/titelbild-1200.webp 1200w, /optimized/titelbild-1600.webp 1600w" sizes="(min-width: 900px) 50vw, 100vw" />
                <Box
                  component="img"
                  src="/titelbild.jpg"
                  alt="Ein schmaler, geschwungener Sandweg führt durch einen lichten Wald mit hohen, schlanken Bäumen entlang einer sanften, grasbewachsenen Böschung direkt am Meer."
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  sx={{
                    width: '100%',
                    aspectRatio: '3 / 2',
                    objectFit: 'cover',
                    borderTopLeftRadius: 0,
                    borderTopRightRadius: '6px',
                    borderBottomRightRadius: '6px',
                    borderBottomLeftRadius: '6px',
                  }}
                />
              </picture>
            </Item>
          </Grid>
        </Grid>
      </ThemeProvider>
  );
};

export default Content;