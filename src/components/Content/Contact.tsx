// no React import needed with react-jsx
import { Helmet } from 'react-helmet-async';
import { Box, Typography, Link as MuiLink } from '@mui/material';
import PageWrapper from '../layout/PageWrapper';
import PageHeader, { headerGap } from '../layout/PageHeader';
import Shell from '../layout/Shell';
import ResponsiveImage from '../common/ResponsiveImage';
import Print from '../common/Print';
import { P, sectionGridSx, sectionTitleSx, textLinkSx } from '../blocks/Blocks';
import { tokens } from '../../theme';
import AddressBlock from '../common/AddressBlock';
import ContactForm from '../forms/ContactForm';
import Seo from '../seo/Seo';
import { PRACTICE_ID, absoluteUrl } from '../../site';

const hoursSx = {
  fontFamily: tokens.serif,
  fontSize: '1.3rem',
  lineHeight: 1.3,
  color: 'text.primary',
} as const;

const helpLineSx = { color: 'text.primary', m: 0, mb: 0.75, '& a': { whiteSpace: 'nowrap' } } as const;

function MainContactFullWidth() {
  return (
    <>
      <Seo
        title="Kontakt & Termin | Therapie & Coaching Lübeck | Paulina Tolk"
        description="Termin für Therapie oder Coaching in Lübeck vereinbaren: per Formular, E-Mail oder Telefon. Praxis in der Beckergrube 2, Altstadt. Auch Online-Termine."
        path="/kontakt"
        image="/titelzwei.jpg"
        crumbs={[{ name: 'Kontakt', path: '/kontakt' }]}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: 'Kontakt und Terminvereinbarung',
            url: absoluteUrl('/kontakt'),
            mainEntity: { '@id': PRACTICE_ID },
          },
        ]}
      />
      <Helmet>
        <link
          rel="preload"
          as="image"
          href="/optimized/titelzwei-600.avif"
          imageSrcSet="/optimized/titelzwei-320.avif 320w, /optimized/titelzwei-600.avif 600w, /optimized/titelzwei-800.avif 800w, /optimized/titelzwei-1200.avif 1200w, /optimized/titelzwei-1600.avif 1600w"
          imageSizes="(max-width: 900px) 90vw, 440px"
          fetchPriority="high"
        />
      </Helmet>
      <PageWrapper>
        <Box component="article">
          <PageHeader
            title="Kontakt und Terminvereinbarung"
            lead="Schreiben Sie mir oder rufen Sie an, ob es um Therapie, Beratung oder Coaching geht. Der erste Kontakt ist unverbindlich, und Sie müssen Ihr Anliegen nicht ausformulieren. Ein paar Stichworte reichen für den Anfang."
            crumbs={[{ name: 'Kontakt', path: '/kontakt' }]}
            image={
              <Print
                name="titelzwei"
                dir="/optimized"
                alt="Paulina Tolk sitzt in einem Sessel, schreibt in ein Notizbuch und wirkt aufmerksam und freundlich. Im Hintergrund ist eine beige Wand mit einer grünen Pflanze zu sehen."
                sizes="(max-width: 900px) 90vw, 440px"
                aspectRatio="4 / 3"
                intrinsicWidth={1600}
                intrinsicHeight={1200}
                priority
                objectFit="cover"
                imgSx={{ objectPosition: '70% 50%' }}
                fallbackSrc="/titelzwei.jpg"
              />
            }
          />
          <Shell sx={{ pt: headerGap(true) }}>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 5fr) minmax(0, 7fr)' },
                columnGap: { md: 8, lg: 10 },
                rowGap: 6,
                alignItems: 'start',
              }}
            >
              <Box>
                <P>
                  Für dringende Anliegen halte ich kurzfristige Termine frei. Schreiben Sie in Ihrer Anfrage bitte dazu, dass es eilt, dann melde ich mich so schnell wie möglich.
                </P>
                <P>Telefonisch erreichen Sie mich während meiner Sprechzeiten:</P>
                <Box
                  component="ul"
                  role="list"
                  sx={{
                    listStyle: 'none',
                    p: 0,
                    mx: 0,
                    mt: 3,
                    mb: 3,
                    borderTop: `1px solid ${tokens.line}`,
                    '& li': { borderBottom: `1px solid ${tokens.line}`, py: 1.5 },
                  }}
                >
                  <Box component="li">
                    <Typography component="span" sx={hoursSx}>
                      Montag von 11:00–12:00 Uhr
                    </Typography>
                  </Box>
                  <Box component="li">
                    <Typography component="span" sx={hoursSx}>
                      Donnerstag von 11:00–12:00 Uhr
                    </Typography>
                  </Box>
                </Box>
                <P>
                  Außerhalb dieser Zeiten sprechen Sie mir gern auf die Mailbox oder schreiben Sie mir eine E-Mail. Ich melde mich zurück.
                </P>
                <P>Ich freue mich darauf, Sie kennenzulernen!</P>
                <Box sx={{ mt: 5, pt: 4, borderTop: `3px solid ${tokens.green}` }}>
                  <AddressBlock />
                </Box>
              </Box>

              {/* Das Formular liegt als weißes Blatt auf der Seite. */}
              <Box
                sx={{
                  backgroundColor: tokens.sheet,
                  px: { xs: 2.5, sm: 5, md: 6 },
                  py: { xs: 4, sm: 5, md: 6 },
                  boxShadow: '0 30px 60px -44px rgba(44,44,44,0.5)',
                }}
              >
                <ContactForm />
              </Box>
            </Box>

            <Box
              component="section"
              aria-labelledby="standort-heading"
              sx={{ ...sectionGridSx, mt: { xs: 7, md: 11 }, pt: { xs: 5, md: 8 }, borderTop: `1px solid ${tokens.line}` }}
            >
              <Typography variant="h6" component="h2" id="standort-heading" sx={sectionTitleSx}>
                So finden Sie die Praxis
              </Typography>
              <Box sx={{ minWidth: 0 }}>
                <Typography component="p" sx={{ m: 0, maxWidth: 680 }}>
                  Meine Praxis finden Sie an der Ecke Beckergrube / Breite Straße – direkt in der Nähe der Lübecker Fußgängerzone und des Stadttheaters. Sie erreichen mich im dritten Stock mit Ausblick auf die Marienkirche. Die Räumlichkeiten sind barrierearm: Sie überwinden lediglich fünf Stufen im Eingangsbereich, dann steht Ihnen ein Aufzug (rechts hinter der Glastür) zur Verfügung.
                </Typography>
                <MuiLink
                  href="https://www.google.de/maps/place/Beckergrube+2,+23552+L%C3%BCbeck/@53.8697364,10.684798,17z/data=!3m1!4b1!4m6!3m5!1s0x47b209581b127343:0xb81bac90197179cb!8m2!3d53.8697364!4d10.6873729!16s%2Fg%2F11bw3xn3lb?entry=ttu&g_ep=EgoyMDI1MDMyNS4xIKXMDSoASAFQAw%3D%3D"
                  underline="none"
                  target={'_blank'}
                  rel="noopener noreferrer"
                  sx={{ display: 'block', width: '100%', mt: 4 }}
                >
                  <ResponsiveImage
                    name="place"
                    dir="/optimized"
                    alt="Praxisstandort Karte – Beckergrube 2, Lübeck"
                    sizes="(max-width: 900px) 92vw, 760px"
                    fallbackSrc="/place.png"
                    imgProps={{ style: { width: '100%', maxWidth: '100%', height: 'auto', border: `1px solid ${tokens.line}` } }}
                  />
                </MuiLink>
              </Box>
            </Box>

            <Box
              component="section"
              aria-labelledby="notfall-heading"
              sx={{
                ...sectionGridSx,
                mt: { xs: 7, md: 11 },
                backgroundColor: tokens.sheet,
                borderLeft: `4px solid ${tokens.green}`,
                px: { xs: 2.5, sm: 5, md: 6 },
                py: { xs: 4, sm: 5, md: 6 },
              }}
            >
              <Typography variant="h6" component="h2" id="notfall-heading" sx={{ m: 0 }}>
                Wichtiger Hinweis bei akuten Krisen
              </Typography>
              <Box sx={{ minWidth: 0, maxWidth: 680 }}>
                <Typography component="p" sx={{ mt: 0, mb: 2.5 }}>
                  Bei akuter Selbst- oder Fremdgefährdung wenden Sie sich bitte sofort an den Notruf
                  <strong> 112</strong> oder die nächstgelegene psychiatrische Klinik. Folgende Anlaufstellen bieten
                  Hilfe rund um die Uhr:
                </Typography>
                <Typography component="p" sx={helpLineSx}>
                  Ärztlicher Bereitschaftsdienst: {' '}
                  <MuiLink href="tel:116117" sx={textLinkSx}>
                    116 117
                  </MuiLink>
                </Typography>
                <Typography component="p" sx={{ ...helpLineSx, display: 'flex', columnGap: 1.5, rowGap: 0.5, flexWrap: 'wrap' }}>
                  TelefonSeelsorge: {' '}
                  <MuiLink href="tel:08001110111" sx={textLinkSx}>
                    0800 111 0 111
                  </MuiLink>
                  <MuiLink href="tel:08001110222" sx={textLinkSx}>
                    0800 111 0 222
                  </MuiLink>
                </Typography>
                <Typography component="p" sx={helpLineSx}>
                  Website: {' '}
                  <MuiLink href="https://www.telefonseelsorge.de/" target="_blank" rel="noopener noreferrer" sx={textLinkSx}>
                    www.telefonseelsorge.de
                  </MuiLink>
                </Typography>
                <Typography component="p" sx={{ mt: 2.5, mb: 0 }}>
                  Die hier angebotene Therapie ersetzt keine akut-medizinische oder psychiatrische Behandlung.
                  Bitte suchen Sie in Notfällen unmittelbar Hilfe.
                </Typography>
              </Box>
            </Box>
          </Shell>
        </Box>
      </PageWrapper>
    </>
  );
}

export default MainContactFullWidth;