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

import { COACHING_HUB } from '../../site';

// Die Startseite ist auf dem Desktop über das Logo erreichbar und steht deshalb nur im mobilen Menü.
const NAV_PAGES = [
  { name: 'Über mich', path: '/uebermich' },
  { name: 'Leistungen', path: '/leistungen' },
  COACHING_HUB,
  { name: 'Kosten', path: '/preise' },
];
const MOBILE_PAGES = [{ name: 'Startseite', path: '/' }, ...NAV_PAGES, { name: 'Termin vereinbaren', path: '/kontakt' }];

function Navbar() {
  const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(null);

  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const isOpen = Boolean(anchorElNav);

  return (
    <AppBar
      position="sticky"
      sx={{
        top: 0,
        zIndex: (theme) => theme.zIndex.drawer + 1,
        mb: 2,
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
          flexWrap: { xs: 'wrap', lg: 'nowrap' },
          rowGap: 1,
          columnGap: 2,
          width: '100%',
          py: { xs: 1, md: 1.5 },
        }}
      >
        {/* Desktop layout */}
        <Grid
          container
          columns={{ xs: 12 }}
          alignItems="center"
          width="100%"
          justifyContent="space-between"
          sx={{ display: { xs: 'none', lg: 'flex' }, flexWrap: 'nowrap' }}
        >
          {/* Logo */}
          <Grid size="auto">
            <Link to="/" aria-label="Zur Startseite">
              <Box
                component="img"
                src="/Logo.png"
                alt="Therapie Tolk – Systemische Therapeutin in Lübeck"
                loading="eager"
                decoding="async"
                width={3431}
                height={1153}
                sx={{ width: { lg: 240, xl: 340 }, height: 'auto', display: 'block' }}
              />
            </Link>
          </Grid>

          {/* Nav items */}
          <Grid size="grow">
            <Box
              component="nav"
              aria-label="Hauptnavigation"
              sx={{ display: 'flex', gap: 0.5, justifyContent: 'flex-end', alignItems: 'center', pr: 2 }}
            >
              {NAV_PAGES.map((page) => (
                <Button
                  key={page.name}
                  component={Link}
                  to={page.path}
                  variant="text"
                  sx={{
                    color: 'text.secondary',
                    '&:hover': {
                      backgroundColor: 'rgba(133,171,127,0.09)',
                      color: 'primary.main',
                    },
                    textTransform: 'none',
                    whiteSpace: 'nowrap',
                    px: { lg: 1.25, xl: 1.5 },
                    py: 1,
                    borderRadius: 2,
                    fontSize: { lg: 13, xl: 15 },
                    fontFamily: 'regular, sans-serif',
                    letterSpacing: 0.3
                  }}
                >
                  {page.name}
                </Button>
              ))}
              <Button
                component={Link}
                to="/kontakt"
                variant="outlined"
                color="primary"
                sx={{
                  ml: 1,
                  whiteSpace: 'nowrap',
                  fontSize: { lg: 13, xl: 15 },
                  fontFamily: 'regular, sans-serif',
                  letterSpacing: 0.3,
                  marginRight: 2,
                }}
              >
                Termin vereinbaren
              </Button>
            </Box>
          </Grid>
        </Grid>

        {/* Mobile layout */}
        <Box
          sx={{
            display: { xs: 'flex', lg: 'none' },
            width: '100%',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 1,
          }}
        >
          <Link to="/" aria-label="Zur Startseite">
            <Box
              component="img"
              src="/Logo.png"
              alt="Therapie Tolk – Systemische Therapeutin in Lübeck"
              loading="eager"
              decoding="async"
              width={3431}
              height={1153}
              sx={{ width: 200, height: 'auto', display: 'block' }}
            />
          </Link>

          <IconButton
            size="large"
            onClick={isOpen ? handleCloseNavMenu : handleOpenNavMenu}
            aria-label={isOpen ? 'Navigation schließen' : 'Navigation öffnen'}
            aria-expanded={isOpen}
            aria-haspopup="true"
            sx={{ color: 'primary.main', marginRight: 2 }}
          >
            <MenuIcon sx={{ fontSize: '1.75rem' }} />
          </IconButton>

          <Menu
            anchorEl={anchorElNav}
            open={isOpen}
            onClose={handleCloseNavMenu}
            disableScrollLock
            sx={{
              '& .MuiPaper-root': {
                backgroundColor: '#ffffff',
                width: '100vw',
                maxWidth: '100vw',
                margin: 0,
                borderRadius: '0 0 12px 12px',
                left: '0 !important',
                right: 0,
                boxShadow: '0 8px 24px rgba(0,0,0,0.10)',
              },
            }}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            transformOrigin={{ vertical: 'top', horizontal: 'center' }}
            MenuListProps={{ 'aria-label': 'Hauptnavigation' }}
          >
            {MOBILE_PAGES.map((page, idx, arr) => (
              <MenuItem
                key={page.name}
                onClick={handleCloseNavMenu}
                component={Link}
                to={page.path}
                sx={{
                  justifyContent: 'center',
                  py: 1.75,
                  borderBottom: idx < arr.length - 1 ? '1px solid rgba(0,0,0,0.06)' : 'none',
                  '&:last-child': {
                    mt: 0.5,
                    mb: 0.5,
                  },
                }}
              >
                <Typography
                  textAlign="center"
                  sx={{
                    color: idx === arr.length - 1 ? 'primary.main' : 'text.primary',
                    fontSize: idx === arr.length - 1 ? '1rem' : '0.9rem',
                    fontFamily: idx === arr.length - 1 ? 'medium, sans-serif' : 'regular, sans-serif',
                    letterSpacing: 0.3,
                    fontWeight: idx === arr.length - 1 ? 500 : 400,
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
  );
}

export default Navbar;
