import { Helmet } from 'react-helmet-async';
import { useEffect, useRef, useState } from 'react';
import { Box, Button, Stack, Typography } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { Link as RouterLink } from 'react-router-dom';
import ResponsiveImage from '../common/ResponsiveImage';
import PageWrapper from '../layout/PageWrapper';
import Seo from '../seo/Seo';
import { TextLink } from '../blocks/Blocks';
import { COACHING_HUB, COACHING_PAGES, ONLINE_THERAPY, SITE_NAME, SITE_URL, THERAPY_PAGES } from '../../site';

const paragraphSx = { textAlign: 'start', mb: 2 } as const;

const SectionHeading = ({ children }: { children: string }) => (
  <Typography variant="body3" component="h2" sx={{ display: 'block', textAlign: 'start', mb: 2 }}>
    {children}
  </Typography>
);

const LinkList = ({ links }: { links: { name: string; path: string }[] }) => (
  <Box component="ul" sx={{ m: 0, pl: 2.75, '& li': { mb: 0.75 }, '& li::marker': { color: 'primary.main' } }}>
    {links.map((l) => (
      <Typography key={l.path} component="li" sx={{ textAlign: 'start' }}>
        <TextLink to={l.path}>{l.name}</TextLink>
      </Typography>
    ))}
  </Box>
);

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
    <PageWrapper maxWidth="xl">
      <Seo
        title="Systemische Therapie & Coaching in Lübeck | Paulina Tolk"
        description="Systemische Therapie, Paartherapie sowie Persönlichkeitsentwicklung & Coaching: in der Lübecker Altstadt und deutschlandweit online per Video."
        path="/"
        image="/titelbild.jpg"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: SITE_NAME,
            url: `${SITE_URL}/`,
            inLanguage: 'de-DE',
          },
        ]}
      />
      <Helmet>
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

      {/* Hero: auf dem Desktop als Banner mit Bild, mobil als reine Überschrift.
          Die h1 steht nur einmal im Dokument und ist in beiden Ansichten sichtbar. */}
      <Box sx={{ position: 'relative', mx: { xs: 1, md: 4 } }}>
        <Box sx={{ display: { xs: 'none', md: 'block' } }}>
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
        </Box>
        <Box
          sx={{
            position: { xs: 'static', md: 'absolute' },
            inset: 0,
            zIndex: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: { xs: 'flex-start', md: 'center' },
            px: { xs: 0, md: 3 },
            pt: { xs: 1, md: 0 },
          }}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: { xs: 'flex-start', md: 'center' } }}>
            <Typography
              component="h1"
              sx={{
                // Feste Werte statt einer Typografie-Variante: Die Varianten bringen eine eigene
                // Farbe mit und würden das Weiß auf dem Bild wieder überschreiben.
                fontFamily: 'medium, sans-serif',
                fontSize: { xs: '1.4rem', md: '1.95rem', lg: '2.75rem' },
                lineHeight: 1.3,
                letterSpacing: 0.6,
                color: { xs: 'primary.main', md: '#fff' },
                textAlign: { xs: 'start', md: 'center' },
                textShadow: { md: '0 4px 24px rgba(0,0,0,0.6)' },
                maxWidth: { xs: '100%', md: '80%' },
                opacity: titleVisible ? 1 : 0,
                transform: titleVisible ? 'translateY(0)' : 'translateY(6px)',
                transition: 'opacity 700ms ease, transform 700ms ease',
                willChange: 'opacity, transform',
              }}
            >
              Systemische Therapie & Coaching in Lübeck
            </Typography>
            <Typography
              component="p"
              sx={{
                mt: 1.5,
                fontFamily: { xs: 'light, sans-serif', md: 'regular, sans-serif' },
                fontSize: { xs: '0.95rem', md: '1rem' },
                color: { xs: 'text.secondary', md: '#fff' },
                textAlign: { xs: 'start', md: 'center' },
                textShadow: { md: '0 3px 18px rgba(0,0,0,0.55)' },
                maxWidth: { xs: '100%', md: '70%' },
                opacity: titleVisible ? 1 : 0,
                transform: titleVisible ? 'translateY(0)' : 'translateY(4px)',
                transition: 'opacity 900ms ease 120ms, transform 900ms ease 120ms',
                willChange: 'opacity, transform',
              }}
            >
              Für Einzelpersonen, Paare und Familien. In der Lübecker Altstadt und deutschlandweit online.
            </Typography>
          </Box>
        </Box>
      </Box>

      <Grid container spacing={{ xs: 2, md: 4, xl: 6 }} sx={{ mt: { xs: 2, md: 10 }, mb: 4, alignItems: 'stretch', mx: { xs: 0, md: 4 } }}>
        <Grid size={{ xs: 12, md: 5, xl: 6 }} sx={{ height: { xs: 'auto', md: textHeight ?? 'auto' } }}>
          <Box sx={{ height: '100%', display: 'flex' }}>
            <ResponsiveImage
              name="titelbild"
              dir="/optimized"
              alt="Paulina Tolk, systemische Therapeutin in Lübeck, sitzt in einem hellen Raum. Sie trägt einen schwarzen Blazer und ein blau-weiß gestreiftes Hemd."
              sizes="(max-width: 600px) 100vw, (max-width: 1200px) 44vw, 28vw"
              fallbackSrc="/titelbild.jpg"
              priority
              aspectRatio="5 / 7"
              intrinsicWidth={800}
              intrinsicHeight={1120}
              containerSx={{ height: '100%', width: '100%' }}
              imgSx={{ height: '100%' }}
            />
          </Box>
        </Grid>

        <Grid size={{ xs: 12, md: 7, xl: 6 }}>
          <Box ref={textRef} sx={{ p: 1 }}>
            <Box component="section" sx={{ mb: 5 }}>
              <SectionHeading>Herzlich willkommen</SectionHeading>
              <Typography variant="body4" component="p" sx={paragraphSx}>
                Ich bin Paulina Tolk, Psychologin (M.Sc.) und systemische Therapeutin. In meiner Praxis in der Lübecker
                Altstadt und online begleite ich Einzelpersonen, Paare und Familien.
              </Typography>
              <Typography sx={paragraphSx}>
                Manche kommen, weil etwas nicht mehr geht. Die Angst wird lauter, ein Streit wiederholt sich seit
                Monaten, oder die Erschöpfung lässt sich nicht mehr wegschlafen. Andere kommen ohne Krise: Sie wollen
                eine Entscheidung treffen, sich beruflich neu aufstellen oder sich selbst besser verstehen.
              </Typography>
              <Typography sx={paragraphSx}>
                Für beides ist hier Platz. <TextLink to="/leistungen">Therapie</TextLink>, wenn Sie etwas belastet, und{' '}
                <TextLink to={COACHING_HUB.path}>{COACHING_HUB.name}</TextLink>, wenn Sie etwas voranbringen möchten.
              </Typography>
              <Typography sx={paragraphSx}>
                Mich interessiert dabei nie nur das Problem. Mich interessieren Ihre Geschichte, Ihre Beziehungen und
                das, was Sie längst können und im Stress aus dem Blick verloren haben.
              </Typography>
            </Box>

            <Box component="section">
              <SectionHeading>Was ist systemische Therapie?</SectionHeading>
              <Typography sx={paragraphSx}>
                Niemand lebt für sich allein. Wie es uns geht, hängt eng damit zusammen, wie wir mit Partnerin oder
                Partner, mit der Familie und mit Kolleginnen und Kollegen verbunden sind. Die systemische Therapie
                nimmt diese Verbindungen ernst.
              </Typography>
              <Typography sx={paragraphSx}>
                Sie fragt deshalb weniger „Was stimmt mit Ihnen nicht?“ und mehr „Was passiert zwischen Ihnen und den
                anderen, und was davon lässt sich verändern?“ Manchmal genügt schon eine kleine Verschiebung: ein Satz,
                den Sie anders sagen, oder eine Rolle, die Sie nicht länger übernehmen.
              </Typography>
              <Typography sx={paragraphSx}>
                Systemische Therapie ist ein wissenschaftlich anerkanntes Verfahren. Ich arbeite als Heilpraktikerin
                für Psychotherapie in eigener Privatpraxis, die Sitzungen zahlen Sie selbst. Die Preise stehen offen in
                der <TextLink to="/preise">Kostenübersicht</TextLink>.
              </Typography>
            </Box>
          </Box>
        </Grid>
      </Grid>

      <Box component="section" sx={{ mx: { xs: 0, md: 4 }, mt: { xs: 4, md: 8 }, p: 1 }}>
        <SectionHeading>Wobei ich Sie begleite</SectionHeading>
        <Grid container spacing={{ xs: 3, md: 6 }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="body4" component="h3" sx={{ ...paragraphSx, mb: 1 }}>
              Therapie und Beratung
            </Typography>
            <Typography sx={paragraphSx}>
              Wenn Sie etwas belastet und Sie allein nicht mehr weiterkommen, ob als Einzelperson, als Paar oder als
              Familie.
            </Typography>
            <LinkList links={[...THERAPY_PAGES, { name: 'Alle Leistungen im Überblick', path: '/leistungen' }]} />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="body4" component="h3" sx={{ ...paragraphSx, mb: 1 }}>
              {COACHING_HUB.name}
            </Typography>
            <Typography sx={paragraphSx}>
              Wenn Sie gesund sind und trotzdem etwas ändern wollen: im Beruf, im Umgang mit Stress oder in der Art,
              wie Sie mit sich selbst umgehen.
            </Typography>
            <LinkList links={[...COACHING_PAGES, { name: 'Alle Coaching-Angebote im Überblick', path: COACHING_HUB.path }]} />
          </Grid>
        </Grid>
      </Box>

      <Box component="section" sx={{ mx: { xs: 0, md: 4 }, mt: { xs: 5, md: 8 }, p: 1 }}>
        <SectionHeading>Online, von überall in Deutschland</SectionHeading>
        <Typography sx={paragraphSx}>
          Sie müssen nicht in Lübeck wohnen, um mit mir zu arbeiten. Gespräche sind auch per Video möglich, ob Sie in
          Hamburg, Köln oder in einem Dorf ohne Praxis in der Nähe leben. Für Belastungen und Krisen gibt es die{' '}
          <TextLink to={ONLINE_THERAPY.path}>Online-Therapie</TextLink>, für berufliche und persönliche Ziele das{' '}
          <TextLink to="/online-coaching">Online-Coaching</TextLink>.
        </Typography>
      </Box>

      <Box component="section" sx={{ mx: { xs: 0, md: 4 }, mt: { xs: 5, md: 8 }, p: 1 }}>
        <SectionHeading>Der erste Schritt</SectionHeading>
        <Typography sx={paragraphSx}>
          Schreiben Sie mir ein paar Zeilen oder rufen Sie an. Im Erstgespräch klären wir, worum es geht und ob wir
          zueinander passen. Wenn es eilt, sagen Sie es bitte dazu: Für dringende Anliegen halte ich kurzfristige
          Termine frei.
        </Typography>
        <Typography sx={paragraphSx}>
          Wer ich bin und wie ich arbeite, lesen Sie unter <TextLink to="/uebermich">Über mich</TextLink>.
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 3 }}>
          <Button component={RouterLink} to="/kontakt" variant="contained" color="primary">
            Termin vereinbaren
          </Button>
          <Button component={RouterLink} to="/preise" variant="outlined" color="primary">
            Kostenübersicht ansehen
          </Button>
        </Stack>
      </Box>
    </PageWrapper>
  );
};

export default Content;
