import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import { Link, NavLink } from 'react-router-dom';

import Shell from '../layout/Shell';
import { COACHING_HUB } from '../../site';
import { tokens } from '../../theme';

// Die Startseite ist auf dem Desktop über das Logo erreichbar und steht deshalb nur im mobilen Menü.
const NAV_PAGES = [
  { name: 'Über mich', path: '/uebermich' },
  { name: 'Leistungen', path: '/leistungen' },
  COACHING_HUB,
  { name: 'Kosten', path: '/preise' },
];
const MOBILE_PAGES = [{ name: 'Startseite', path: '/' }, ...NAV_PAGES];

const logoProps = {
  component: 'img',
  src: '/Logo.png',
  alt: 'Therapie Tolk – Systemische Therapeutin in Lübeck',
  loading: 'eager',
  decoding: 'async',
  width: 3431,
  height: 1153,
} as const;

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
    <AppBar position="sticky" sx={{ top: 0, zIndex: (theme) => theme.zIndex.drawer + 1 }}>
      <Shell
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          columnGap: 3,
          minHeight: { xs: 68, lg: 88 },
        }}
      >
        <Box component={Link} to="/" aria-label="Zur Startseite" sx={{ display: 'block', flexShrink: 0 }}>
          <Box {...logoProps} sx={{ width: { xs: 190, sm: 220, lg: 250 }, height: 'auto', display: 'block' }} />
        </Box>

        {/* Desktop */}
        <Box
          component="nav"
          aria-label="Hauptnavigation"
          sx={{ display: { xs: 'none', lg: 'flex' }, alignItems: 'center', columnGap: { lg: 3.5, xl: 4.5 } }}
        >
          {NAV_PAGES.map((page) => (
            <Box
              key={page.path}
              component={NavLink}
              to={page.path}
              sx={{
                position: 'relative',
                py: 1,
                fontFamily: 'regular, sans-serif',
                fontSize: '0.95rem',
                color: 'text.primary',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
                // Die grüne Linie zeigt die aktuelle Seite und wächst beim Überfahren aus der Mitte.
                '&::after': {
                  content: '""',
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: 2,
                  backgroundColor: tokens.green,
                  transform: 'scaleX(0)',
                  transition: 'transform 0.25s ease',
                },
                '&:hover::after, &[aria-current="page"]::after': { transform: 'scaleX(1)' },
              }}
            >
              {page.name}
            </Box>
          ))}
          <Button component={Link} to="/kontakt" variant="contained" color="primary" sx={{ whiteSpace: 'nowrap', py: '10px' }}>
            Termin vereinbaren
          </Button>
        </Box>

        {/* Mobil */}
        <Box sx={{ display: { xs: 'block', lg: 'none' } }}>
          <IconButton
            size="large"
            edge="end"
            onClick={isOpen ? handleCloseNavMenu : handleOpenNavMenu}
            aria-label={isOpen ? 'Navigation schließen' : 'Navigation öffnen'}
            aria-expanded={isOpen}
            aria-haspopup="true"
            sx={{ color: 'text.primary' }}
          >
            {isOpen ? <CloseIcon sx={{ fontSize: '1.75rem' }} /> : <MenuIcon sx={{ fontSize: '1.75rem' }} />}
          </IconButton>

          <Menu
            anchorEl={anchorElNav}
            open={isOpen}
            onClose={handleCloseNavMenu}
            disableScrollLock
            marginThreshold={0}
            sx={{
              '& .MuiPaper-root': {
                backgroundColor: '#ffffff',
                width: '100vw',
                maxWidth: '100vw',
                margin: 0,
                borderRadius: 0,
                left: '0 !important',
                right: 0,
                boxShadow: '0 24px 40px -24px rgba(44,44,44,0.35)',
                borderTop: `1px solid ${tokens.line}`,
              },
              '& .MuiList-root': { py: 1 },
            }}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            transformOrigin={{ vertical: 'top', horizontal: 'center' }}
            MenuListProps={{ 'aria-label': 'Hauptnavigation' }}
          >
            {MOBILE_PAGES.map((page) => (
              <MenuItem
                key={page.path}
                onClick={handleCloseNavMenu}
                component={NavLink}
                to={page.path}
                end
                sx={{
                  px: '20px',
                  py: 1.5,
                  fontFamily: tokens.serif,
                  fontSize: '1.4rem',
                  lineHeight: 1.25,
                  color: 'text.primary',
                  whiteSpace: 'normal',
                  borderBottom: `1px solid ${tokens.line}`,
                  '&[aria-current="page"]': { boxShadow: `inset 4px 0 0 ${tokens.green}` },
                }}
              >
                {page.name}
              </MenuItem>
            ))}
            <MenuItem
              onClick={handleCloseNavMenu}
              component={Link}
              to="/kontakt"
              sx={{ px: '20px', pt: 2.5, pb: 2, '&:hover': { backgroundColor: 'transparent' } }}
            >
              <Box
                component="span"
                sx={{
                  display: 'block',
                  width: '100%',
                  textAlign: 'center',
                  backgroundColor: tokens.green,
                  color: tokens.ink,
                  borderRadius: 999,
                  py: 1.5,
                  fontFamily: 'medium, sans-serif',
                  fontSize: '1rem',
                }}
              >
                Termin vereinbaren
              </Box>
            </MenuItem>
          </Menu>
        </Box>
      </Shell>
    </AppBar>
  );
}

export default Navbar;
