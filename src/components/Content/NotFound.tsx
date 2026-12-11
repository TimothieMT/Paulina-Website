import { Button, Stack } from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import PageWrapper from '../layout/PageWrapper';
import PageHeader from '../layout/PageHeader';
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
      <PageWrapper>
        <PageHeader
          title="Diese Seite gibt es nicht"
          lead="Vielleicht hat sich die Adresse geändert oder ein Link war fehlerhaft. Von hier aus kommen Sie weiter:"
        >
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 4 }}>
            <Button component={RouterLink} to="/" variant="contained" color="primary">
              Zur Startseite
            </Button>
            <Button component={RouterLink} to="/leistungen" variant="outlined" color="primary">
              Leistungen ansehen
            </Button>
          </Stack>
        </PageHeader>
      </PageWrapper>
    </>
  );
};

export default NotFound;
