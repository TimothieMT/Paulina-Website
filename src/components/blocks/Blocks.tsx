import { PropsWithChildren, ReactNode } from 'react';
import { Box, Button, Link as MuiLink, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import PageWrapper from '../layout/PageWrapper';
import PageHeader, { headerGap } from '../layout/PageHeader';
import Shell from '../layout/Shell';
import Print from '../common/Print';
import type { Crumb, FaqItem } from '../seo/Seo';
import { PRACTICE } from '../../site';
import { tokens } from '../../theme';

/**
 * Textlink innerhalb der Website. Die Schrift bleibt dunkel, die Unterstreichung trägt das Markengrün:
 * So ist der Link ohne Farbe erkennbar und der Kontrast reicht auch für kleine Schrift.
 */
export const textLinkSx = {
  color: 'text.primary',
  textDecorationLine: 'underline',
  textDecorationColor: tokens.green,
  textDecorationThickness: '2px',
  textUnderlineOffset: '0.22em',
  transition: 'text-decoration-color 0.2s ease',
  '&:hover': { textDecorationColor: tokens.ink },
} as const;

export function TextLink({ to, children }: PropsWithChildren<{ to: string }>) {
  return (
    <MuiLink component={RouterLink} to={to} sx={textLinkSx}>
      {children}
    </MuiLink>
  );
}

export function P({ children }: PropsWithChildren) {
  return (
    <Typography component="p" sx={{ mt: 0, mb: 2, '&:last-child': { mb: 0 } }}>
      {children}
    </Typography>
  );
}

/** Raster der Abschnitte: Überschrift links, Inhalt rechts. Auf schmalen Bildschirmen untereinander. */
export const sectionGridSx = {
  display: 'grid',
  gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 4fr) minmax(0, 8fr)' },
  columnGap: { md: 8, lg: 10 },
  rowGap: 2.5,
} as const;

/** Die Überschrift bleibt auf großen Bildschirmen stehen, solange der Abschnitt gelesen wird. */
export const sectionTitleSx = {
  m: 0,
  alignSelf: 'start',
  position: { md: 'sticky' },
  top: { md: 120 },
} as const;

export function Section({ title, children }: PropsWithChildren<{ title: string }>) {
  return (
    <Box
      component="section"
      sx={{
        ...sectionGridSx,
        py: { xs: 5, md: 8 },
        borderTop: `1px solid ${tokens.line}`,
        '&:first-of-type': { borderTop: 0, pt: 0 },
      }}
    >
      <Typography variant="h6" component="h2" sx={sectionTitleSx}>
        {title}
      </Typography>
      <Box sx={{ minWidth: 0, maxWidth: 680 }}>{children}</Box>
    </Box>
  );
}

const listSx = {
  listStyle: 'none',
  m: 0,
  mt: 1,
  mb: 2,
  p: 0,
  '&:last-child': { mb: 0 },
};

export function Bullets({ items }: { items: ReactNode[] }) {
  return (
    // role="list": Manche Screenreader melden Listen ohne Aufzählungszeichen sonst nicht als Liste.
    <Box component="ul" role="list" sx={listSx}>
      {items.map((item, i) => (
        <Typography
          key={i}
          component="li"
          sx={{
            position: 'relative',
            pl: 4,
            mb: 1.25,
            '&::before': {
              content: '""',
              position: 'absolute',
              left: 0,
              top: '0.82em',
              width: 16,
              height: 2,
              backgroundColor: tokens.green,
            },
          }}
        >
          {item}
        </Typography>
      ))}
    </Box>
  );
}

export function Steps({ items }: { items: ReactNode[] }) {
  return (
    <Box component="ol" role="list" sx={{ ...listSx, counterReset: 'schritt' }}>
      {items.map((item, i) => (
        <Typography
          key={i}
          component="li"
          sx={{
            position: 'relative',
            pl: 6,
            py: 1.75,
            counterIncrement: 'schritt',
            borderTop: `1px solid ${tokens.line}`,
            '&:first-of-type': { borderTop: 0, pt: 0.5 },
            '&::before': {
              content: 'counter(schritt)',
              position: 'absolute',
              left: 0,
              top: '0.42em',
              fontFamily: tokens.serif,
              fontSize: '1.7rem',
              lineHeight: 1.2,
              color: 'text.primary',
            },
            '&:first-of-type::before': { top: '0.02em' },
          }}
        >
          {item}
        </Typography>
      ))}
    </Box>
  );
}

export function Faq({ items, title = 'Häufige Fragen' }: { items: FaqItem[]; title?: string }) {
  return (
    <Section title={title}>
      {items.map((item) => (
        <Box
          key={item.q}
          sx={{
            py: 2.5,
            borderTop: `1px solid ${tokens.line}`,
            '&:first-of-type': { borderTop: 0, pt: 0 },
            '&:last-of-type': { pb: 0 },
          }}
        >
          <Typography component="h3" sx={{ fontFamily: 'medium, sans-serif', color: 'text.primary', m: 0 }}>
            {item.q}
          </Typography>
          <Typography component="p" sx={{ mt: 0.75, mb: 0 }}>
            {item.a}
          </Typography>
        </Box>
      ))}
    </Section>
  );
}

const ONLINE_LINKS = {
  therapie: { path: '/online-therapie', label: 'Online-Therapie' },
  coaching: { path: '/online-coaching', label: 'Online-Coaching' },
};

/**
 * Praxisadresse mit Verweis auf die Kontaktseite. Optional ein seitenbezogener Zusatz.
 * Mit `online` kommt der Hinweis auf Videotermine samt Link zur passenden Online-Seite dazu.
 */
export function PracticeNote({ children, online }: PropsWithChildren<{ online?: keyof typeof ONLINE_LINKS }>) {
  return (
    <Section title={online ? 'In Lübeck oder online' : 'Praxis in der Lübecker Altstadt'}>
      <P>
        Die Praxis liegt in der {PRACTICE.street}, {PRACTICE.postalCode} {PRACTICE.city}, an der Ecke zur Breiten Straße
        und in der Nähe von Fußgängerzone und Theater. Nach fünf Stufen im Eingang erreichen Sie den Aufzug in den
        dritten Stock. Mehr zur Anfahrt steht auf der <TextLink to="/kontakt">Kontaktseite</TextLink>.
      </P>
      {online && (
        <P>
          Sie wohnen nicht in Lübeck? Termine sind nach Absprache auch per Video möglich, von überall in Deutschland.
          Mehr dazu steht unter <TextLink to={ONLINE_LINKS[online].path}>{ONLINE_LINKS[online].label}</TextLink>.
        </P>
      )}
      {children}
    </Section>
  );
}

export interface CtaProps {
  title: string;
  text: ReactNode;
  primaryLabel?: string;
  /** Zweiter Button zur Kostenübersicht. Auf der Kostenseite selbst abschalten. */
  showPrices?: boolean;
}

/** Abschluss einer Seite: Fläche im Markengrün mit dunkler Schrift und der Einladung zum Erstgespräch. */
export function Cta({ title, text, primaryLabel = 'Erstgespräch anfragen', showPrices = true }: CtaProps) {
  return (
    <Box
      component="section"
      sx={{
        mt: { xs: 3, md: 5 },
        backgroundColor: tokens.green,
        px: { xs: 3, sm: 6, md: 9 },
        py: { xs: 5, sm: 6, md: 8 },
        display: 'grid',
        gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 7fr) auto' },
        columnGap: { md: 8 },
        rowGap: 4,
        alignItems: 'center',
      }}
    >
      <Box sx={{ maxWidth: 600 }}>
        <Typography variant="h6" component="h2" sx={{ m: 0 }}>
          {title}
        </Typography>
        <Typography component="p" sx={{ mt: 1.5, mb: 0, color: 'text.primary' }}>
          {text}
        </Typography>
      </Box>
      <Stack direction={{ xs: 'column', sm: 'row', md: 'column' }} spacing={1.5} sx={{ alignItems: { sm: 'flex-start', md: 'stretch' } }}>
        <Button
          component={RouterLink}
          to="/kontakt"
          variant="contained"
          sx={{
            backgroundColor: tokens.ink,
            color: '#fff',
            '&:hover': { backgroundColor: '#fff', color: tokens.ink },
          }}
        >
          {primaryLabel}
        </Button>
        {showPrices && (
          <Button
            component={RouterLink}
            to="/preise"
            variant="outlined"
            sx={{ borderColor: tokens.ink, '&:hover': { backgroundColor: 'rgba(255,255,255,0.35)' } }}
          >
            Kostenübersicht ansehen
          </Button>
        )}
      </Stack>
    </Box>
  );
}

const HEADER_WIDTHS = [320, 400, 600, 800, 1200];
const HEADER_SIZES = '(max-width: 900px) 90vw, 440px';

export interface LandingPageProps {
  title: string;
  lead: ReactNode;
  crumbs: Crumb[];
  /** Bild im Seitenkopf, als Pfad wie im `Seo`-Baustein (`/couple.jpg`). Rein dekorativ. */
  image?: string;
}

/** Gemeinsamer Rahmen der Leistungsseiten: Seitenkopf mit Brotkrumen, Überschrift und Einleitung, darunter die Abschnitte. */
export function LandingPage({ title, lead, crumbs, image, children }: PropsWithChildren<LandingPageProps>) {
  const imageName = image?.replace(/^\//, '').replace(/\.[a-zA-Z0-9]+$/, '');
  return (
    <PageWrapper>
      {imageName && (
        // Das Kopfbild früh laden. srcset und sizes entsprechen denen des Bildes weiter unten.
        <Helmet>
          <link
            rel="preload"
            as="image"
            href={`/optimized/${imageName}-600.avif`}
            imageSrcSet={HEADER_WIDTHS.map((w) => `/optimized/${imageName}-${w}.avif ${w}w`).join(', ')}
            imageSizes={HEADER_SIZES}
            fetchPriority="high"
          />
        </Helmet>
      )}
      <Box component="article">
        <PageHeader
          title={title}
          lead={lead}
          crumbs={crumbs}
          image={
            imageName && (
              <Print
                name={imageName}
                dir="/optimized"
                alt=""
                widths={HEADER_WIDTHS}
                sizes={HEADER_SIZES}
                fallbackSrc={image}
                priority
                aspectRatio="4 / 3"
                intrinsicWidth={800}
                intrinsicHeight={600}
              />
            )
          }
        />
        <Shell sx={{ pt: headerGap(Boolean(imageName)) }}>{children}</Shell>
      </Box>
    </PageWrapper>
  );
}
