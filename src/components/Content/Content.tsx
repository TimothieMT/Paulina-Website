import { Helmet } from 'react-helmet-async';
import { Box, Button, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import ResponsiveImage from '../common/ResponsiveImage';
import Print from '../common/Print';
import PageWrapper from '../layout/PageWrapper';
import PageHeader, { headerGap } from '../layout/PageHeader';
import PaperEdge from '../layout/PaperEdge';
import Shell from '../layout/Shell';
import Seo from '../seo/Seo';
import { P, Section, TextLink, sectionGridSx, sectionTitleSx } from '../blocks/Blocks';
import { COACHING_HUB, COACHING_PAGES, NavLink, ONLINE_THERAPY, SITE_NAME, SITE_URL, THERAPY_PAGES } from '../../site';
import { tokens } from '../../theme';

/** Linkliste als Zeilen mit Trennlinien: Die ganze Zeile ist anklickbar. */
const LinkRows = ({ links }: { links: NavLink[] }) => (
  <Box component="ul" role="list" sx={{ listStyle: 'none', m: 0, p: 0, borderTop: `1px solid ${tokens.line}` }}>
    {links.map((l) => (
      <Box component="li" key={l.path} sx={{ borderBottom: `1px solid ${tokens.line}` }}>
        <Box
          component={RouterLink}
          to={l.path}
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            columnGap: 2,
            py: 1.5,
            fontFamily: 'regular, sans-serif',
            fontSize: '1.0625rem',
            lineHeight: 1.4,
            color: 'text.primary',
            textDecoration: 'none',
            hyphens: 'auto',
            hyphenateLimitChars: '14 6 6',
            transition: 'padding-left 0.2s ease',
            '&::after': {
              content: '""',
              flexShrink: 0,
              width: 8,
              height: 8,
              borderTop: `2px solid ${tokens.green}`,
              borderRight: `2px solid ${tokens.green}`,
              transform: 'rotate(45deg)',
              mr: 0.5,
            },
            '&:hover': { pl: 1 },
          }}
        >
          {l.name}
        </Box>
      </Box>
    ))}
  </Box>
);

const Offer = ({ title, text, links }: { title: string; text: string; links: NavLink[] }) => (
  // Subgrid: Überschrift, Text und Liste beider Spalten stehen jeweils auf einer Höhe.
  <Box
    sx={{
      display: 'grid',
      gridTemplateColumns: 'minmax(0, 1fr)',
      gridTemplateRows: { sm: 'subgrid' },
      gridRow: { sm: 'span 3' },
      alignContent: 'start',
    }}
  >
    <Typography variant="h3" component="h3" sx={{ m: 0 }}>
      {title}
    </Typography>
    <Typography component="p" sx={{ mt: 1.5, mb: 3 }}>
      {text}
    </Typography>
    <LinkRows links={links} />
  </Box>
);

const Content = () => {
  return (
    <PageWrapper flush>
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
        {/* Das Porträt ist das größte Element im Seitenkopf. srcset und sizes müssen denen des Bildes
            entsprechen, sonst lädt der Browser zwei verschiedene Größen. */}
        <link
          rel="preload"
          as="image"
          href="/optimized/titelbild-600.avif"
          imageSrcSet="/optimized/titelbild-320.avif 320w, /optimized/titelbild-600.avif 600w, /optimized/titelbild-800.avif 800w, /optimized/titelbild-1200.avif 1200w, /optimized/titelbild-1600.avif 1600w"
          imageSizes="(max-width: 900px) 90vw, 460px"
          fetchPriority="high"
        />
      </Helmet>

      <PageHeader
        titleVariant="h1"
        title="Systemische Therapie & Coaching in Lübeck"
        lead="Für Einzelpersonen, Paare und Familien. In der Lübecker Altstadt und deutschlandweit online."
        image={
          <Print
            name="titelbild"
            dir="/optimized"
            alt="Paulina Tolk, systemische Therapeutin in Lübeck, sitzt in einem hellen Raum. Sie trägt einen schwarzen Blazer und ein blau-weiß gestreiftes Hemd."
            sizes="(max-width: 900px) 90vw, 460px"
            fallbackSrc="/titelbild.jpg"
            priority
            aspectRatio="4 / 5"
            intrinsicWidth={800}
            intrinsicHeight={1000}
            imgSx={{ objectPosition: '50% 20%' }}
            sx={{ maxWidth: { xs: 420, md: 'none' }, mx: { xs: 'auto', md: 0 } }}
          />
        }
      >
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: { xs: 3.5, md: 5 } }}>
          <Button component={RouterLink} to="/kontakt" variant="contained" color="primary">
            Termin vereinbaren
          </Button>
          <Button component={RouterLink} to="/leistungen" variant="outlined" color="primary">
            Leistungen ansehen
          </Button>
        </Stack>
      </PageHeader>

      <Shell sx={{ pt: headerGap(true) }}>
        <Section title="Herzlich willkommen">
          {/* Die Vorstellung steht größer und in der Überschriftenschrift, der Rest als Fließtext. */}
          <Typography
            component="p"
            sx={{
              fontFamily: tokens.serif,
              fontSize: 'clamp(1.3rem, 1.1rem + 0.8vw, 1.65rem)',
              lineHeight: 1.4,
              color: 'text.primary',
              mt: 0,
              mb: 3,
            }}
          >
            Ich bin Paulina Tolk, Psychologin (M.Sc.) und systemische Therapeutin. In meiner Praxis in der Lübecker
            Altstadt und online begleite ich Einzelpersonen, Paare und Familien.
          </Typography>
          <P>
            Manche kommen, weil etwas nicht mehr geht. Die Angst wird lauter, ein Streit wiederholt sich seit
            Monaten, oder die Erschöpfung lässt sich nicht mehr wegschlafen. Andere kommen ohne Krise: Sie wollen
            eine Entscheidung treffen, sich beruflich neu aufstellen oder sich selbst besser verstehen.
          </P>
          <P>
            Für beides ist hier Platz. <TextLink to="/leistungen">Therapie</TextLink>, wenn Sie etwas belastet, und{' '}
            <TextLink to={COACHING_HUB.path}>{COACHING_HUB.name}</TextLink>, wenn Sie etwas voranbringen möchten.
          </P>
          <P>
            Mich interessiert dabei nie nur das Problem. Mich interessieren Ihre Geschichte, Ihre Beziehungen und
            das, was Sie längst können und im Stress aus dem Blick verloren haben.
          </P>
        </Section>

        <Section title="Was ist systemische Therapie?">
          <P>
            Niemand lebt für sich allein. Wie es uns geht, hängt eng damit zusammen, wie wir mit Partnerin oder
            Partner, mit der Familie und mit Kolleginnen und Kollegen verbunden sind. Die systemische Therapie
            nimmt diese Verbindungen ernst.
          </P>
          <P>
            Sie fragt deshalb weniger „Was stimmt mit Ihnen nicht?“ und mehr „Was passiert zwischen Ihnen und den
            anderen, und was davon lässt sich verändern?“ Manchmal genügt schon eine kleine Verschiebung: ein Satz,
            den Sie anders sagen, oder eine Rolle, die Sie nicht länger übernehmen.
          </P>
          <P>
            Systemische Therapie ist ein wissenschaftlich anerkanntes Verfahren. Ich arbeite als Heilpraktikerin
            für Psychotherapie in eigener Privatpraxis, die Sitzungen zahlen Sie selbst. Die Preise stehen offen in
            der <TextLink to="/preise">Kostenübersicht</TextLink>.
          </P>
        </Section>

        <Box
          component="section"
          sx={{ ...sectionGridSx, py: { xs: 5, md: 8 }, borderTop: `1px solid ${tokens.line}` }}
        >
          <Typography variant="h6" component="h2" sx={sectionTitleSx}>
            Wobei ich Sie begleite
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
              columnGap: { sm: 5, lg: 7 },
              rowGap: { xs: 0, sm: 0 },
              '& > * + *': { mt: { xs: 6, sm: 0 } },
            }}
          >
            <Offer
              title="Therapie und Beratung"
              text="Wenn Sie etwas belastet und Sie allein nicht mehr weiterkommen, ob als Einzelperson, als Paar oder als Familie."
              links={[...THERAPY_PAGES, { name: 'Alle Leistungen im Überblick', path: '/leistungen' }]}
            />
            <Offer
              title={COACHING_HUB.name}
              text="Wenn Sie gesund sind und trotzdem etwas ändern wollen: im Beruf, im Umgang mit Stress oder in der Art, wie Sie mit sich selbst umgehen."
              links={[...COACHING_PAGES, { name: 'Alle Coaching-Angebote im Überblick', path: COACHING_HUB.path }]}
            />
          </Box>
        </Box>

        <Section title="Online, von überall in Deutschland">
          <P>
            Sie müssen nicht in Lübeck wohnen, um mit mir zu arbeiten. Gespräche sind auch per Video möglich, ob Sie in
            Hamburg, Köln oder in einem Dorf ohne Praxis in der Nähe leben. Für Belastungen und Krisen gibt es die{' '}
            <TextLink to={ONLINE_THERAPY.path}>Online-Therapie</TextLink>, für berufliche und persönliche Ziele das{' '}
            <TextLink to="/online-coaching">Online-Coaching</TextLink>.
          </P>
        </Section>
      </Shell>

      {/* Abschluss: der Waldweg an der Ostsee, darauf ein Blatt mit dem ersten Schritt. */}
      <Box component="section" sx={{ position: 'relative', mt: { xs: 2, md: 4 }, overflow: 'hidden' }}>
        <ResponsiveImage
          name="forestBeach"
          dir="/optimized"
          alt="Ein schmaler, geschwungener Sandweg führt durch einen lichten Wald mit hohen, schlanken Bäumen entlang einer sanften, grasbewachsenen Böschung direkt am Meer."
          sizes="100vw"
          fallbackSrc="/forestBeach.jpg"
          intrinsicWidth={1600}
          intrinsicHeight={1067}
          containerSx={{ position: 'absolute', inset: 0 }}
          imgSx={{ height: '100%', objectPosition: '30% 60%' }}
        />
        <PaperEdge side="top" seed={41} />
        <Shell
          sx={{
            position: 'relative',
            display: 'flex',
            justifyContent: { xs: 'center', md: 'flex-end' },
            pt: { xs: 26, sm: 30, md: 14 },
            pb: { xs: 8, md: 16 },
          }}
        >
          <Box
            sx={{
              backgroundColor: tokens.paper,
              width: '100%',
              maxWidth: 540,
              px: { xs: 3, sm: 5, md: 6 },
              py: { xs: 4, sm: 5, md: 6 },
              boxShadow: '0 30px 60px -30px rgba(0,0,0,0.6)',
            }}
          >
            <Typography variant="h6" component="h2" sx={{ m: 0, mb: 2 }}>
              Der erste Schritt
            </Typography>
            <P>
              Schreiben Sie mir ein paar Zeilen oder rufen Sie an. Im Erstgespräch klären wir, worum es geht und ob wir
              zueinander passen. Wenn es eilt, sagen Sie es bitte dazu: Für dringende Anliegen halte ich kurzfristige
              Termine frei.
            </P>
            <P>
              Wer ich bin und wie ich arbeite, lesen Sie unter <TextLink to="/uebermich">Über mich</TextLink>.
            </P>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 4 }}>
              <Button component={RouterLink} to="/kontakt" variant="contained" color="primary">
                Termin vereinbaren
              </Button>
              <Button component={RouterLink} to="/preise" variant="outlined" color="primary">
                Kostenübersicht ansehen
              </Button>
            </Stack>
          </Box>
        </Shell>
      </Box>
    </PageWrapper>
  );
};

export default Content;
