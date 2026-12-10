import { Box, Typography, Link } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { Link as RouterLink } from 'react-router-dom';
import { COACHING_HUB, COACHING_PAGES, NavLink, PRACTICE, THERAPY_PAGES } from '../../site';

const linkSx = { color: 'text.secondary', fontSize: '0.85rem', fontFamily: 'regular, sans-serif' };
const headingSx = { fontFamily: 'medium, sans-serif', fontSize: '0.9rem', color: 'text.primary', mb: 1 };

const FooterList = ({ title, links }: { title: string; links: NavLink[] }) => (
  <Box component="nav" aria-label={title}>
    <Typography component="p" sx={headingSx}>
      {title}
    </Typography>
    <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
      {links.map((l) => (
        <Box component="li" key={l.path} sx={{ mb: 0.5 }}>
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
    <Box
      component="footer"
      sx={{
        width: '100%',
        borderTop: '1px solid rgba(0,0,0,0.08)',
        backgroundColor: '#ffffff',
        py: { xs: 4, md: 5 },
        px: { xs: 3, md: 4 },
      }}
    >
      <Box sx={{ maxWidth: 'xl', mx: 'auto' }}>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Link component={RouterLink} to="/" aria-label="Zur Startseite">
              <Box
                component="img"
                src="/Logo.png"
                alt="Therapie Tolk Logo"
                loading="lazy"
                decoding="async"
                width={3431}
                height={1153}
                sx={{ width: 'clamp(140px, 20vw, 200px)', height: 'auto', display: 'block', mb: 2 }}
              />
            </Link>
            <Box component="address" sx={{ fontStyle: 'normal' }}>
              <Typography variant="body2" sx={{ fontSize: '0.85rem' }}>
                Paulina Tolk
                <br />
                {PRACTICE.street}
                <br />
                {PRACTICE.postalCode} {PRACTICE.city}
              </Typography>
              <Typography variant="body2" sx={{ fontSize: '0.85rem', mt: 1 }}>
                <Link href={PRACTICE.phoneHref} underline="hover" sx={linkSx}>
                  {PRACTICE.phoneDisplay}
                </Link>
                <br />
                <Link href={`mailto:${PRACTICE.email}`} underline="hover" sx={linkSx}>
                  {PRACTICE.email}
                </Link>
              </Typography>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <FooterList title="Therapie & Beratung" links={THERAPY_PAGES} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <FooterList title={COACHING_HUB.name} links={[{ name: 'Überblick', path: COACHING_HUB.path }, ...COACHING_PAGES]} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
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
          </Grid>
        </Grid>
        <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.8rem', mt: 4 }}>
          © {currentYear} Therapie Paulina Tolk
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
