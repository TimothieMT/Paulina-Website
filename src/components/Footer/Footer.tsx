import { Box, Typography, Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import Shell from '../layout/Shell';
import PaperEdge from '../layout/PaperEdge';
import { COACHING_HUB, COACHING_PAGES, NavLink, PRACTICE, THERAPY_PAGES } from '../../site';
import { tokens } from '../../theme';

const linkSx = {
  color: 'text.secondary',
  fontSize: '0.92rem',
  fontFamily: 'regular, sans-serif',
  textDecorationColor: tokens.green,
  textDecorationThickness: '2px',
  textUnderlineOffset: '0.22em',
  '&:hover': { color: 'text.primary' },
};
const headingSx = { fontFamily: 'medium, sans-serif', fontSize: '0.95rem', color: 'text.primary', mt: 0, mb: 1.5 };

const FooterList = ({ title, links }: { title: string; links: NavLink[] }) => (
  <Box component="nav" aria-label={title}>
    <Typography component="p" sx={headingSx}>
      {title}
    </Typography>
    <Box component="ul" role="list" sx={{ listStyle: 'none', p: 0, m: 0 }}>
      {links.map((l) => (
        <Box component="li" key={l.path} sx={{ mb: 0.75 }}>
          <Link component={RouterLink} to={l.path} underline="hover" sx={linkSx}>
            {l.name}
          </Link>
        </Box>
      ))}
    </Box>
  </Box>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Box component="footer" sx={{ position: 'relative', width: '100%', backgroundColor: tokens.sheet }}>
      {/* Die Fußzeile liegt als weißes Blatt über der Seite. */}
      <PaperEdge color={tokens.sheet} seed={23} sx={{ bottom: 'calc(100% - 1px)' }} />
      <Shell sx={{ pt: { xs: 6, md: 9 }, pb: { xs: 4, md: 5 } }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', lg: '1.25fr 1fr 1.15fr 0.8fr' },
            columnGap: { sm: 5, lg: 7 },
            rowGap: 5,
          }}
        >
          <Box>
            <Link component={RouterLink} to="/" aria-label="Zur Startseite" sx={{ display: 'inline-block' }}>
              <Box
                component="img"
                src="/Logo.png"
                alt="Therapie Tolk Logo"
                loading="lazy"
                decoding="async"
                width={3431}
                height={1153}
                sx={{ width: 220, maxWidth: '100%', height: 'auto', display: 'block', mb: 2.5, ml: '-2px' }}
              />
            </Link>
            <Box component="address" sx={{ fontStyle: 'normal' }}>
              <Typography variant="body2" sx={{ fontSize: '0.92rem' }}>
                Paulina Tolk
                <br />
                {PRACTICE.street}
                <br />
                {PRACTICE.postalCode} {PRACTICE.city}
              </Typography>
              <Typography variant="body2" sx={{ fontSize: '0.92rem', mt: 1.5 }}>
                <Link href={PRACTICE.phoneHref} underline="hover" sx={linkSx}>
                  {PRACTICE.phoneDisplay}
                </Link>
                <br />
                <Link href={`mailto:${PRACTICE.email}`} underline="hover" sx={linkSx}>
                  {PRACTICE.email}
                </Link>
              </Typography>
            </Box>
          </Box>
          <FooterList title="Therapie & Beratung" links={THERAPY_PAGES} />
          <FooterList title={COACHING_HUB.name} links={[{ name: 'Überblick', path: COACHING_HUB.path }, ...COACHING_PAGES]} />
          <FooterList
            title="Praxis"
            links={[
              { name: 'Über mich', path: '/uebermich' },
              { name: 'Leistungen', path: '/leistungen' },
              { name: 'Kostenübersicht', path: '/preise' },
              { name: 'Kontakt & Termin', path: '/kontakt' },
              { name: 'Datenschutz', path: '/policy' },
              { name: 'Impressum', path: '/impressum' },
            ]}
          />
        </Box>
        <Typography
          variant="body2"
          sx={{ fontSize: '0.85rem', mt: { xs: 5, md: 7 }, pt: 2.5, borderTop: `1px solid ${tokens.line}` }}
        >
          © {currentYear} Therapie Paulina Tolk
        </Typography>
      </Shell>
    </Box>
  );
};

export default Footer;
