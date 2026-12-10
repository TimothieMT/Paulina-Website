import { PropsWithChildren, ReactNode } from 'react';
import { Box, Button, Divider, Link as MuiLink, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import PageWrapper from '../layout/PageWrapper';
import type { Crumb, FaqItem } from '../seo/Seo';
import { PRACTICE } from '../../site';

/** Textlink innerhalb der Website. Unterstrichen, damit er auch ohne Farbe erkennbar ist. */
export function TextLink({ to, children }: PropsWithChildren<{ to: string }>) {
  return (
    <MuiLink component={RouterLink} to={to} underline="always" sx={{ color: 'primary.dark', textDecorationColor: 'currentColor' }}>
      {children}
    </MuiLink>
  );
}

export function P({ children }: PropsWithChildren) {
  return (
    <Typography component="p" sx={{ mb: 1.5, '&:last-child': { mb: 0 } }}>
      {children}
    </Typography>
  );
}

export function Section({ title, children }: PropsWithChildren<{ title: string }>) {
  return (
    <Box component="section">
      <Typography variant="h6" component="h2" gutterBottom>
        {title}
      </Typography>
      {children}
    </Box>
  );
}

const listSx = {
  m: 0,
  mt: 1,
  mb: 1.5,
  pl: 2.75,
  '& li': { mb: 1 },
  '& li::marker': { color: 'primary.main' },
  '&:last-child': { mb: 0 },
};

export function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <Box component="ul" sx={listSx}>
      {items.map((item, i) => (
        <Typography key={i} component="li">
          {item}
        </Typography>
      ))}
    </Box>
  );
}

export function Steps({ items }: { items: ReactNode[] }) {
  return (
    <Box component="ol" sx={listSx}>
      {items.map((item, i) => (
        <Typography key={i} component="li">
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
        <Box key={item.q} sx={{ mt: 2.5 }}>
          <Typography component="h3" sx={{ fontFamily: 'medium, sans-serif', color: 'text.primary' }}>
            {item.q}
          </Typography>
          <Typography component="p" sx={{ mt: 0.5 }}>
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

export function Cta({ title, text, primaryLabel = 'Erstgespräch anfragen', showPrices = true }: CtaProps) {
  return (
    <Box component="section" sx={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 1.5, mt: 4 }}>
      <Typography variant="h6" component="h2">
        {title}
      </Typography>
      <Typography component="p">{text}</Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center" sx={{ mt: 3 }}>
        <Button component={RouterLink} to="/kontakt" variant="contained" color="primary">
          {primaryLabel}
        </Button>
        {showPrices && (
          <Button component={RouterLink} to="/preise" variant="outlined" color="primary">
            Kostenübersicht ansehen
          </Button>
        )}
      </Stack>
    </Box>
  );
}

function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  const trail: Crumb[] = [{ name: 'Startseite', path: '/' }, ...crumbs];
  return (
    <Box component="nav" aria-label="Brotkrumen">
      <Box component="ol" sx={{ listStyle: 'none', display: 'flex', flexWrap: 'wrap', columnGap: 1, rowGap: 0.5, m: 0, p: 0 }}>
        {trail.map((c, i) => {
          const last = i === trail.length - 1;
          return (
            <Typography key={c.path} component="li" variant="body2" sx={{ display: 'flex', columnGap: 1 }}>
              {last ? (
                <span aria-current="page">{c.name}</span>
              ) : (
                <>
                  <MuiLink component={RouterLink} to={c.path} underline="hover" color="inherit">
                    {c.name}
                  </MuiLink>
                  <span aria-hidden="true">›</span>
                </>
              )}
            </Typography>
          );
        })}
      </Box>
    </Box>
  );
}

export interface LandingPageProps {
  title: string;
  lead: ReactNode;
  crumbs: Crumb[];
}

/** Gemeinsamer Rahmen der Leistungsseiten: Brotkrumen, Überschrift, Einleitung. */
export function LandingPage({ title, lead, crumbs, children }: PropsWithChildren<LandingPageProps>) {
  return (
    <PageWrapper maxWidth="lg">
      <Box
        component="article"
        sx={{ display: 'flex', flexDirection: 'column', gap: 4, backgroundColor: (t) => t.palette.background.default, p: { xs: 2, sm: 4 } }}
      >
        <Breadcrumbs crumbs={crumbs} />
        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            {title}
          </Typography>
          <Typography variant="subtitle1" component="p">
            {lead}
          </Typography>
        </Box>
        <Divider />
        {children}
      </Box>
    </PageWrapper>
  );
}
