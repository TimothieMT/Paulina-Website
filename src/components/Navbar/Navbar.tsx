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
import Grid from '@mui/material/Grid2';
import { Divider } from '@mui/material';


// Using global theme via ThemeProvider at the app root

function Navbar() {
  const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(null);

  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  return (
    <AppBar
      position="sticky"  // <- changed from "static" to "sticky"
      sx={{
        background: '#efeeee',
        boxShadow: 'none',
        borderBottom: 'none',
        marginBottom: 3,
        marginTop: 4,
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
          flexWrap: { xs: 'wrap', md: 'nowrap' },
          rowGap: 1,
          columnGap: 2,
          width: '100%',
        }}
      >
        {/* Desktop Grid neu: Logo (links) – Links (zentral, einzeilig) – CTA (rechts) */}
        <Grid container columns={{ xs: 12, md: 12 }} alignItems="center" width="100%" justifyContent="space-around" sx={{ display: { md: 'inline-flex', lg: 'flex' }, flexDirection: { md: 'column', lg: 'row' } }}>
          {/* Links mittig: einzeilige horizontale Liste, nur md+ */}
          <Grid size={{ xs: 0, md: 8 }} sx={{ display: { xs: 'none', md: 'flex' }, minWidth: 0 }}>
            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'space-between', alignItems: 'center', flexWrap: 'nowrap' }}>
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
                    textTransform: 'none',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <Typography variant="subtitle1" sx={{ fontSize: { md: 13, lg: 16 } }}>{page.name}</Typography>
                </Button>
              ))}
              <Button
                component={Link}
                variant="text"
                to="/contact"
                sx={{
                  color: '#737373',
                  '&:hover': { backgroundColor: '#85ab7f', color: '#efeeee' },
                  textTransform: 'none',
                  whiteSpace: 'nowrap',
                  border: '1px solid #85ab7f',
                  borderRadius: 1,
                }}
              >
                <Typography variant="subtitle1" sx={{ fontSize: { md: 13, lg: 16 } }}>Termin vereinbaren</Typography>
              </Button>
            </Box>
          </Grid>
          <Grid size={{ xs: 0, md: 4 }} sx={{ display: { xs: 'none', md: 'block' }, minWidth: 0, textAlign: 'center' }}>
            <Box sx={{ display: 'flex', justifyContent: { md: 'flex-start' }, py: { md: 0 }, width: '100%' }}>
              <Link to="/">
                <Box
                  component="img"
                  src="/Logo.png"
                  alt="Logo"
                  loading="eager"
                  decoding="async"
                  width={1896}
                  height={522}
                  sx={{ width: { xs: 250, md: 300, lg: 400 }, height: 'auto', aspectRatio: '4 / 1' }}
                />
              </Link>
            </Box>
          </Grid>
        </Grid>


        {/* Mobile Header: Logo links, IconButton rechts nebeneinander */}
        <Box sx={{ display: { xs: 'flex', md: 'none' }, width: '100%', alignItems: 'center', justifyContent: 'space-between', marginRight: 2 }}>
          <Link to="/">
            <Box
              component="img"
              src="/Logo.png"
              alt="Logo"
              loading="eager"
              decoding="async"
              width={1896}
              height={522}
              sx={{ width: 220, height: 'auto', aspectRatio: '4 / 1' }}
            />
          </Link>

          <IconButton
            size="large"
            onClick={handleOpenNavMenu}
            aria-label="Navigation Menü öffnen"
          >
            <MenuIcon sx={{ color: '#85ab7f', fontSize: '2rem', marginRight: 1 }} />
          </IconButton>

          <Menu
            anchorEl={anchorElNav}
            open={Boolean(anchorElNav)}
            onClose={handleCloseNavMenu}
            sx={{
              '& .MuiPaper-root': {
                backgroundColor: '#85ab7f',
                width: '100vw',
                maxWidth: '90vw',
                margin: 0,
                borderRadius: 0,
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
      <Divider sx={{ borderColor: '#85ab7f', marginTop: 3 }} />
    </AppBar>
  );
}

export default Navbar;