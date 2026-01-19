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
          Therapeutin in Schleswig-Holstein</title>
        <meta
          name="description"
          content="Kontakt zur Psychotherapie in Lübeck: Systemische Therapie und Beratung für Einzelpersonen, Paare und Familien. Termine kurzfristig verfügbar. Region: Lübeck und Schleswig-Holstein."
        />
        <meta
          name="keywords"
          content="Psychotherapie Lübeck, Psychotherapie Schleswig-Holstein, Systemische Therapie Lübeck, Therapie Lübeck, Psychotherapeutin Lübeck, Paartherapie Lübeck, Beratung Lübeck, Paulina Tolk"
        />
        <meta name="robots" content="index,follow" />
        <meta property="og:title" content="Kontakt – Psychotherapie in Lübeck | Systemische Therapie Schleswig-Holstein" />
        <meta property="og:description" content="Systemische Therapie und Beratung in Lübeck. Kontakt für Termine und Fragen – auch kurzfristig. Region: Lübeck & Schleswig-Holstein." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.therapie-tolk.de/contact" />
        <meta property="og:image" content="https://www.therapie-tolk.de/titelzwei.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Kontakt – Psychotherapie in Lübeck" />
        <meta name="twitter:description" content="Systemische Therapie & Beratung in Lübeck und Schleswig-Holstein. Vereinbaren Sie unkompliziert einen Termin." />
        <meta name="twitter:image" content="https://www.therapie-tolk.de/titelzwei.jpg" />
        <link rel="canonical" href="https://www.therapie-tolk.de/contact" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["LocalBusiness", "ProfessionalService"],
            name: "Psychotherapie & Systemische Therapie – Paulina Tolk",
            url: "https://www.therapie-tolk.de/contact",
            image: "https://www.therapie-tolk.de/titelzwei.jpg",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Beckergrube 2",
              addressLocality: "Lübeck",
              postalCode: "23552",
              addressCountry: "DE"
            },
            telephone: "+49 157 55504410",
            email: "therapie.tolk@gmail.com",
            areaServed: ["Lübeck", "Schleswig-Holstein"],
            openingHoursSpecification: [
              { "@type": "OpeningHoursSpecification", dayOfWeek: "Monday", opens: "11:00", closes: "12:00" },
              { "@type": "OpeningHoursSpecification", dayOfWeek: "Thursday", opens: "11:00", closes: "12:00" }
            ],
            hasMap: "https://www.google.de/maps/place/Beckergrube+2,+23552+L%C3%BCbeck/",
            makesOffer: [
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Psychotherapie Lübeck", areaServed: "Lübeck" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Systemische Therapie Lübeck", areaServed: "Lübeck" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Paartherapie Lübeck", areaServed: "Lübeck" } }
            ],
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "customer service",
              telephone: "+49 157 55504410",
              areaServed: "Schleswig-Holstein"
            }
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Startseite", item: "https://www.therapie-tolk.de/" },
              { "@type": "ListItem", position: 2, name: "Kontakt", item: "https://www.therapie-tolk.de/contact" }
            ]
          })}
        </script>
      </Helmet>
      <PageWrapper maxWidth="xl">
        <Box component="article" sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          textAlign: 'left',
          backgroundColor: (t) => t.palette.background.default,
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
                <Typography variant="h5" component="h1" gutterBottom>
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
                      sizes="(min-width: 1400px) 900px, (min-width: 1100px) 800px, (min-width: 900px) 700px, 90vw"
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
            rel="noopener noreferrer"
          >
            <ResponsiveImage
              name="place"
              dir="/optimized"
              alt="Praxisstandort Karte – Beckergrube 2, Lübeck"
              sizes="90vw"
              fallbackSrc="/place.png"
              imgProps={{ style: { width: '100%', maxWidth: '90vw', height: 'auto', borderRadius: 4, border: '1px solid #85ab7f', marginTop: 20 } }}
            />
          </MuiLink>
        </Box>
      </PageWrapper>
    </>
  );
}

export default MainContactFullWidth;