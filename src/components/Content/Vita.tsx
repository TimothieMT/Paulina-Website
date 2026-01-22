import { Helmet } from 'react-helmet';
import { Box, Divider, Typography } from '@mui/material';
import PageWrapper from '../layout/PageWrapper';
import ResponsiveImage from '../common/ResponsiveImage';
import Grid from '@mui/material/Grid2';

const Vita = () => {
  return (
    <>
      <Helmet>
        <title>Über mich – Mein Werdegang & Qualifikationen | Systemische Therapeutin und Beraterin in Lübeck</title>
        <meta
          name="description"
          content="Über mich: Psychotherapeutin in Lübeck – Qualifikationen, Werdegang und Ansatz der systemischen Therapie. Persönlicher Einblick in meine Arbeit."
        />
        <meta name="robots" content="index,follow" />
        <meta name="keywords" content="Psychotherapeutin Lübeck, Systemische Therapeutin Lübeck, Psychotherapie Schleswig-Holstein" />
        <meta property="og:title" content="Über mich – Psychotherapeutin in Lübeck" />
        <meta property="og:description" content="Qualifikationen und Werdegang – Systemische Therapie in Lübeck." />
        <meta property="og:type" content="profile" />
        <meta property="og:url" content="https://www.therapie-tolk.de/aboutme" />
        <meta property="og:image" content="https://www.therapie-tolk.de/uebermich.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Über mich – Psychotherapeutin in Lübeck" />
        <meta name="twitter:description" content="Systemische Therapie – Qualifikationen und persönlicher Ansatz." />
        <meta name="twitter:image" content="https://www.therapie-tolk.de/uebermich.jpg" />
        <link rel="canonical" href="https://www.therapie-tolk.de/aboutme" />
        <link
          rel="preload"
          as="image"
          href="/optimized/uebermich-320.avif"
          imageSrcSet="/optimized/uebermich-320.avif 320w, /optimized/uebermich-600.avif 600w, /optimized/uebermich-800.avif 800w, /optimized/uebermich-1200.avif 1200w, /optimized/uebermich-1600.avif 1600w"
          imageSizes="(max-width: 600px) 38vw, (max-width: 1200px) 32vw, 22vw"
          fetchPriority="high"
        />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'Paulina Tolk',
            jobTitle: 'Systemische Therapeutin und Beraterin',
            url: 'https://www.therapie-tolk.de/aboutme',
            image: 'https://www.therapie-tolk.de/optimized/uebermich-800.avif',
            hasCredential: [
              {
                '@type': 'EducationalOccupationalCredential',
                credentialCategory: 'M.Sc. Psych.'
              },
              {
                '@type': 'EducationalOccupationalCredential',
                credentialCategory: 'HP Psych.'
              }
            ]
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://www.therapie-tolk.de/' },
              { '@type': 'ListItem', position: 2, name: 'Über mich', item: 'https://www.therapie-tolk.de/aboutme' }
            ]
          })}
        </script>
      </Helmet>
      <PageWrapper maxWidth="xl">
        <Box component="article" sx={{
          textAlign: 'left',
          backgroundColor: (t) => t.palette.background.default,
          width: '90%',
          p: { xs: 2, sm: 4 },
        }}>
          <Grid container spacing={4} alignItems="stretch">
            <Grid size={{ xs: 12, md: 5 }}>
              <Box sx={{ backgroundColor: (t) => t.palette.background.default, boxShadow: 'none', p: 0, width: '100%', height: '100%' }}>
                <ResponsiveImage
                  name="uebermich"
                  dir="/optimized"
                  alt="Eine Frau mit langen blonden Haaren und Brille sitzt an einem Holztisch, stützt nachdenklich ihr Kinn mit der Hand und schaut direkt in die Kamera. Im Hintergrund sind eine beige Wand und Pflanzen erkennbar."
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
              <header>
                <Typography variant="h4" component="h1" gutterBottom>
                  Über mich
                </Typography>
              </header>

              <section>
                <Typography component="p" sx={{ mt: 2 }}>
                  Bereits in jungen Jahren verspürte ich den tiefen Wunsch, Psychologin zu werden. Menschen in schwierigen Lebenssituationen zu begleiten und ihnen dabei zu helfen, neue Perspektiven und Wege zu finden, erschien mir stets als eine sinnstiftende und nachhaltige Aufgabe.
                </Typography>
                <Typography component="p" sx={{ mt: 2 }}>
                  Durch den Verlust meiner Sehkraft durfte ich selbst erfahren, wie sehr man an den Herausforderungen des Lebens wachsen kann und welche Kehrseite diese mit sich bringen und dass gerade durch Krisen oftmals die größten Erkenntnisse und Entwicklungsschritte stattfinden können. Diese persönliche Erfahrung hat meinen Berufswunsch nicht nur gefestigt, sondern ihn zu einer inneren Berufung werden lassen.
                </Typography>
                <Typography component="p" sx={{ mt: 2 }}>
                  Heute, viele Jahre später, arbeite ich als Psychologin mit einer Expertise, die Veränderungsprozesse begleitet, Menschen in ihrem persönlichen Wachstum stärkt, Impulse setzt und ihnen hilft, neuen Handlungsspielraum zu gewinnen. Neben einer fachlich breit gefächerten Expertise mit wissenschaftlicher Evidenz lege ich besonderen Wert auf Authentizität, Wohlwollen, Empathie und echtes Verständnis, Eigenschaften, die für mich die Basis einer vertrauensvollen und heilsamen Zusammenarbeit bilden.
                </Typography>
                <Typography component="p" sx={{ mt: 2 }}>
                  In meiner Arbeit verbinde ich Methoden der Verhaltenstherapie mit systemischen, hypnotherapeutischen und ego-state-orientierten Ansätzen. Je nach Anliegen nutze ich ressourcen- und lösungsorientierte Interventionen, imaginative Verfahren, achtsamkeitsbasierte Elemente sowie Psychoedukation und Skills-Training. Ziel ist es, gemeinsam konkrete und alltagsnahe Schritte zu entwickeln, die nachhaltig wirken und Ihre Selbstwirksamkeit stärken.
                </Typography>
                <Typography component="p" sx={{ mt: 2 }}>
                  Mir ist eine Begegnung auf Augenhöhe wichtig: wertschätzend, transparent und strukturiert. Meine eigene Lebensgeschichte lehrt mich, Barrieren ernst zu nehmen und Möglichkeiten zu schaffen. So gestalte ich die Zusammenarbeit barrierearm, flexibel und individuell – mit klaren Zielvereinbarungen und regelmäßigen Auswertungen des therapeutischen Fortschritts.
                </Typography>
              </section>
            </Grid>
          </Grid>

          <Divider sx={{ mt: 8, mb: 2 }} />


          <Grid size={{ xs: 12, md: 7 }}>
            <header>
              <Typography variant="h4" component="h1" gutterBottom>
                Weiterbildungen & Zusatzausbildungen
              </Typography>
            </header>
            <section>
              <Typography component="p" sx={{ mt: 1 }}>
                Ich habe sowohl im Bachelor- als auch im Masterstudium Psychologie an der Elite Universität FU Berlin studiert.
              </Typography>
              <Typography component="p" sx={{ mt: 1 }}>
                Um meine fachliche Kompetenz als klinische Psychologin zu erweitern und meinen persönlichen Ansatz zu vertiefen, habe ich mich in verschiedenen therapeutischen Methoden weitergebildet:
              </Typography>
              <Typography component="h4" marginTop={2} color='#85ab7f' >
                Systemische Therapie
              </Typography>
              <Typography component="p" sx={{ m: 0, mt: 0.5 }}>
                mit Fokus auf Einzelpersonen sowie auf die Dynamik in Familien- und Paarbeziehungen, auch im Mehrpersonensetting.
              </Typography>

              <Typography component="h4" marginTop={2} color='#85ab7f' >
                Hypnose
              </Typography>
              <Typography component="p" sx={{ m: 0, mt: 0.5 }}>
                Einsatz von Trance, Suggestion und Interaktion, um therapeutische Prozesse zu unterstützen.
              </Typography>

              <Typography component="h4" marginTop={2} color='#85ab7f' >
                Teilearbeit
              </Typography>
              <Typography component="p" sx={{ m: 0, mt: 0.5 }}>
                die Arbeit mit unterschiedlichen Persönlichkeitsanteilen und inneren Zuständen.
              </Typography>
            </section>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }} sx={{ mt: 6 }}>
            <header>
              <Typography variant="h4" component="h1" gutterBottom>Qualifikationen im Überblick</Typography>
            </header>
            <Typography variant="subtitle1" component="h3" sx={{ mt: 2, mb: 1, color: '#85ab7f !important' }}>
              Akademische Ausbildung
            </Typography>
            <Box component="ul" sx={{ pl: 3, m: 0, listStyleType: 'none' }}>
              <Typography component="li" sx={{ mt: 0.5 }}>Master of Science in Klinischer- und Gesundheitspsychologie, Freie Universität Berlin</Typography>
              <Typography component="li" sx={{ mt: 0.5 }}>Bachelor of Science in Psychologie, Freie Universität Berlin</Typography>
            </Box>

            <Typography variant="subtitle1" component="h3" sx={{ mt: 3, mb: 1, color: '#85ab7f !important' }}>
              Therapeutische Weiterbildungen
            </Typography>
            <Box component="ul" sx={{ pl: 3, m: 0, listStyleType: 'none' }}>
              <Typography component="li" sx={{ mt: 0.5 }}>Systemische Therapie</Typography>
              <Typography component="li" sx={{ mt: 0.5 }}>Familientherapie, Paartherapie und Sexualtherpie</Typography>
              <Typography component="li" sx={{ mt: 0.5 }}>Klinische Hypnose / Hypnotherapie (M.E.G.)</Typography>
              <Typography component="li" sx={{ mt: 0.5 }}>Ego-State-Therapie</Typography>
              <Typography component="li" sx={{ mt: 0.5 }}>Systemische Beratung in der Sozialen Arbeit</Typography>
            </Box>

            <Typography variant="subtitle1" component="h3" sx={{ mt: 3, mb: 1, color: '#85ab7f !important' }}>
              Schwerpunkte & Arbeitsweise
            </Typography>
            <Box component="ul" sx={{ pl: 3, m: 0, listStyleType: 'none' }}>
              <Typography component="li" sx={{ mt: 0.5 }}>Einzel-, Paar- und Familienberatung</Typography>
              <Typography component="li" sx={{ mt: 0.5 }}>Arbeit mit Persönlichkeitsanteilen (Teilearbeit, Ego-State)</Typography>
              <Typography component="li" sx={{ mt: 0.5 }}>Ressourcen- und lösungsorientierte Interventionen</Typography>
              <Typography component="li" sx={{ mt: 0.5 }}>Emotionsfokussierte und achtsamkeitsbasierte Elemente</Typography>
              <Typography component="li" sx={{ mt: 0.5 }}>Trance- und Imaginationstechniken</Typography>
              <Typography component="li" sx={{ mt: 0.5 }}>Psychoedukation und Skills-Training</Typography>
            </Box>
          </Grid>
        </Box>
      </PageWrapper>
    </>
  );
};

export default Vita;