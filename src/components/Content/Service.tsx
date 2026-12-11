import { Helmet } from 'react-helmet-async';
import { Box, Button, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import PageWrapper from '../layout/PageWrapper';
import PageHeader, { headerGap } from '../layout/PageHeader';
import Shell from '../layout/Shell';
import { TextLink, sectionGridSx } from '../blocks/Blocks';
import { tokens } from '../../theme';
import ServiceCard from '../cards/ServiceCard';
import Seo from '../seo/Seo';
import { COACHING_HUB, WORKSHOPS, absoluteUrl } from '../../site';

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

const gridSx = {
  listStyle: 'none',
  p: 0,
  m: 0,
  display: 'grid',
  rowGap: { xs: 6, md: 8 },
};

// Die Spaltenzahl richtet sich nach der Anzahl der Angebote, damit keine Zeile halb leer bleibt.
const CardGrid = ({
  entries,
  priorityFirst = false,
  columns = 3,
}: {
  entries: ServiceEntry[];
  priorityFirst?: boolean;
  columns?: 3 | 4;
}) => (
  <Box
    component="ul"
    role="list"
    sx={{
      ...gridSx,
      gridTemplateColumns: {
        xs: 'minmax(0, 1fr)',
        sm: 'repeat(2, minmax(0, 1fr))',
        md: `repeat(${columns === 4 ? 2 : 3}, minmax(0, 1fr))`,
        lg: `repeat(${columns}, minmax(0, 1fr))`,
      },
      columnGap: { sm: 4, lg: columns === 4 ? 4 : 6 },
    }}
  >
    {entries.map((service, index) => (
      <Box key={service.link} component="li" sx={{ display: 'flex' }}>
        <ServiceCard {...service} priority={priorityFirst && index === 0} />
      </Box>
    ))}
  </Box>
);

/** Kopf einer Angebotsgruppe: Überschrift links, kurze Einordnung rechts. */
const GroupHead = ({ id, title, text }: { id: string; title: string; text: string }) => (
  <Box sx={{ ...sectionGridSx, alignItems: 'end', mb: { xs: 4, md: 6 } }}>
    <Typography variant="h5" component="h2" id={id} sx={{ m: 0 }}>
      {title}
    </Typography>
    <Typography component="p" sx={{ m: 0, maxWidth: '62ch' }}>
      {text}
    </Typography>
  </Box>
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
            itemListElement: [...therapy, ...coaching, { title: WORKSHOPS.name, link: WORKSHOPS.path }].map((s, i) => ({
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
          imageSrcSet="/optimized/psychotherapie-320.avif 320w, /optimized/psychotherapie-400.avif 400w, /optimized/psychotherapie-600.avif 600w, /optimized/psychotherapie-800.avif 800w, /optimized/psychotherapie-1200.avif 1200w"
          imageSizes="(max-width: 600px) calc(100vw - 40px), (max-width: 900px) 45vw, 360px"
          fetchPriority="high"
        />
      </Helmet>
      <PageWrapper>
        <PageHeader
          title="Meine Leistungen"
          titleId="services-heading"
          lead="Therapie, wenn Sie etwas belastet. Persönlichkeitsentwicklung und Coaching, wenn Sie etwas verändern oder erreichen wollen. Was davon zu Ihnen passt, klären wir im Erstgespräch."
          crumbs={[{ name: 'Leistungen', path: '/leistungen' }]}
        />
        <Shell sx={{ pt: headerGap(false) }}>
          <Box component="section" aria-labelledby="therapie-heading">
            <GroupHead
              id="therapie-heading"
              title="Therapie & Beratung"
              text="Für Einzelpersonen, Paare und Familien. In der Praxis in der Lübecker Altstadt oder nach Absprache online, deutschlandweit."
            />
            <CardGrid entries={therapy} priorityFirst />
          </Box>

          <Box
            component="section"
            aria-labelledby="coaching-heading"
            sx={{ mt: { xs: 8, md: 12 }, pt: { xs: 6, md: 9 }, borderTop: `1px solid ${tokens.line}` }}
          >
            <GroupHead
              id="coaching-heading"
              title={COACHING_HUB.name}
              text="Für Menschen, die in keiner Krise stecken und trotzdem etwas klären, entscheiden oder besser machen wollen. In der Praxis oder per Video, deutschlandweit."
            />
            <CardGrid entries={coaching} columns={4} />
            {/* Workshops richten sich an Unternehmen und stehen deshalb für sich, nicht als fünfte Karte. */}
            <Box
              id="workshops-fuer-unternehmen"
              sx={{
                ...sectionGridSx,
                mt: { xs: 6, md: 8 },
                pt: 3,
                borderTop: `3px solid ${tokens.green}`,
                scrollMarginTop: 120,
              }}
            >
              <Typography variant="h3" component="h3" sx={{ m: 0 }}>
                {WORKSHOPS.name}
              </Typography>
              <Box sx={{ maxWidth: 680 }}>
                <Typography variant="body2" component="p" sx={{ m: 0 }}>
                  Für Teams und Führungskräfte, zum Beispiel zu Burnout-Prävention, Stressbewältigung oder
                  Kommunikation und Konflikten im Team. Das Thema bringen Sie mit, den Workshop arbeite ich dafür aus:
                  bei Ihnen vor Ort oder online.
                </Typography>
                <Typography component="p" sx={{ mt: 2, mb: 0, fontFamily: 'medium, sans-serif', fontSize: '0.95rem' }}>
                  <TextLink to={WORKSHOPS.path}>Mehr zu den Workshops</TextLink>
                </Typography>
              </Box>
            </Box>
            <Box sx={{ mt: { xs: 5, md: 7 } }}>
              <Button component={RouterLink} to={COACHING_HUB.path} variant="outlined" color="primary">
                Mehr zu {COACHING_HUB.name}
              </Button>
            </Box>
          </Box>

          <Box
            sx={{
              mt: { xs: 8, md: 12 },
              pt: { xs: 5, md: 7 },
              borderTop: `1px solid ${tokens.line}`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
            }}
          >
            <Typography variant="subtitle1" component="p" sx={{ m: 0, maxWidth: '58ch' }}>
              Ihr Thema steht nicht auf der Liste? Schreiben Sie mir trotzdem. Jedes Anliegen ist hier willkommen, und
              wenn ich nicht die Richtige dafür bin, sage ich es Ihnen.
            </Typography>
            <Button component={RouterLink} to="/kontakt" variant="contained" color="primary" sx={{ mt: 3.5 }}>
              Termin vereinbaren
            </Button>
          </Box>
        </Shell>
      </PageWrapper>
    </>
  );
};

export default Service;
