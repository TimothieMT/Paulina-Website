import { Helmet } from 'react-helmet-async';
import { Box, Typography } from '@mui/material';
import PageWrapper from '../layout/PageWrapper';
import PageHeader, { headerGap } from '../layout/PageHeader';
import Shell from '../layout/Shell';
import Print from '../common/Print';
import Seo from '../seo/Seo';
import { Bullets, Cta, P, Section, TextLink, sectionGridSx } from '../blocks/Blocks';
import { tokens } from '../../theme';
import { COACHING_HUB, PERSON_ID, PRACTICE_ID, SITE_URL, absoluteUrl } from '../../site';

const PATH = '/uebermich';

// Zwischenüberschriften innerhalb eines Abschnitts: dunkle Schrift, darüber eine feine Linie.
const subheadingSx = {
  fontFamily: 'medium, sans-serif',
  color: 'text.primary',
  mt: 3.5,
  mb: 1,
  pt: 3,
  borderTop: `1px solid ${tokens.line}`,
} as const;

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
          imageSizes="(max-width: 900px) 340px, 30vw"
          fetchPriority="high"
        />
      </Helmet>
      <PageWrapper>
        <Box component="article">
          <PageHeader
            title="Über mich"
            lead="Bereits in jungen Jahren verspürte ich den tiefen Wunsch, Psychologin zu werden. Menschen in schwierigen Lebenssituationen zu begleiten und ihnen zu helfen, neue Wege zu finden, erschien mir immer als sinnvolle Aufgabe."
            crumbs={[{ name: 'Über mich', path: PATH }]}
          />
          <Shell sx={{ pt: headerGap(false) }}>
            <Box sx={{ ...sectionGridSx, rowGap: 5, pb: { xs: 5, md: 8 } }}>
              {/* Das Porträt ragt auf großen Bildschirmen über die Papierkante in den Seitenkopf. */}
              <Box
                sx={{
                  position: { xs: 'relative', md: 'sticky' },
                  top: { md: 120 },
                  zIndex: 2,
                  alignSelf: 'start',
                  mt: { xs: -11, md: -14 },
                  width: '100%',
                  maxWidth: { xs: 340, md: 'none' },
                }}
              >
                <Print
                  name="uebermich"
                  dir="/optimized"
                  alt="Paulina Tolk mit langen blonden Haaren und Brille sitzt an einem Holztisch, stützt nachdenklich ihr Kinn mit der Hand und schaut direkt in die Kamera. Im Hintergrund sind eine beige Wand und Pflanzen erkennbar."
                  sizes="(max-width: 900px) 340px, 30vw"
                  fallbackSrc="/uebermich.jpg"
                  priority
                  aspectRatio="1 / 1"
                  intrinsicWidth={800}
                  intrinsicHeight={800}
                />
              </Box>
              <Box sx={{ minWidth: 0, maxWidth: 680 }}>
                <P>
                  Durch den Verlust meiner Sehkraft habe ich selbst erfahren, wie sehr man an den Herausforderungen des
                  Lebens wachsen kann, und auch, welche Kehrseiten sie haben. Gerade in Krisen stecken oft die größten
                  Erkenntnisse und Entwicklungsschritte. Diese Erfahrung hat meinen Berufswunsch gefestigt und ihn zu
                  einer inneren Berufung werden lassen.
                </P>
                <P>
                  Heute, viele Jahre später, arbeite ich als Psychologin und begleite Menschen durch Veränderungen. Mein
                  Fachwissen ist breit und wissenschaftlich fundiert. Genauso wichtig ist mir, wie ich Ihnen begegne:
                  ehrlich, wohlwollend und mit dem ernsthaften Wunsch, Sie zu verstehen. Ohne dieses Vertrauen hilft die
                  beste Methode wenig.
                </P>
                <P>
                  In meiner Arbeit verbinde ich systemische Therapie mit Methoden aus der Verhaltenstherapie, der
                  Hypnotherapie und der Ego-State-Therapie, also der Arbeit mit inneren Anteilen. Was davon zum Einsatz
                  kommt, hängt von Ihrem Anliegen ab. Mal hilft ein Gespräch, mal eine Achtsamkeitsübung, mal ein
                  inneres Bild und manchmal schlicht die Erklärung, was in Körper und Kopf gerade vor sich geht. Am Ende
                  sollen Schritte stehen, die Sie in Ihrem Alltag gehen können und die Ihnen das Gefühl zurückgeben,
                  selbst etwas bewirken zu können.
                </P>
                <P>
                  Ich begegne Ihnen auf Augenhöhe. Meine eigene Lebensgeschichte hat mich gelehrt, Barrieren ernst zu
                  nehmen und nach Möglichkeiten zu suchen. Deshalb ist meine Praxis barrierearm, und deshalb richte ich
                  die Zusammenarbeit nach Ihnen aus. Wir vereinbaren klare Ziele und prüfen regelmäßig gemeinsam, ob wir
                  ihnen näherkommen.
                </P>
                <P>
                  Neben <TextLink to="/leistungen">Therapie und Beratung</TextLink> biete ich{' '}
                  <TextLink to={COACHING_HUB.path}>{COACHING_HUB.name}</TextLink> an, für Menschen, die ohne akute
                  Belastung an sich und ihren Zielen arbeiten möchten.
                </P>
              </Box>
            </Box>

            <Box sx={{ borderTop: `1px solid ${tokens.line}`, pt: { xs: 5, md: 8 } }}>
              <Section title="Studium und Weiterbildungen">
                <P>Psychologie habe ich im Bachelor und im Master an der Freien Universität Berlin studiert.</P>
                <P>
                  Danach habe ich mich als klinische Psychologin in mehreren therapeutischen Verfahren weitergebildet:
                </P>

                <Typography component="h3" sx={subheadingSx}>
                  Systemische Therapie
                </Typography>
                <P>
                  Die Arbeit mit Einzelpersonen sowie mit Paaren und Familien, auch mit mehreren Personen im Raum. Im
                  Mittelpunkt stehen die Beziehungen und das, was zwischen den Beteiligten passiert.
                </P>

                <Typography component="h3" sx={subheadingSx}>
                  Hypnose
                </Typography>
                <P>
                  Der Einsatz von Trance und Suggestion, um therapeutische Prozesse zu unterstützen. Mehr dazu auf der
                  Seite <TextLink to="/hypnose-luebeck">Hypnose</TextLink>.
                </P>

                <Typography component="h3" sx={subheadingSx}>
                  Teilearbeit
                </Typography>
                <P>
                  Die Arbeit mit unterschiedlichen Persönlichkeitsanteilen und inneren Zuständen, zum Beispiel dem Teil,
                  der etwas verändern will, und dem Teil, der lieber alles beim Alten lässt.
                </P>
              </Section>

              <Section title="Qualifikationen im Überblick">
                <Typography component="h3" sx={{ ...subheadingSx, mt: 0, pt: 0, borderTop: 0 }}>
                  Akademische Ausbildung
                </Typography>
                <Bullets
                  items={[
                    'Master of Science in Klinischer Psychologie und Gesundheitspsychologie, Freie Universität Berlin',
                    'Bachelor of Science in Psychologie, Freie Universität Berlin',
                  ]}
                />

                <Typography component="h3" sx={subheadingSx}>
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

                <Typography component="h3" sx={subheadingSx}>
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
              </Section>
            </Box>

            <Cta
              title="Lernen wir uns kennen"
              text="Ob wir zueinander passen, merken Sie am besten im Gespräch. Schreiben Sie mir oder rufen Sie an."
            />
          </Shell>
        </Box>
      </PageWrapper>
    </>
  );
};

export default Vita;
