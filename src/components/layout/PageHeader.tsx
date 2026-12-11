import { PropsWithChildren, ReactNode } from 'react';
import { Box, Link as MuiLink, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import Shell from './Shell';
import PaperEdge from './PaperEdge';
import type { Crumb } from '../seo/Seo';
import { tokens } from '../../theme';

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  const trail: Crumb[] = [{ name: 'Startseite', path: '/' }, ...crumbs];
  return (
    <Box component="nav" aria-label="Brotkrumen">
      <Box
        component="ol"
        role="list"
        sx={{ listStyle: 'none', display: 'flex', flexWrap: 'wrap', columnGap: 1, rowGap: 0.5, m: 0, p: 0 }}
      >
        {trail.map((c, i) => {
          const last = i === trail.length - 1;
          return (
            <Typography key={c.path} component="li" variant="body2" sx={{ display: 'flex', columnGap: 1, fontSize: '0.875rem' }}>
              {last ? (
                <Box component="span" aria-current="page" sx={{ color: 'text.primary' }}>
                  {c.name}
                </Box>
              ) : (
                <>
                  <MuiLink component={RouterLink} to={c.path} underline="hover" color="inherit">
                    {c.name}
                  </MuiLink>
                  <span aria-hidden="true">›</span>
                </>
              )}
            </Typography>
          );
        })}
      </Box>
    </Box>
  );
}

export interface PageHeaderProps {
  title: ReactNode;
  lead?: ReactNode;
  crumbs?: Crumb[];
  /** Bild rechts neben dem Titel. Es ragt über die Papierkante in den Inhalt hinein. */
  image?: ReactNode;
  /** `h1` ist die große Fassung für die Startseite. */
  titleVariant?: 'h1' | 'h4';
  titleId?: string;
}

/**
 * Seitenkopf: hellgrüne Fläche mit Titel und Einleitung, unten schließt eine gerissene Papierkante ab.
 * Folgt ein Bild, braucht der Inhalt darunter mehr Abstand nach oben (siehe `headerGap`).
 */
export default function PageHeader({
  title,
  lead,
  crumbs,
  image,
  titleVariant = 'h4',
  titleId,
  children,
}: PropsWithChildren<PageHeaderProps>) {
  return (
    <Box component="header" sx={{ position: 'relative', backgroundColor: tokens.wash }}>
      <Shell sx={{ pt: { xs: 3, md: 4 }, pb: image ? 0 : { xs: 8, md: 11 } }}>
        {crumbs && <Breadcrumbs crumbs={crumbs} />}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: image ? { xs: '1fr', md: 'minmax(0, 7fr) minmax(0, 5fr)' } : '1fr',
            columnGap: { md: 8, lg: 10 },
            rowGap: { xs: 5, md: 0 },
            alignItems: 'center',
            mt: crumbs ? { xs: 4, md: 6 } : { xs: 2, md: 4 },
          }}
        >
          <Box className="tt-rise" sx={{ maxWidth: 780, pb: image ? { xs: 0, md: 11 } : 0 }}>
            <Typography variant={titleVariant} component="h1" id={titleId} sx={{ m: 0 }}>
              {title}
            </Typography>
            {lead && (
              <Typography variant="subtitle1" component="p" sx={{ mt: { xs: 2.5, md: 3.5 }, mb: 0, maxWidth: '58ch' }}>
                {lead}
              </Typography>
            )}
            {children}
          </Box>
          {image && (
            <Box className="tt-rise-late" sx={{ position: 'relative', zIndex: 2, mb: { xs: -6, md: -9 } }}>
              {image}
            </Box>
          )}
        </Box>
      </Shell>
      <PaperEdge />
    </Box>
  );
}

/** Abstand des Inhalts unter dem Seitenkopf, mit und ohne überstehendes Bild. */
export const headerGap = (withImage: boolean) =>
  withImage ? { xs: 12, md: 15 } : { xs: 6, md: 9 };
