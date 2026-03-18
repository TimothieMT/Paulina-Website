import { Helmet } from 'react-helmet-async';
import { useEffect, useRef, useState } from 'react';
import { Box, Divider, Typography } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import ResponsiveImage from '../common/ResponsiveImage';
import PageWrapper from '../layout/PageWrapper';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
  border: 'none',
}));

const Content = () => {
  const textRef = useRef<HTMLDivElement | null>(null);
  const [textHeight, setTextHeight] = useState<number | undefined>(undefined);
  const [titleVisible, setTitleVisible] = useState(false);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const h = entries[0]?.contentRect?.height;
      if (h) setTextHeight(h);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    // Trigger a subtle fade-in for the hero title on mount
    const t = requestAnimationFrame(() => setTitleVisible(true));
    return () => cancelAnimationFrame(t);
  }, []);

  return (
    <>
      <PageWrapper maxWidth="xl">
        <Helmet>
          <title>Systemische Therapie – Systemische Therapeutin und Beraterin in Lübeck | Paulina Tolk</title>
          <meta
            name="description"
            content="Psychotherapie in Lübeck: Systemische Therapie und Beratung für Einzelpersonen, Paare und Familien. Vor Ort in Lübeck und online. Kurzfristige Termine möglich."
          />
          <meta name="robots" content="index,follow" />
          <meta name="keywords" content="Psychotherapie Lübeck, Systemische Therapie Lübeck, Therapie Lübeck, Psychotherapeutin Lübeck, Psychotherapie Schleswig-Holstein, Sexualtherapie Lübeck, Sexual therapie Lübeck, Familientherapie Lübeck, Familienberatung Lübeck, Familien beratung Lübeck, Paartherapie Lübeck, Paarberatung Lübeck, Paar beratung Lübeck" />
          <meta property="og:title" content="Psychotherapie Lübeck – Systemische Therapie" />
          <meta property="og:description" content="Systemische Therapie & Beratung in Lübeck und online. Termine und Leistungen im Überblick." />
          <meta property="og:type" content="website" />
          <meta property="og:url" content="https://www.therapie-tolk.de/" />
          <meta property="og:image" content="https://www.therapie-tolk.de/titelbild.jpg" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="Psychotherapie Lübeck – Systemische Therapie" />
          <meta name="twitter:description" content="Beratung für Einzelpersonen, Paare und Familien – vor Ort & online." />
          <meta name="twitter:image" content="https://www.therapie-tolk.de/titelbild.jpg" />
          <link rel="canonical" href="https://www.therapie-tolk.de/" />
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["LocalBusiness", "ProfessionalService"],
              name: "Systemische Therapie Paulina Tolk",
              url: "https://www.therapie-tolk.de/",
              image: "https://www.therapie-tolk.de/titelbild.jpg",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Beckergrube 2",
                addressLocality: "Lübeck",
                postalCode: "23552",
                addressCountry: "DE"
              },
              telephone: "+49 157 55504410",
              email: "therapie.tolk@gmail.com",
              areaServed: ["Lübeck", "Schleswig-Holstein", "Online"],
              priceRange: "€€",
              description: "Systemische Therapie und Beratung für Einzelpersonen, Paare und Familien in Lübeck und online.",
              openingHoursSpecification: [
                { "@type": "OpeningHoursSpecification", dayOfWeek: "Monday", opens: "11:00", closes: "12:00" },
                { "@type": "OpeningHoursSpecification", dayOfWeek: "Thursday", opens: "11:00", closes: "12:00" }
              ],
              hasMap: "https://www.google.de/maps/place/Beckergrube+2,+23552+L%C3%BCbeck/"
            })}
          </script>
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Startseite", item: "https://www.therapie-tolk.de/" }
              ]
            })}
          </script>
          {/* Preload the LCP hero image (optimized AVIF) */}
          <link
            rel="preload"
            as="image"
            href="/optimized/titelbild-800.avif"
            imageSrcSet="/optimized/titelbild-400.avif 400w, /optimized/titelbild-800.avif 800w, /optimized/titelbild-1200.avif 1200w, /optimized/titelbild-1600.avif 1600w"
            imageSizes="(max-width: 600px) 92vw, (max-width: 1200px) 44vw, 28vw"
            fetchPriority="high"
          />
        </Helmet>

        {/* Desktop Hero – landscape banner */}
        <Item sx={{ backgroundColor: (t) => t.palette.background.default, boxShadow: 'none', padding: 0, marginLeft: { xs: 1, md: 4 }, marginRight: { xs: 1, md: 4 }, display: { xs: 'none', md: 'block' } }}>
          <Box sx={{ position: 'relative' }}>
            <ResponsiveImage
              name="forestBeach"
              dir="/optimized"
              alt="Ein schmaler, geschwungener Sandweg führt durch einen lichten Wald mit hohen, schlanken Bäumen entlang einer sanften, grasbewachsenen Böschung direkt am Meer."
              sizes="100vw"
              fallbackSrc="/forestBeach.jpg"
              priority
              aspectRatio="16 / 9"
              intrinsicWidth={1600}
              intrinsicHeight={600}
              imgSx={{ filter: 'brightness(0.85)' }}
            />
            <Box sx={{ position: 'absolute', inset: 0, zIndex: 1, background: 'linear-gradient(180deg, rgba(0,0,0,0.10) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0.55) 100%)' }} />
            <Box sx={{ position: 'absolute', inset: 0, zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', px: { xs: 2, md: 3 } }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Typography
                  component="h1"
                  sx={{
                    color: '#fff !important',
                    typography: { xs: 'h6', md: 'h4', lg: 'h3' },
                    fontWeight: 600,
                    textAlign: 'center',
                    textShadow: '0 4px 24px rgba(0,0,0,0.6)',
                    maxWidth: { xs: '92%', md: '80%' },
                    opacity: titleVisible ? 1 : 0,
                    transform: titleVisible ? 'translateY(0)' : 'translateY(6px)',
                    transition: 'opacity 700ms ease, transform 700ms ease',
                    willChange: 'opacity, transform',
                  }}
                >
                  Systemische Therapie in Lübeck
                </Typography>
                <Typography
                  component="h2"
                  sx={{
                    mt: 1.5,
                    color: '#fff !important',
                    typography: { xs: 'body2', md: 'body1' },
                    textAlign: 'center',
                    textShadow: '0 3px 18px rgba(0,0,0,0.55)',
                    maxWidth: { xs: '92%', md: '70%' },
                    opacity: titleVisible ? 1 : 0,
                    transform: titleVisible ? 'translateY(0)' : 'translateY(4px)',
                    transition: 'opacity 900ms ease 120ms, transform 900ms ease 120ms',
                    willChange: 'opacity, transform',
                  }}
                >
                  Im Dialog neue Perspektiven entdecken – für mehr Klarheit und Handlungsspielraum.
                </Typography>
              </Box>
            </Box>
          </Box>
        </Item>

        <Grid container spacing={{ xs: 2, md: 4, xl: 6 }} sx={{ mt: { xs: 2, md: 10 }, mb: 4, alignItems: 'stretch', marginLeft: { xs: 0, md: 4 }, marginRight: { xs: 0, md: 4 } }}>
          <Grid size={{ xs: 12, md: 5, xl: 6 }} sx={{ height: { xs: 'auto', md: textHeight ?? 'auto' } }}>
            <Item sx={{ backgroundColor: (t) => t.palette.background.default, boxShadow: 'none', padding: 0, height: '100%', display: 'flex' }}>
              <ResponsiveImage
                name="titelbild"
                dir="/optimized"
                alt="Person mit langen blonden Haaren sitzt in einem hellen Büro; schwarzer Blazer, blau‑weiß gestreiftes Hemd."
                sizes="(max-width: 600px) 100vw, (max-width: 1200px) 44vw, 28vw"
                fallbackSrc="/titelbild.jpg"
                priority
                aspectRatio="5 / 7"
                intrinsicWidth={800}
                intrinsicHeight={1120}
                containerSx={{ height: '100%' }}
                imgSx={{ height: '100%' }}
              />
            </Item>
          </Grid>

          <Grid size={{ xs: 12, md: 7, xl: 6 }}>
            <Box ref={textRef}>
              <Grid container rowSpacing={4}>
                {/* Abschnitt: Einleitung */}
                <Grid size={{ xs: 12 }}>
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

                <Grid size={{ xs: 12 }}>
                  <Item sx={{ backgroundColor: (t) => t.palette.background.default, boxShadow: 'none' }}>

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
                  </Item>
                </Grid>
              </Grid>
            </Box>
          </Grid>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Item sx={{ backgroundColor: (t) => t.palette.background.default, boxShadow: 'none' }}>

            <Typography variant="body1" textAlign={'start'} mb={2} mt={6} gutterBottom>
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
      </PageWrapper >
    </>
  );
};

export default Content;    