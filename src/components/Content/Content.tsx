import { Helmet } from 'react-helmet';
import { Box, Typography } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import PageWrapper from '../layout/PageWrapper';
import ResponsiveImage from '../common/ResponsiveImage';
// Theme is provided globally via ThemeProvider in index.tsx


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
      <>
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
          <link rel="preload" as="image" href="/titelbild.jpg" fetchPriority="high"/>
        </Helmet>

        <PageWrapper maxWidth="xl">
        <Grid container marginTop={5} sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'center'}}>
          <Grid size={{ xs: 12, md: 7 }} alignContent={'center'} padding={0}>
            <Item sx={{ backgroundColor: (t) => t.palette.background.default, boxShadow: 'none', padding: 0 }}>
              <ResponsiveImage
                name="forestBeach"
                dir="/optimized"
                alt="Ein schmaler, geschwungener Sandweg führt durch einen lichten Wald mit hohen, schlanken Bäumen entlang einer sanften, grasbewachsenen Böschung direkt am Meer."
                sizes="(min-width: 900px) 58vw, 100vw"
                fallbackSrc="/forestBeach.jpg"
                priority
                imgProps={{ style: { borderTopLeftRadius: 6, borderTopRightRadius: 6, borderBottomRightRadius: 0, borderBottomLeftRadius: 6 } }}
              />
            </Item>
          </Grid>
          <Grid
              size={{ xs: 12, md: 5 }}
              alignContent={'center'}
              sx={{
                px: { xs: 0, md: 2 },
              }}
          >
            <Item sx={{ backgroundColor: (t) => t.palette.background.default, boxShadow: 'none', width: '100%' }}>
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
              size={{ xs: 12, md: 12 }}
              container
              spacing={4}
              alignItems="center"
              sx={{
                px: { xs: 0, md: 2 },
              }}
              marginTop={3}
          >
            <Grid size={{ xs: 12, md: 7 }}>
              <Item sx={{ backgroundColor: (t) => t.palette.background.default, boxShadow: 'none'}}>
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

                <Typography variant="body1" textAlign={'start'} mb={2} mt={10} gutterBottom>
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
            <Grid size={{ xs: 12, md: 5 }}>
              <Item sx={{ backgroundColor: (t) => t.palette.background.default, boxShadow: 'none', padding: 0 }}>
                <ResponsiveImage
                  name="titelbild"
                  dir="/optimized"
                  alt="Ein schmaler, geschwungener Sandweg führt durch einen lichten Wald mit hohen, schlanken Bäumen entlang einer sanften, grasbewachsenen Böschung direkt am Meer."
                  sizes="(min-width: 1200px) 40vw, (min-width: 900px) 50vw, 90vw"
                  fallbackSrc="/titelbild.jpg"
                  priority
                  imgProps={{ style: { borderTopLeftRadius: 0 , borderTopRightRadius: 6, borderBottomRightRadius: 6, borderBottomLeftRadius: 6 } }}
                />
              </Item>
            </Grid>
          </Grid>
        </Grid>
        </PageWrapper>
      </>
  );
};

export default Content;