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
  height: '100%', // Make sure Item always fills the available vertical space
  boxSizing: 'border-box'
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
        </Helmet>

        <Grid
            container
            spacing={3}
            marginBottom={7}
            marginTop={5}
            sx={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-around',
              alignItems: 'stretch',
            }}
            minHeight={{ xs: 'auto', md: '80vh' }}
        >
          <Grid
              size={{ xs: 12, md: 5 }}
              alignContent="center"
              sx={{
                display: 'flex',
                flexDirection: 'column',
                height: { xs: 'auto', md: '100%' }
              }}
          >
            <Item sx={{
              backgroundColor: '#efeeee',
              boxShadow: 'none',
              display: 'flex',
              alignItems: 'stretch',
              height: '100%',
              padding: 0,
              justifyContent: {xs: 'center', md:'none'}
            }}>
              <Box
                  component="img"
                  src="/titelbild.jpg"
                  alt="Porträt einer lächelnden Frau mit langen blonden Haaren und Brille, die in einem Büro vor einem Fenster sitzt."
                  sx={{
                    width: { xs: '90%', md: '100%' },
                    height: { xs: 'auto', md: '100%' },
                    objectFit: 'cover',
                    borderRadius: '6px',
                    minHeight: 200,
                  }}
              />
            </Item>
          </Grid>
          <Grid
              size={{ xs: 12, md: 7 }}
              alignContent="center"
              sx={{
                paddingLeft: { xs: '20px', md: '0px' },
                paddingRight: { xs: '20px', md: '0px' },
                display: 'flex',
                flexDirection: 'column',
                height: { xs: 'auto', md: '100%' }
              }}
          >
            <Item sx={{ backgroundColor: '#efeeee', boxShadow: 'none', height: '100%' }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                <Typography variant="body1" textAlign={'start'} mb={3} gutterBottom>
                  <Typography variant="body3">Herzlich willkommen!</Typography>
                </Typography>
                <Typography variant="body4" textAlign={'start'} sx={{ float: 'left' }} mb={3} gutterBottom>
                  Psychotherapie für Einzelpersonen, Paare, Familien und andere Mehrpersonensettings.
                </Typography>
                <Typography variant="body4" textAlign={'start'} sx={{ float: 'left' }} mb={3} gutterBottom>
                  Sowohl Online-Therapie als auch vor Ort in der Altstadt Lübeck möglich.
                </Typography>
              </Box>
              <Typography variant="body1" textAlign={'start'} mb={3} gutterBottom>
                Die systemische Therapie ist ein ganzheitlicher Ansatz, der Menschen in ihrem Facettenreichtum und Kontext betrachtet.
                Jeder Mensch erlebt die Welt auf seine Weise, geprägt von individuellen Erfahrungen und Perspektiven, und steht daher vor Herausforderungen, die passgenaue und auf seine Situation abgestimmte Lösungen erfordern.
                Ich lade Sie ein, aus starren, potenziell dysfunktionalen und festgefahrenen kognitiven Mustern auszubrechen, um gemeinsam mit mir Ihre persönlichen Ressourcen zu entdecken, Rückenwind in Ihren Herausforderungen zu erfahren und mithilfe von Möglichkeitsräumen und multidimensionalen Perspektiven neue Wege zu dynamischen Veränderungen, neuen Lösungen und einem erfüllteren Leben zu finden – ein Leben mit mehr Raum für Stärke, Leichtigkeit und Zufriedenheit.
              </Typography>
              <Typography variant="body1" textAlign={'start'} mb={3} gutterBottom>
                <Typography variant="body3">Was ist systemische Psychotherapie?</Typography>
              </Typography>
              <Typography variant="body1" textAlign={'start'} mb={3} gutterBottom>
                Die systemische Therapie ist ein Ansatz, der den Menschen nicht isoliert, sondern als Teil eines größeren sozialen Kontexts betrachtet. Im Mittelpunkt stehen das persönliche Erleben sowie die Wechselwirkungen in Familien, Partnerschaften und anderen sozialen Gruppen, die oft den Kern individueller Probleme bilden.
                Insgesamt unterstützt die systemische Therapie dabei, Konflikte zu lösen, gesündere Beziehungsstrukturen zu entwickeln und nachhaltige Veränderungen im gesamten System zu bewirken.
              </Typography>
              <Typography variant="body1" textAlign={'start'} mb={3} gutterBottom>
                <Typography variant="body3">Wie kann ich Ihnen helfen?</Typography>
              </Typography>
              <Typography variant="body1" textAlign={'start'} mb={3} gutterBottom>
                Ob Sie sich in einer persönlichen Krise befinden, Beziehungsprobleme haben oder einfach nur das Gefühl haben, festzustecken – ich biete Ihnen einen sicheren Raum, in dem Sie sich öffnen, Erkenntnisse erlangen und wachsen können. Gemeinsam arbeiten wir daran, Ihre Lebensqualität zu verbessern und neue Perspektiven zu entwickeln.
                Nun ist die richtige Zeit für neue Impulse und mögliche Veränderungen gekommen!
                Die systemische Therapie ist ein wirksames und wissenschaftlich anerkanntes psychotherapeutisches Richtlinienverfahren.
              </Typography>
            </Item>
          </Grid>
        </Grid>
      </ThemeProvider>
  );
};

export default Content;