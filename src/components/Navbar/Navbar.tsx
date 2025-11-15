import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import { Link } from 'react-router-dom';
import { useMediaQuery, useTheme } from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';

const customTheme = createTheme({
  typography: {
    h4: {
      fontFamily: 'medium, sans-serif',
      fontSize: '2rem',
    },
    h1: {
      fontFamily: 'medium, sans-serif',
      fontSize: '2rem',
    },
    h2: {
      fontFamily: 'regular, sans-serif',
      fontSize: '1.5rem',
    },
    h6: {
      fontFamily: 'regular, sans-serif',
      fontSize: '1.5rem',
    },
    h5: {
      fontFamily: 'medium, sans-serif',
      fontSize: '1.5rem',
    },
    p: {
      fontFamily: 'thin, sans-serif',
      fontSize: '0.8rem',
      color: '#737373',
    },
    body1: {
      fontFamily: 'regular, sans-serif',
      fontSize: '1rem',
      color: '#737373',
    },
    subtitle1: {
      fontFamily: 'light, sans-serif',
      fontSize: '1.1rem',
      color: '#737373',
    },
    body2: {
      fontFamily: 'light, sans-serif',
      fontSize: '1rem',
      color: '#737373',
    },
    body3: {
      fontFamily: 'medium, sans-serif',
      fontSize: '1rem',
      color: '#85ab7f',
    }
  },
});

function Navbar() {
  const theme = useTheme();
  const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(null);
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  return (
      <ThemeProvider theme={customTheme}>
        <AppBar
            position="sticky"  // <- changed from "static" to "sticky"
            sx={{
              background: '#efeeee',
              boxShadow: 'none',
              borderBottom: 'none',
              marginBottom: 3,
              top: 0,
              zIndex: (theme) => theme.zIndex.drawer + 1, // ensures sticky stays above drawers/sidebars
              // Fallback for Safari/iOS if needed:
              '@supports (-webkit-touch-callout: none)': {
                position: 'sticky !important',
              },
            }}
        >
          <Toolbar
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
          >
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 3 }}>
              {[
                { name: 'Startseite', path: '/' },
                { name: 'Über mich', path: '/aboutme' },
                { name: 'Leistungen', path: '/services' },
                { name: 'Kostenübersicht', path: '/pricing' },
              ].map((page) => (
                  <Button
                      key={page.name}
                      component={Link}
                      to={page.path}
                      variant="text"
                      sx={{
                        color: '#737373',
                        '&:hover': { backgroundColor: '#85ab7f', color: '#efeeee' },
                      }}
                  >
                    <Typography variant="subtitle1">
                      {page.name}
                    </Typography>
                  </Button>
              ))}
            </Box>

            <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center', mt: 3 }}>
              <Link to="/">
                <Box
                    component="img"
                    src="/Logo.png"
                    alt="Logo"
                    loading="eager"
                    decoding="async"
                    sx={{ width: isSmallScreen ? '250px' : '400px', height: 'auto', aspectRatio: '4 / 1' }}
                />
              </Link>
            </Box>

            <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
              <Button
                  component={Link}
                  variant="text"
                  to="/contact"
                  sx={{
                    color: '#737373',
                    '&:hover': { backgroundColor: '#85ab7f', color: '#efeeee' },
                  }}
              >
                <Typography variant="subtitle1">
                  Termin vereinbaren
                </Typography>
              </Button>
            </Box>

            <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
              <IconButton
                  size="large"
                  onClick={handleOpenNavMenu}
                  aria-label="Navigation Menü öffnen"
              >
                <MenuIcon sx={{ color: '#85ab7f', fontSize: '2rem' }} />
              </IconButton>
              <Menu
                  anchorEl={anchorElNav}
                  open={Boolean(anchorElNav)}
                  onClose={handleCloseNavMenu}
                  sx={{
                    '& .MuiPaper-root': {
                      backgroundColor: '#85ab7f',
                      width: '93vw',
                      maxWidth: '93%',
                      left: 0,
                      right: 0,
                    },
                  }}
                  anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                  transformOrigin={{ vertical: 'top', horizontal: 'center' }}
              >

                {[
                  { name: 'Startseite', path: '/' },
                  { name: 'Leistungen', path: '/services' },
                  { name: 'Über mich', path: '/aboutme' },
                  { name: 'Kostenübersicht', path: '/pricing' },
                  { name: 'Termin vereinbaren', path: '/contact' },
                ].map((page, idx, arr) => (
                    <MenuItem
                        key={page.name}
                        onClick={handleCloseNavMenu}
                        component={Link}
                        to={page.path}
                        sx={{ justifyContent: 'center', py: 2 }}
                    >
                      <Typography
                          textAlign="center"
                          variant="subtitle1"
                          sx={{
                            color: '#fff',
                            letterSpacing: 0.9,
                            lineHeight: 2,
                            marginTop: 2,
                            fontSize: idx === arr.length - 1 ? '16px' : '12px',
                          }}
                      >
                        {page.name}
                      </Typography>
                    </MenuItem>
                ))}

              </Menu>
            </Box>
          </Toolbar>
        </AppBar>
      </ThemeProvider>
  );
}

export default Navbar;