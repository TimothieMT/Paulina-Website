import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import {
  Box,
  Typography,
  Button,
  TextField,
  Stack,
  Link as MuiLink,
  Alert,
  Collapse,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import Grid2 from '@mui/material/Grid2';
import { createTheme, ThemeProvider } from '@mui/material/styles';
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

const CleanGrid = styled(Grid2, {
  shouldForwardProp: (prop) => prop !== 'item',
})({});

const FormBox = styled('form')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2),
}));

interface ContactApiResponse {
  success?: boolean;
  message?: string;
}

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
  border: 'none',
}));

function MainContactFullWidth() {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;

    const formData = new FormData(form);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    };

    try {
      const response = await fetch('https://www.therapie-tolk.de/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      let result: ContactApiResponse = {};
      try {
        result = await response.json() as ContactApiResponse;
      } catch (jsonError) {
        console.error(jsonError);
        setError('Antwort vom Server konnte nicht gelesen werden.');
        setSuccess(false);
        return;
      }

      form.reset();

      if (response.ok && result.success) {
        setSuccess(true);
        setError(null);
        setTimeout(() => setSuccess(false), 8000);
      } else if (!response.ok) {
        setError(
            result.message ||
            `Fehler beim Senden der E-Mail (Status: ${response.status}).`
        );
        setSuccess(false);
      } else {
        setError('Fehler beim Senden der E-Mail.');
        setSuccess(false);
      }
    } catch (err) {
      console.error(err);
      setError('Netzwerkfehler oder Server nicht erreichbar.');
      setSuccess(false);
    }
  };

  const textFieldSx = {
    "&:hover label": {
      color: "#85ab7f",
    },
    "& label.Mui-focused": {
      color: "#85ab7f",
    },
    "& .MuiOutlinedInput-root": {
      "&:hover .MuiOutlinedInput-notchedOutline": {
        borderColor: "#85ab7f",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#85ab7f",
      },
    },
  };

  return (
    <ThemeProvider theme={customTheme}>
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
          <CleanGrid
            container
            spacing={4}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignContent: 'center',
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
                  <Item sx={{ backgroundColor: '#efeeee', boxShadow: 'none', p: 0, mb: 2 }}>
                    <Box
                        component="img"
                        src="/titelzwei.jpg"
                        alt="Eine Frau mit langen blonden Haaren und Brille sitzt in einem Sessel, schreibt in ein Notizbuch und wirkt aufmerksam und freundlich. Im Hintergrund ist eine beige Wand mit einer grünen Pflanze zu sehen."
                        sx={{
                          width: '100%',
                          aspectRatio: '14/10',
                          objectFit: 'contain',
                          borderRadius: '6px',
                          display: 'block',
                        }}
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
                <Collapse in={success}>
                  <Alert severity="success" sx={{ mb: 2 }}>
                    Vielen Dank für Ihre Nachricht! Ich melde mich zeitnah bei Ihnen.
                  </Alert>
                </Collapse>
                <Collapse in={!!error}>
                  <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                  </Alert>
                </Collapse>
                <FormBox id="contactform" onSubmit={handleSubmit} noValidate>
                  <TextField
                    label="Ihr Name"
                    name="name"
                    required
                    fullWidth
                    sx={textFieldSx}
                  />
                  <TextField
                    label="Ihre E-Mail-Adresse"
                    name="email"
                    type="email"
                    required
                    fullWidth
                    sx={textFieldSx}
                  />
                  <TextField
                    label="Ihre Nachricht"
                    name="message"
                    required
                    multiline
                    rows={5}
                    fullWidth
                    sx={textFieldSx}
                  />

                  <Stack direction="row" spacing={2} justifyContent="flex-end">
                    <Button
                      type="submit"
                      color="primary"
                      sx={{
                        backgroundColor: 'transparent',
                        color: '#383838',
                        '&:hover': { backgroundColor: '#85ab7f', color: '#fff' },
                      }}
                    >
                      Absenden
                    </Button>
                  </Stack>
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="caption">
                      *Pflichtfelder. Bitte beachten Sie unsere Hinweise zum{' '}
                      <MuiLink href="/policy" target="_blank" underline="none">
                        Datenschutz
                      </MuiLink>.
                    </Typography>
                  </Box>
                </FormBox>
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
              <Box
                component="address"
                sx={{ borderRadius: 1, height: '100%', fontStyle: 'normal' }}
              >
                <Typography component="p">M.Sc. Psych., HP Psych. Paulina Tolk</Typography>
                <Typography component="p">Systemische Therapeutin und Beraterin (SG)</Typography>
                <Typography component="p">Praxis für Psychotherapie</Typography>
                <Typography component="p">Beckergrube 2</Typography>
                <Typography component="p">23552 Lübeck</Typography>
                <Box component="div">
                  <Typography component="p">
                    Mobil:{' '}
                    <MuiLink
                      href="tel:+49157 55504410"
                      underline="none"
                      sx={{
                        backgroundColor: 'transparent',
                        color: '#737373',
                        '&:hover': { color: '#85ab7f' },
                      }}
                    >
                      0157 55504410
                    </MuiLink>
                  </Typography>
                  <Typography component="p">
                    E-Mail:{' '}
                    <MuiLink
                      href="mailto:therapie.tolk@gmail.com"
                      underline="none"
                      sx={{
                        backgroundColor: 'transparent',
                        color: '#737373',
                        '&:hover': { color: '#85ab7f' },
                      }}
                    >
                      therapie.tolk@gmail.com
                    </MuiLink>
                  </Typography>
                </Box>
              </Box>
            </CleanGrid>
          </CleanGrid>
        </Box>
        <MuiLink
          href="https://www.google.de/maps/place/Beckergrube+2,+23552+L%C3%BCbeck/@53.8697364,10.684798,17z/data=!3m1!4b1!4m6!3m5!1s0x47b209581b127343:0xb81bac90197179cb!8m2!3d53.8697364!4d10.6873729!16s%2Fg%2F11bw3xn3lb?entry=ttu&g_ep=EgoyMDI1MDMyNS4xIKXMDSoASAFQAw%3D%3D"
          underline="none"
          target={'_blank'}
        >
          <picture>
            <source type="image/avif" srcSet="/optimized/place-800.avif 800w, /optimized/place-1200.avif 1200w, /optimized/place-1600.avif 1600w" sizes="80vw" />
            <source type="image/webp" srcSet="/optimized/place-800.webp 800w, /optimized/place-1200.webp 1200w, /optimized/place-1600.webp 1600w" sizes="80vw" />
            <Box
              component="img"
              src="/place.png"
              alt="Praxisstandort Karte – Beckergrube 2, Lübeck"
              loading="lazy"
              decoding="async"
              sx={{
                width: '80vw',
                height: '600px',
                objectFit: 'cover',
                borderRadius: 4,
                border: '1px solid #85ab7f',
                display: 'block',
              }}
            />
          </picture>
        </MuiLink>
      </Box>
    </ThemeProvider>
  );
}

export default MainContactFullWidth;