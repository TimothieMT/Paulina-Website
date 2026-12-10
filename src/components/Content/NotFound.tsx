import { Box, Button, Stack, Typography } from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import PageWrapper from '../layout/PageWrapper';
import Seo from '../seo/Seo';

const NotFound = () => {
  const { pathname } = useLocation();
  return (
    <>
      <Seo
        title="Seite nicht gefunden | Paulina Tolk"
        description="Diese Seite gibt es nicht oder nicht mehr."
        path={pathname}
        noindex
      />
      <PageWrapper maxWidth="lg">
        <Box sx={{ textAlign: 'center', py: { xs: 6, md: 10 } }}>
          <Typography variant="h4" component="h1" gutterBottom>
            Diese Seite gibt es nicht
          </Typography>
          <Typography component="p">
            Vielleicht hat sich die Adresse geändert oder ein Link war fehlerhaft. Von hier aus kommen Sie weiter:
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center" sx={{ mt: 4 }}>
            <Button component={RouterLink} to="/" variant="contained" color="primary">
              Zur Startseite
            </Button>
            <Button component={RouterLink} to="/leistungen" variant="outlined" color="primary">
              Leistungen ansehen
            </Button>
          </Stack>
        </Box>
      </PageWrapper>
    </>
  );
};

export default NotFound;
