import { Helmet } from 'react-helmet-async';
import { Box, Divider, Typography } from '@mui/material';
import PageWrapper from '../layout/PageWrapper';
import ResponsiveImage from '../common/ResponsiveImage';
import Grid from '@mui/material/Grid2';
import Seo from '../seo/Seo';
import { Bullets, Cta, TextLink } from '../blocks/Blocks';
import { COACHING_HUB, PERSON_ID, PRACTICE_ID, SITE_URL, absoluteUrl } from '../../site';

const PATH = '/uebermich';

const subheadingSx = { mt: 3, mb: 1, color: '#85ab7f !important' };

const Vita = () => {
  return (
    <>
      <Seo
        title="Über mich | Paulina Tolk, Systemische Therapeutin in Lübeck"
        description="Paulina Tolk, Psychologin (M.Sc.) und Systemische Therapeutin in Lübeck: Werdegang, Qualifikationen und was mir in der Arbeit mit Menschen wichtig ist."
        path={PATH}
        image="/uebermich.jpg"
        ogType="profile"
        crumbs={[{ name: 'Über mich', path: PATH }]}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Person',
            '@id': PERSON_ID,
            name: 'Paulina Tolk',
            jobTitle: 'Systemische Therapeutin und Beraterin',
            url: absoluteUrl(PATH),
            image: `${SITE_URL}/uebermich.jpg`,
            worksFor: { '@id': PRACTICE_ID },
            alumniOf: { '@type': 'CollegeOrUniversity', name: 'Freie Universität Berlin' },
            knowsAbout: [
              'Systemische Therapie',
              'Paartherapie',
              'Familientherapie',
              'Sexualtherapie',
              'Klinische Hypnose',
              'Ego-State-Therapie',
              'Persönlichkeitsentwicklung',
              'Coaching',
            ],
            hasCredential: [
              { '@type': 'EducationalOccupationalCredential', credentialCategory: 'M.Sc. Psych.' },
              { '@type': 'EducationalOccupationalCredential', credentialCategory: 'HP Psych.' },
            ],
          },
        ]}
      />
      <Helmet>
        <link
          rel="preload"
          as="image"
          href="/optimized/uebermich-320.avif"
          imageSrcSet="/optimized/uebermich-320.avif 320w, /optimized/uebermich-600.avif 600w, /optimized/uebermich-800.avif 800w, /optimized/uebermich-1200.avif 1200w, /optimized/uebermich-1600.avif 1600w"
          imageSizes="(max-width: 600px) 38vw, (max-width: 1200px) 32vw, 22vw"
          fetchPriority="high"
        />
      </Helmet>
      <PageWrapper maxWidth="xl">
        <Box
          component="article"
          sx={{
            textAlign: 'left',
            backgroundColor: (t) => t.palette.background.default,
            width: '90%',
            p: { xs: 2, sm: 4 },
          }}
        >
          <Grid container spacing={4} alignItems="stretch">
            <Grid size={{ xs: 12, md: 5 }}>
              <Box sx={{ backgroundColor: (t) => t.palette.background.default, boxShadow: 'none', p: 0, width: '100%', height: '100%' }}>
                <ResponsiveImage
                  name="uebermich"
                  dir="/optimized"
                  alt="Paulina Tolk mit langen blonden Haaren und Brille sitzt an einem Holztisch, stützt nachdenklich ihr Kinn mit der Hand und schaut direkt in die Kamera. Im Hintergrund sind eine beige Wand und Pflanzen erkennbar."
                  sizes="(max-width: 600px) 40vw, (max-width: 1200px) 32vw, 26vw"
                  fallbackSrc="/uebermich.jpg"
                  priority
                  aspectRatio="1 / 1"
                  intrinsicWidth={800}
                  intrinsicHeight={800}
                  containerSx={{ height: '100%' }}
                  imgSx={{ height: '100%' }}
                />
              </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 7 }}>
              <Typography variant="h4" component="h1" gutterBottom>
                Über mich
              </Typography>

              <Typography component="p" sx={{ mt: 2 }}>
                Bereits in jungen Jahren verspürte ich den tiefen Wunsch, Psychologin zu werden. Menschen in
                schwierigen Lebenssituationen zu begleiten und ihnen zu helfen, neue Wege zu finden, erschien mir
                immer als sinnvolle Aufgabe.
              </Typography>
              <Typography component="p" sx={{ mt: 2 }}>
                Durch den Verlust meiner Sehkraft habe ich selbst erfahren, wie sehr man an den Herausforderungen des
                Lebens wachsen kann, und auch, welche Kehrseiten sie haben. Gerade in Krisen stecken oft die größten
                Erkenntnisse und Entwicklungsschritte. Diese Erfahrung hat meinen Berufswunsch gefestigt und ihn zu
                einer inneren Berufung werden lassen.
              </Typography>
              <Typography component="p" sx={{ mt: 2 }}>
                Heute, viele Jahre später, arbeite ich als Psychologin und begleite Menschen durch Veränderungen. Mein
                Fachwissen ist breit und wissenschaftlich fundiert. Genauso wichtig ist mir, wie ich Ihnen begegne:
                ehrlich, wohlwollend und mit dem ernsthaften Wunsch, Sie zu verstehen. Ohne dieses Vertrauen hilft die
                beste Methode wenig.
              </Typography>
              <Typography component="p" sx={{ mt: 2 }}>
                In meiner Arbeit verbinde ich systemische Therapie mit Methoden aus der Verhaltenstherapie, der
                Hypnotherapie und der Ego-State-Therapie, also der Arbeit mit inneren Anteilen. Was davon zum Einsatz
                kommt, hängt von Ihrem Anliegen ab. Mal hilft ein Gespräch, mal eine Achtsamkeitsübung, mal ein
                inneres Bild und manchmal schlicht die Erklärung, was in Körper und Kopf gerade vor sich geht. Am Ende
                sollen Schritte stehen, die Sie in Ihrem Alltag gehen können und die Ihnen das Gefühl zurückgeben,
                selbst etwas bewirken zu können.
              </Typography>
              <Typography component="p" sx={{ mt: 2 }}>
                Ich begegne Ihnen auf Augenhöhe. Meine eigene Lebensgeschichte hat mich gelehrt, Barrieren ernst zu
                nehmen und nach Möglichkeiten zu suchen. Deshalb ist meine Praxis barrierearm, und deshalb richte ich
                die Zusammenarbeit nach Ihnen aus. Wir vereinbaren klare Ziele und prüfen regelmäßig gemeinsam, ob wir
                ihnen näherkommen.
              </Typography>
              <Typography component="p" sx={{ mt: 2 }}>
                Neben <TextLink to="/leistungen">Therapie und Beratung</TextLink> biete ich{' '}
                <TextLink to={COACHING_HUB.path}>{COACHING_HUB.name}</TextLink> an, für Menschen, die ohne akute
                Belastung an sich und ihren Zielen arbeiten möchten.
              </Typography>
            </Grid>
          </Grid>

          <Divider sx={{ mt: 8, mb: 4 }} />

          <Box component="section">
            <Typography variant="h4" component="h2" gutterBottom>
              Studium und Weiterbildungen
            </Typography>
            <Typography component="p" sx={{ mt: 1 }}>
              Psychologie habe ich im Bachelor und im Master an der Freien Universität Berlin studiert.
            </Typography>
            <Typography component="p" sx={{ mt: 1 }}>
              Danach habe ich mich als klinische Psychologin in mehreren therapeutischen Verfahren weitergebildet:
            </Typography>

            <Typography component="h3" sx={{ mt: 2, color: '#85ab7f' }}>
              Systemische Therapie
            </Typography>
            <Typography component="p" sx={{ m: 0, mt: 0.5 }}>
              Die Arbeit mit Einzelpersonen sowie mit Paaren und Familien, auch mit mehreren Personen im Raum. Im
              Mittelpunkt stehen die Beziehungen und das, was zwischen den Beteiligten passiert.
            </Typography>

            <Typography component="h3" sx={{ mt: 2, color: '#85ab7f' }}>
              Hypnose
            </Typography>
            <Typography component="p" sx={{ m: 0, mt: 0.5 }}>
              Der Einsatz von Trance und Suggestion, um therapeutische Prozesse zu unterstützen. Mehr dazu auf der
              Seite <TextLink to="/hypnose-luebeck">Hypnose</TextLink>.
            </Typography>

            <Typography component="h3" sx={{ mt: 2, color: '#85ab7f' }}>
              Teilearbeit
            </Typography>
            <Typography component="p" sx={{ m: 0, mt: 0.5 }}>
              Die Arbeit mit unterschiedlichen Persönlichkeitsanteilen und inneren Zuständen, zum Beispiel dem Teil,
              der etwas verändern will, und dem Teil, der lieber alles beim Alten lässt.
            </Typography>
          </Box>

          <Box component="section" sx={{ mt: 6 }}>
            <Typography variant="h4" component="h2" gutterBottom>
              Qualifikationen im Überblick
            </Typography>
            <Typography variant="subtitle1" component="h3" sx={{ ...subheadingSx, mt: 2 }}>
              Akademische Ausbildung
            </Typography>
            <Bullets
              items={[
                'Master of Science in Klinischer Psychologie und Gesundheitspsychologie, Freie Universität Berlin',
                'Bachelor of Science in Psychologie, Freie Universität Berlin',
              ]}
            />

            <Typography variant="subtitle1" component="h3" sx={subheadingSx}>
              Therapeutische Weiterbildungen
            </Typography>
            <Bullets
              items={[
                'Systemische Therapie',
                'Familientherapie, Paartherapie und Sexualtherapie',
                'Klinische Hypnose / Hypnotherapie (M.E.G.)',
                'Ego-State-Therapie',
                'Systemische Beratung in der Sozialen Arbeit',
              ]}
            />

            <Typography variant="subtitle1" component="h3" sx={subheadingSx}>
              Schwerpunkte und Arbeitsweise
            </Typography>
            <Bullets
              items={[
                'Einzel-, Paar- und Familienberatung',
                'Arbeit mit Persönlichkeitsanteilen (Teilearbeit, Ego-State)',
                'Ressourcen- und lösungsorientierte Interventionen',
                'Emotionsfokussierte und achtsamkeitsbasierte Elemente',
                'Trance- und Imaginationstechniken',
                'Psychoedukation und Skills-Training',
                'Persönlichkeitsentwicklung und Coaching',
              ]}
            />
          </Box>

          <Cta
            title="Lernen wir uns kennen"
            text="Ob wir zueinander passen, merken Sie am besten im Gespräch. Schreiben Sie mir oder rufen Sie an."
          />
        </Box>
      </PageWrapper>
    </>
  );
};

export default Vita;
