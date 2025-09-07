import { Helmet } from 'react-helmet';
import { Box, Typography, Link as MuiLink } from '@mui/material';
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

const Impressum = () => {
  return (
      <ThemeProvider theme={customTheme}>
        <Helmet>
          <title>Impressum – Systemische Therapeutin und Beraterin in Lübeck | Paulina Tolk</title>
          <meta
              name="description"
              content="Impressum – Informationen zur Privatpraxis für Psychotherapie und Coaching von M.Sc. Psych., HP Psych. Paulina Tolk in Lübeck. Alle rechtlichen Angaben im Überblick."
          />
          <link rel="canonical" href="https://www.therapie-tolk.de/impressum"/>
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
            <Typography variant="h4" component="h1" gutterBottom>
              Impressum
            </Typography>

            <Typography component="p" sx={{ mb: 3 }}>
              Angaben gemäß § 5 TMG
            </Typography>

            <Typography component="p">
              Privatpraxis für Psychotherapie und Coaching, zugelassen zur Psychotherapie nach dem Heilpraktikergesetz
            </Typography>

            <Box component="address" sx={{ fontStyle: 'normal', mt: 2 }}>
              <Typography component="p">M.Sc. Psych., HP Psych. Paulina Tolk</Typography>
              <Typography component="p">Systemische Therapeutin und Beraterin (SG)</Typography>
              <Typography component="p">Praxis für Psychotherapie</Typography>
              <Typography component="p">Beckergrube 2</Typography>
              <Typography component="p">23552 Lübeck</Typography>
            </Box>

            <Box sx={{ mt: 2 }}>
              <Typography component="p">
                Mobil:{' '}
                <MuiLink href="tel:+4915755504410" underline="none" sx={{ color: '#737373', '&:hover': { color: '#85ab7f' } }}>
                  0157 55504410
                </MuiLink>
              </Typography>
              <Typography component="p">
                E-Mail:{' '}
                <MuiLink href="mailto:therapie.tolk@gmail.com" underline="none" sx={{ color: '#737373', '&:hover': { color: '#85ab7f' } }}>
                  therapie.tolk@gmail.com
                </MuiLink>
              </Typography>
            </Box>

            <Box sx={{ mt: 5 }}>
              <Typography variant="h6" component="h2" gutterBottom>
                Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
              </Typography>
              <Box component="address" fontStyle={'normal'}>
                <Typography component="p">M.Sc. Psych., HP Psych. Paulina Tolk</Typography>
                <Typography component="p">Systemische Therapeutin und Beraterin (SG)</Typography>
                <Typography component="p">Praxis für Psychotherapie</Typography>
                <Typography component="p">Beckergrube 2</Typography>
                <Typography component="p">23552 Lübeck</Typography>
              </Box>
            </Box>

            <Box sx={{ mt: 5 }}>
              <Typography variant="h6" component="h2" gutterBottom>
                Aufsichtsbehörde
              </Typography>
              <Typography component="p">
                Gesundheitsamt Lübeck, Sophienstraße 2–8, 23539 Lübeck
              </Typography>
            </Box>

            <Box sx={{ mt: 5 }}>
              <Typography variant="h6" component="h2" gutterBottom>
                Gesetzliche Berufsbezeichnung
              </Typography>
              <Typography component="p">
                Heilpraktikerin eingeschränkt auf das Gebiet der Psychotherapie, Erlaubniserteilung von der Behörde für
                Gesundheit und Verbraucherschutz der Freien und Hansestadt Hamburg am 01.06.2024
              </Typography>
            </Box>

            <Box sx={{ mt: 5 }}>
              <Typography variant="h6" component="h2" gutterBottom>
                Berufsrechtliche Grundlage
              </Typography>
              <Typography component="p">
                Die Tätigkeit als Heilpraktikerin für Psychotherapie basiert auf dem Heilpraktikergesetz (HeilprG)
                und der Durchführungsverordnung zum Heilpraktikergesetz (DVO).
              </Typography>
            </Box>

            <Box sx={{ mt: 5 }}>
              <Typography variant="h6" component="h2" gutterBottom>
                Zuständiges Finanzamt
              </Typography>
              <Typography component="p">
                Finanzamt Lübeck, Possehlstraße 4, 23560 Lübeck
              </Typography>
            </Box>

            <Box sx={{ mt: 5 }}>
              <Typography variant="h6" component="h2" gutterBottom>
                Umsatzsteuer
              </Typography>
              <Typography component="p">
                Heilkundliche Tätigkeit ist von der Umsatzsteuer gemäß § 4 Nr. 14 UStG befreit.
              </Typography>
            </Box>

            <Box sx={{ mt: 5 }}>
              <Typography variant="h6" component="h2" gutterBottom>
                Berufshaftpflicht
              </Typography>
              <Typography component="p">
                Die Berufshaftpflichtversicherung besteht bei der Barmenia Allgemeine Versicherungs-AG Hauptverwaltung, Barmenia-Allee 1, 42119 Wuppertal. Geltungsbereich: Deutschland.
              </Typography>
            </Box>

            <Box sx={{ mt: 5 }}>
              <Typography variant="h6" component="h2" gutterBottom>
                Berufsverbände
              </Typography>
              <Typography component="p">
                Verband Freier Psychotherapeuten, Heilpraktiker für Psychotherapie und psychologischer Berater e.V.{' '}
                <MuiLink href="https://www.vfp.de/" target="_blank" underline="none">
                  www.vfp.de
                </MuiLink>
              </Typography>
            </Box>

            <Box sx={{ mt: 5 }}>
              <Typography variant="h6" component="h2" gutterBottom>
                Haftungsausschluss
              </Typography>
              <Typography component="p">
                Die Inhalte meiner Seite wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität
                der Inhalte kann ich jedoch keine Gewähr übernehmen. Als Diensteanbieter bin ich gemäß § 7 Abs. 1 TMG für eigene
                Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG bin ich als Diensteanbieter
                jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu
                forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung
                von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst
                ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden
                Rechtsverletzungen werde ich diese Inhalte umgehend entfernen.
              </Typography>
            </Box>

            <Box sx={{ mt: 5 }}>
              <Typography variant="h6" component="h2" gutterBottom>
                Haftung für Links
              </Typography>
              <Typography component="p">
                Mein Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte ich keinen Einfluss habe. Deshalb
                kann ich für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets
                der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der
                Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht
                erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer
                Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werde ich derartige Links umgehend entfernen.
              </Typography>
            </Box>

            <Box sx={{ mt: 5 }}>
              <Typography variant="h6" component="h2" gutterBottom>
                Online-Streitbeilegung
              </Typography>
              <Typography component="p">
                Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{' '}
                <MuiLink href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" underline="none">
                  https://ec.europa.eu/consumers/odr
                </MuiLink>
                . Ich bin nicht verpflichtet und nicht bereit, an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
              </Typography>
            </Box>

            <Box sx={{ mt: 5, mb: 10 }}>
              <Typography variant="h6" component="h2" gutterBottom>
                Geltungsbereich des Impressums
              </Typography>
              <Typography component="p">
                Dieses Impressum gilt auch für meine Online-Präsenzen, insbesondere auf Social-Media-Plattformen wie Instagram oder Facebook.
              </Typography>
            </Box>
          </Box>
        </Box>
      </ThemeProvider>
  );
};

export default Impressum;
