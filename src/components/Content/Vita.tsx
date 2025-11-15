import { Helmet } from 'react-helmet';
import { Box, Divider, Typography } from '@mui/material';
import {createTheme, styled, ThemeProvider} from '@mui/material/styles';
import Paper from "@mui/material/Paper";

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

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
  border: 'none',
}));

const Vita = () => {
  return (
    <ThemeProvider theme={customTheme}>
      <Helmet>
        <title>Über mich – Mein Werdegang & Qualifikationen | Systemische Therapeutin und Beraterin in Lübeck</title>
        <meta
            name="description"
            content="Ein persönlicher Einblick in meinen Werdegang, Qualifikationen und beruflichen Erfahrungen. Erfahren Sie, wie meine Leidenschaft für Psychotherapie mich geprägt hat."
        />
        <link rel="canonical" href="https://www.therapie-tolk.de/aboutme"/>
      </Helmet>
      <Box
          component="main"
          sx={{
            position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          mt: { xs: 4, sm: 8 },
          mb: { xs: 4, sm: 8 },
          px: { xs: 2, sm: 4 },
        }}
        minHeight={{ xs: 'auto', md: '80vh' }}
      >
        <Box
          component="article"
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'flex-start',
            textAlign: 'left',
            backgroundColor: '#efeeee',
            width: { xs: '90%', sm: '70%' },
            p: { xs: 2, sm: 4 },
          }}
        >
          <header>
            <>
              <Typography variant="h4" component="h2" gutterBottom>
                Über mich
              </Typography>
              <Item sx={{ backgroundColor: '#efeeee', boxShadow: 'none', p: 0 }}>
                <picture>
                  <source type="image/avif" srcSet="/optimized/uebermich-800.avif 800w, /optimized/uebermich-1200.avif 1200w, /optimized/uebermich-1600.avif 1600w" sizes="(min-width: 900px) 50vw, 90vw" />
                  <source type="image/webp" srcSet="/optimized/uebermich-800.webp 800w, /optimized/uebermich-1200.webp 1200w, /optimized/uebermich-1600.webp 1600w" sizes="(min-width: 900px) 50vw, 90vw" />
                  <Box
                      component="img"
                      src="/uebermich.jpg"
                      alt="Eine Frau mit langen blonden Haaren und Brille sitzt an einem Holztisch, stützt nachdenklich ihr Kinn mit der Hand und schaut direkt in die Kamera. Im Hintergrund sind eine beige Wand und Pflanzen erkennbar."
                      loading="lazy"
                      decoding="async"
                      sx={{
                        width: '100%',
                        aspectRatio: '16/10',
                        objectFit: 'cover',
                        borderRadius: '6px',
                        display: 'block',
                      }}
                  />
                </picture>
              </Item>
            </>
          </header>

          <section>
            <Typography component="p" sx={{ mt: 5 }}>
              Bereits in jungen Jahren verspürte ich den tiefen Wunsch, Psychologin zu werden. Menschen in schwierigen Lebenssituationen zu begleiten und ihnen dabei zu helfen, neue Perspektiven und Wege zu finden, erschien mir stets als eine sinnstiftende und nachhaltige Aufgabe.
            </Typography>
            <Typography component="p" sx={{ mt: 2 }}>
              Durch den Verlust meiner Sehkraft durfte ich selbst erfahren, wie sehr man an den Herausforderungen des Lebens wachsen kann und welche Kehrseite diese mit sich bringen und dass gerade durch Krisen oftmals die größten Erkenntnisse und Entwicklungsschritte stattfinden können. Diese persönliche Erfahrung hat meinen Berufswunsch nicht nur gefestigt, sondern ihn zu einer inneren Berufung werden lassen.
            </Typography>
            <Typography component="p" sx={{ mt: 2 }}>
              Heute, viele Jahre später, arbeite ich als Psychologin mit einer Expertise, die Veränderungsprozesse begleitet, Menschen in ihrem persönlichen Wachstum stärkt, Impulse setzt und ihnen hilft, neuen Handlungsspielraum zu gewinnen. Neben einer fachlich breit gefächerten Expertise mit wissenschaftlicher Evidenz lege ich besonderen Wert auf Authentizität, Wohlwollen, Empathie und echtes Verständnis, Eigenschaften, die für mich die Basis einer vertrauensvollen und heilsamen Zusammenarbeit bilden.
            </Typography>
          </section>

          <Divider sx={{ mt: 5, mb: 2 }} />

          <section>
            <Typography variant="h6" component="h2" sx={{ mt: 3, mb: 1 }}>
              Weiterbildungen & Zusatzausbildungen
            </Typography>
            <Typography component="p" sx={{ mt: 1 }}>
              Ich habe sowohl im Bachelor- als auch im Masterstudium Psychologie an der Elite Universität FU Berlin studiert.
            </Typography>
            <Typography component="p" sx={{ mt: 1 }}>
              Um meine fachliche Kompetenz als klinische Psychologin zu erweitern und meinen persönlichen Ansatz zu vertiefen, habe ich mich in verschiedenen therapeutischen Methoden weitergebildet:
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', pl: 0, m: 0, mt: 2 }}>
              <Box component="li">
                <Typography component="span" sx={{ fontFamily: 'medium, sans-serif' }}>
                  Systemische Therapie
                </Typography>
                <Typography component="span">&nbsp;
                  mit Fokus auf Einzelpersonen sowie auf die Dynamik in Familien- und Paarbeziehungen, auch im Mehrpersonensetting.
                </Typography>
              </Box>
              <Box component="li" sx={{ mt: 2 }}>
                <Typography component="span" sx={{ fontFamily: 'medium, sans-serif' }}>
                  Hypnose
                </Typography>
                <Typography component="span">&nbsp;
                  Einsatz von Trance, Suggestion und Interaktion, um therapeutische Prozesse zu unterstützen.
                </Typography>
              </Box>
              <Box component="li" sx={{ mt: 2 }}>
                <Typography component="span" sx={{ fontFamily: 'medium, sans-serif' }}>
                  Teilearbeit
                </Typography>
                <Typography component="span">&nbsp;
                  die Arbeit mit unterschiedlichen Persönlichkeitsanteilen und inneren Zuständen.
                </Typography>
              </Box>
            </Box>
          </section>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default Vita;