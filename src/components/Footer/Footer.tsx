import { Box, Typography, Link } from '@mui/material';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        width: '100%',
        borderTop: '1px solid rgba(0,0,0,0.08)',
        backgroundColor: '#ffffff',
        py: { xs: 3, md: 4 },
        px: { xs: 2, md: 4 },
      }}
    >
      <Box
        sx={{
          maxWidth: 'xl',
          mx: 'auto',
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'center', sm: 'center' },
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        {/* Logo */}
        <Link href="/" aria-label="Zur Startseite">
          <Box
            component="img"
            src="/Logo.png"
            alt="Therapie Tolk Logo"
            loading="lazy"
            decoding="async"
            width={3431}
            height={1153}
            sx={{ width: 'clamp(140px, 20vw, 220px)', height: 'auto', display: 'block' }}
          />
        </Link>

        {/* Legal links */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: 'center',
            gap: { xs: 0.5, sm: 2 },
          }}
        >
          <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>
            © {currentYear} Therapie Paulina Tolk
          </Typography>
          <Box sx={{ display: 'flex', gap: 1.5 }}>
            <Link
              href="/policy"
              underline="hover"
              sx={{ color: 'text.secondary', fontSize: '0.8rem', fontFamily: 'regular, sans-serif' }}
            >
              Datenschutz
            </Link>
            <Link
              href="/impressum"
              underline="hover"
              sx={{ color: 'text.secondary', fontSize: '0.8rem', fontFamily: 'regular, sans-serif' }}
            >
              Impressum
            </Link>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Footer;
