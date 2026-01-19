import { Box, Typography, Link, useMediaQuery, useTheme } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { styled } from '@mui/material/styles';

const CleanGrid = styled(Grid, {
  shouldForwardProp: (prop) => prop !== 'item',
})({});

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box
      component="footer"
      position="sticky"
      sx={{
        width: '100%',
        height: '150px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: { xs: 'center', md: 'stretch' },
        justifyContent: 'center',
        flexWrap: 'wrap',
      }}
    >
      <Grid
        container
        justifyContent="space-between"
        alignItems={isSmallScreen ? 'flex-start' : 'center'}
        direction={isSmallScreen ? 'column' : 'row'}
      >
        <CleanGrid>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: { xs: 'center', md: 'flex-start' }, marginLeft: 3 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: { xs: 'center', md: 'flex-start' } }}>
              <Link href="/#" aria-label="Zur Startseite">
                <Box component="picture" sx={{ display: 'block' }}>
                  <source
                    type="image/avif"
                    srcSet="/optimized/Logo-400.avif 400w, /optimized/Logo-800.avif 800w"
                    sizes="(max-width: 600px) 150px, 300px"
                  />
                  <Box
                    component="img"
                    src="/Logo.png"
                    alt="Das Logo zeigt mittig die Silhouette eines menschlichen Kopfes im Seitenprofil, der aus stilisierten grünen Blättern und Zweigen geformt ist und Wachstum, Gesundheit und Lebenskraft symbolisiert. Links neben der Silhouette steht das Wort „THERAPIE“ und rechts daneben „TOLK“, beide Wörter in klaren, grauen Großbuchstaben. Unterhalb des Logos befindet sich der Zusatz „SYSTEMISCHE THERAPIE“ in kleinerer, ebenfalls grauer Schrift, was auf die therapeutische Fachrichtung hinweist."
                    loading="lazy"
                    decoding="async"
                    width={1896}
                    height={522}
                    sx={{ width: isSmallScreen ? '150px' : '300px', height: 'auto' }}
                  />
                </Box>
              </Link>
            </Box>
          </Box>
        </CleanGrid>
        <Box sx={{
          display: { xs: 'block', md: 'flex' },
          justifyContent: 'center', alignItems: 'baseline', flexDirection: 'row',
          marginRight: { xs: 0, md: 3 },
        }}>
          <Typography
            variant="body2"
            align="center"
            fontSize={10}
            sx={{ color: '#737373', mt: 2 }}
          >
            © {currentYear} Therapie Paulina Tolk.
          </Typography>
          <Link href="/policy" variant="body2" sx={{ color: '#737373', mt: 2 }} fontSize={10} underline='none'>
            - Datenschutz
          </Link>
          <Link href="/impressum" variant="body2" sx={{ color: '#737373', mt: 2 }} fontSize={10} underline='none'>
            - Impressum
          </Link>
        </Box>
      </Grid>
    </Box>
  );
};

export default Footer;