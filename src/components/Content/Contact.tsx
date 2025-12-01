// no React import needed with react-jsx
import { Helmet } from 'react-helmet';
import { Box, Typography, Link as MuiLink } from '@mui/material';
import { styled } from '@mui/material/styles';
import Grid2 from '@mui/material/Grid2';
import Paper from '@mui/material/Paper';
import PageWrapper from '../layout/PageWrapper';
import ResponsiveImage from '../common/ResponsiveImage';
import AddressBlock from '../common/AddressBlock';
import ContactForm from '../forms/ContactForm';

// Theme is provided globally via ThemeProvider in index.tsx
const CleanGrid = styled(Grid2, {
  shouldForwardProp: (prop) => prop !== 'item',
})({});

// legacy styled form removed; ContactForm handles layout


const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
  border: 'none',
}));

function MainContactFullWidth() {
  return (
    <>
      <Helmet>
        <title>Kontakt – Systemische Therapeutin und Beraterin in Lübeck | Paulina Tolk | Systemische
          Therapeutin</title>
        <meta
            name="description"
            content="Kontaktieren Sie die Psychotherapie-Praxis Lübeck von M.Sc. Psych. Paulina Tolk, systemische Therapeutin (SG). Vereinbaren Sie unkompliziert Ihren Termin für Beratung und Therapie."
        />
        <meta
            name="keywords"
            content="Psychotherapie Lübeck, systemische Therapeutin Lübeck, Paulina Tolk, Kontakt Psychotherapie, Therapie Lübeck, Beratung Lübeck, Systemische Therapeutin und Beraterin in Lübeck, Systemische Therapeutin"
        />
        <link rel="canonical" href="https://www.therapie-tolk.de/contact"/>
        <script type="application/ld+json">
          {`
      {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "Systemische Therapeutin und Beraterin in Lübeck – Paulina Tolk",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Beckergrube 2",
          "addressLocality": "Lübeck",
          "postalCode": "23552",
          "addressCountry": "DE"
        },
        "telephone": "0157 55504410",
        "email": "therapie.tolk@gmail.com",
        "openingHours": [
          "Mo 11:00-12:00",
          "Do 11:00-12:00"
        ]
      }
    `}
        </script>
      </Helmet>
      <PageWrapper maxWidth="md">
        <Box component="article" sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          textAlign: 'left',
          backgroundColor: (t) => t.palette.background.default,
          width: '90%',
          p: { xs: 2, sm: 4 },
        }}>
          <CleanGrid
            container
            spacing={4}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignContent: 'center',
              width: '100%'
            }}
          >
            <CleanGrid>
              <Box sx={{ mb: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom>
                  Kontakt
                </Typography>
                <Typography component="p">
                  Jetzt ist der richtige Moment für positive Veränderungen! Nehmen Sie unverbindlich Kontakt mit mir auf ich freue mich, von Ihnen zu hören.
                </Typography>
                <Typography component="p">
                  Für dringende Anliegen halte ich kurzfristige Termine bereit, da mir schnelle Unterstützung besonders wichtig ist. Bitte weisen Sie bei Ihrer Anfrage auf die Dringlichkeit hin, damit ich entsprechend reagieren kann.
                </Typography>
                <Box component="div" sx={{ my: 2 }}>
                  <Item sx={{ backgroundColor: (t) => t.palette.background.default, boxShadow: 'none', p: 0, mb: 2 }}>
                    <ResponsiveImage
                      name="titelzwei"
                      dir="/optimized"
                      alt="Eine Frau mit langen blonden Haaren und Brille sitzt in einem Sessel, schreibt in ein Notizbuch und wirkt aufmerksam und freundlich. Im Hintergrund ist eine beige Wand mit einer grünen Pflanze zu sehen."
                      sizes="(min-width: 900px) 600px, 90vw"
                      aspectRatio="14/10"
                      objectFit="contain"
                      fallbackSrc="/titelzwei.jpg"
                    />
                  </Item>
                  <Typography component="p">
                    Telefonisch erreichen Sie mich während meiner Sprechzeiten:
                  </Typography>
                  <Box component="ul" p={3} sx={{ listStyleType: 'none', pl: 0, m: 0 }}>
                    <Box component="li">
                      <Typography variant="subtitle1" component="span" fontFamily={'medium'}>
                        Montag von 11:00–12:00 Uhr
                      </Typography>
                    </Box>
                    <Box component="li">
                      <Typography variant="subtitle1" component="span" fontFamily={'medium'}>
                        Donnerstag von 11:00–12:00 Uhr
                      </Typography>
                    </Box>
                  </Box>
                  <Typography component="p">
                    Außerhalb dieser Zeiten können Sie mir jederzeit eine Nachricht auf der Mailbox oder per E-Mail zukommen lassen.
                  </Typography>
                </Box>
                <Typography component="p">
                  Ich freue mich darauf, Sie kennenzulernen!
                </Typography>
              </Box>

              <Box sx={{ mb: 4 }}>
                <ContactForm />
              </Box>

              <Box>
                <Box component="section" aria-labelledby="standort-heading">
                  <Typography variant="h6" component="h3" gutterBottom id="standort-heading">
                    Standort
                  </Typography>
                  <Typography component="p">
                    Meine Praxis finden Sie an der Ecke Beckergrube / Breite Straße – direkt in der Nähe der Lübecker Fußgängerzone und des Stadttheaters. Sie erreichen mich im dritten Stock mit Ausblick auf die Marienkirche. Die Räumlichkeiten sind barrierearm: Sie überwinden lediglich fünf Stufen im Eingangsbereich, dann steht Ihnen ein Aufzug (rechts hinter der Glastür) zur Verfügung.
                  </Typography>
                </Box>
              </Box>
            </CleanGrid>

            <CleanGrid>
              <AddressBlock />
            </CleanGrid>
          </CleanGrid>
          <MuiLink
          href="https://www.google.de/maps/place/Beckergrube+2,+23552+L%C3%BCbeck/@53.8697364,10.684798,17z/data=!3m1!4b1!4m6!3m5!1s0x47b209581b127343:0xb81bac90197179cb!8m2!3d53.8697364!4d10.6873729!16s%2Fg%2F11bw3xn3lb?entry=ttu&g_ep=EgoyMDI1MDMyNS4xIKXMDSoASAFQAw%3D%3D"
          underline="none"
          target={'_blank'}
        >
          <ResponsiveImage
            name="place"
            dir="/optimized"
            alt="Praxisstandort Karte – Beckergrube 2, Lübeck"
            sizes="90vw"
            fallbackSrc="/place.png"
            aspectRatio="4/3"
            imgProps={{ style: { width: '100%', maxWidth: '90vw', height: 'auto', borderRadius: 4, border: '1px solid #85ab7f', marginTop: 20 } }}
          />
        </MuiLink>
        </Box>
      </PageWrapper>
    </>
  );
}

export default MainContactFullWidth;