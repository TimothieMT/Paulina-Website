import { Helmet } from 'react-helmet-async';
import { Box, Button, Typography } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { Link as RouterLink } from 'react-router-dom';
import PageWrapper from '../layout/PageWrapper';
import ServiceCard from '../cards/ServiceCard';
import Seo from '../seo/Seo';
import { COACHING_HUB, absoluteUrl } from '../../site';

interface ServiceEntry {
  title: string;
  description: string;
  image: string;
  link: string;
}

const therapy: ServiceEntry[] = [
  {
    title: 'Systemische Therapie',
    description:
      'Wenn Sie sich überfordert fühlen, immer wieder in dieselben Konflikte geraten oder sich nach einer Trennung neu sortieren müssen. Wir schauen auf die Zusammenhänge und suchen Schritte, die in Ihren Alltag passen.',
    image: '/psychotherapie.jpg',
    link: '/systemische-therapie-luebeck',
  },
  {
    title: 'Angst & innere Unruhe',
    description:
      'Grübeln, Herzklopfen, schlechter Schlaf oder Situationen, die Sie inzwischen meiden. Wir klären, was die Angst auslöst und was sie am Leben hält, und üben, wie Körper und Kopf wieder zur Ruhe kommen.',
    image: '/angstbewältigung.jpg',
    link: '/angst-innere-unruhe-luebeck',
  },
  {
    title: 'Paartherapie & Paarberatung',
    description:
      'Für Paare, die sich im Streit verhaken, kaum noch reden oder vor einer großen Entscheidung stehen. Ich moderiere, bremse, wenn es hitzig wird, und achte darauf, dass beide zu Wort kommen.',
    image: '/couple.jpg',
    link: '/paartherapie-luebeck',
  },
  {
    title: 'Sexualtherapie',
    description:
      'Unterschiedliche Lust, Leistungsdruck, Schmerzen oder Scham: Über Sexualität spricht kaum jemand leicht. Hier geht das in Ruhe, allein oder als Paar und in Ihrem Tempo.',
    image: '/sexuality.jpg',
    link: '/sexualtherapie-luebeck',
  },
  {
    title: 'Familientherapie & Familienberatung',
    description:
      'Wenn zu Hause jede Kleinigkeit zum Streit wird oder eine Trennung, ein Umzug oder eine neue Partnerschaft alles durcheinanderbringt. Alle kommen zu Wort, auch Kinder und Jugendliche.',
    image: '/familientherapie.jpg',
    link: '/familientherapie-luebeck',
  },
  {
    title: 'Mutterschaft',
    description:
      'Zwischen Glück, Erschöpfung und dem Gefühl, sich selbst kaum wiederzuerkennen. Hier dürfen Sie sagen, wie es wirklich ist. Wir suchen nach Entlastung, die in einen Alltag mit Kind passt.',
    image: '/park.jpg',
    link: '/mutterschaft-luebeck',
  },
  {
    title: 'Elternschaft',
    description:
      'Wutanfälle, Bildschirmzeit, Hausaufgaben, Pubertät. Wir nehmen uns Ihre typischen Streitsituationen vor und überlegen, was Sie anders machen können, mit Sätzen zum Ausprobieren für zu Hause.',
    image: '/kids.jpg',
    link: '/elternschaft-luebeck',
  },
  {
    title: 'Hypnose',
    description:
      'Hypnose nutze ich als Ergänzung zur Therapie, zum Beispiel bei Stress, innerer Unruhe oder Blockaden. Mit Bühnenshow hat das nichts zu tun: Sie bleiben wach und entscheiden selbst, wie weit Sie gehen.',
    image: '/clouds-4811772_1280.jpg',
    link: '/hypnose-luebeck',
  },
  {
    title: 'Online-Therapie',
    description:
      'Systemische Therapie und Beratung per Video, von überall in Deutschland. Für Einzelpersonen und Paare, die nicht in Lübeck wohnen oder sich den Weg sparen möchten.',
    image: '/titelzwei.jpg',
    link: '/online-therapie',
  },
];

const coaching: ServiceEntry[] = [
  {
    title: 'Persönlichkeitsentwicklung',
    description:
      'Selbstbewusster auftreten, Nein sagen ohne schlechtes Gewissen, freundlicher mit sich umgehen. Wir klären, was Ihnen wichtig ist, und machen daraus Schritte für Ihren Alltag.',
    image: '/persoenlichkeitsentwicklung.jpg',
    link: '/persoenlichkeitsentwicklung-luebeck',
  },
  {
    title: 'Coaching für Beruf & Führung',
    description:
      'Die erste Führungsrolle, ein Konflikt im Team oder die Frage „bleiben oder gehen?“. Im Coaching sortieren Sie Ihre Gedanken mit jemandem, der nicht Teil Ihrer Firma ist.',
    image: '/forest.jpg',
    link: '/business-coaching-luebeck',
  },
  {
    title: 'Stress & Burnout-Prävention',
    description:
      'Wenn der Feierabend nicht mehr reicht, um aufzutanken. Wir finden heraus, was Sie Kraft kostet und wo Sie Grenzen ziehen können, bevor aus Stress Erschöpfung wird.',
    image: '/entspannt.jpg',
    link: '/stress-burnout-coaching-luebeck',
  },
  {
    title: 'Online-Coaching',
    description:
      'Coaching per Video, egal ob Sie in Lübeck, Hamburg oder München wohnen. Dieselbe Arbeit und dieselbe Vertraulichkeit, nur ohne Anfahrt.',
    image: '/forestBeach.jpg',
    link: '/online-coaching',
  },
];

const gridSx = { listStyle: 'none', p: 0, m: 0, justifyContent: 'center', width: '100%', alignItems: 'stretch' };

const CardGrid = ({ entries, priorityFirst = false }: { entries: ServiceEntry[]; priorityFirst?: boolean }) => (
  <Grid container spacing={4} component="ul" sx={gridSx}>
    {entries.map((service, index) => (
      <Grid key={service.link} size={{ xs: 12, sm: 6 }} component="li" sx={{ display: 'flex' }}>
        <ServiceCard {...service} priority={priorityFirst && index === 0} />
      </Grid>
    ))}
  </Grid>
);

const Service = () => {
  return (
    <>
      <Seo
        title="Leistungen: Therapie & Coaching in Lübeck | Paulina Tolk"
        description="Systemische Therapie, Paar- und Familientherapie, Hilfe bei Angst, Hypnose sowie Persönlichkeitsentwicklung & Coaching in Lübeck. Alle Angebote im Überblick."
        path="/leistungen"
        image="/psychotherapie.jpg"
        crumbs={[{ name: 'Leistungen', path: '/leistungen' }]}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Leistungen: Therapie, Persönlichkeitsentwicklung und Coaching',
            itemListElement: [...therapy, ...coaching].map((s, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: s.title,
              url: absoluteUrl(s.link),
            })),
          },
        ]}
      />
      <Helmet>
        <link
          rel="preload"
          as="image"
          href="/optimized/psychotherapie-320.avif"
          imageSrcSet="/optimized/psychotherapie-320.avif 320w, /optimized/psychotherapie-600.avif 600w, /optimized/psychotherapie-800.avif 800w, /optimized/psychotherapie-1200.avif 1200w, /optimized/psychotherapie-1600.avif 1600w"
          imageSizes="(min-width: 900px) 360px, 100vw"
          fetchPriority="high"
        />
      </Helmet>
      <PageWrapper maxWidth="xl">
        <Box sx={{ backgroundColor: (t) => t.palette.background.default, width: 'auto', textAlign: 'left' }}>
          <Typography variant="h4" component="h1" gutterBottom id="services-heading" textAlign="center">
            Meine Leistungen
          </Typography>
          <Typography variant="subtitle1" component="p" mb={6} textAlign="center" sx={{ maxWidth: 820, mx: 'auto' }}>
            Therapie, wenn Sie etwas belastet. Persönlichkeitsentwicklung und Coaching, wenn Sie etwas verändern oder
            erreichen wollen. Was davon zu Ihnen passt, klären wir im Erstgespräch.
          </Typography>

          <Box component="section" aria-labelledby="therapie-heading" sx={{ mb: 10 }}>
            <Typography variant="h5" component="h2" id="therapie-heading" textAlign="center" sx={{ mb: 1 }}>
              Therapie & Beratung
            </Typography>
            <Typography component="p" textAlign="center" sx={{ mb: 5, maxWidth: 820, mx: 'auto' }}>
              Für Einzelpersonen, Paare und Familien. In der Praxis in der Lübecker Altstadt oder nach Absprache
              online, deutschlandweit.
            </Typography>
            <CardGrid entries={therapy} priorityFirst />
          </Box>

          <Box component="section" aria-labelledby="coaching-heading" sx={{ mb: 8 }}>
            <Typography variant="h5" component="h2" id="coaching-heading" textAlign="center" sx={{ mb: 1 }}>
              {COACHING_HUB.name}
            </Typography>
            <Typography component="p" textAlign="center" sx={{ mb: 5, maxWidth: 820, mx: 'auto' }}>
              Für Menschen, die in keiner Krise stecken und trotzdem etwas klären, entscheiden oder besser machen
              wollen. In der Praxis oder per Video, deutschlandweit.
            </Typography>
            <CardGrid entries={coaching} />
            <Box sx={{ textAlign: 'center', mt: 5 }}>
              <Button component={RouterLink} to={COACHING_HUB.path} variant="outlined" color="primary">
                Mehr zu {COACHING_HUB.name}
              </Button>
            </Box>
          </Box>

          <Typography component="p" textAlign="center" sx={{ maxWidth: 820, mx: 'auto' }}>
            Ihr Thema steht nicht auf der Liste? Schreiben Sie mir trotzdem. Jedes Anliegen ist hier willkommen, und
            wenn ich nicht die Richtige dafür bin, sage ich es Ihnen.
          </Typography>
          <Box sx={{ textAlign: 'center', mt: 3 }}>
            <Button component={RouterLink} to="/kontakt" variant="contained" color="primary">
              Termin vereinbaren
            </Button>
          </Box>
        </Box>
      </PageWrapper>
    </>
  );
};

export default Service;
