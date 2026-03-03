import { Helmet } from 'react-helmet-async';
import { Box, Typography } from '@mui/material';
import Grid from '@mui/material/Grid2';
import PageWrapper from '../layout/PageWrapper';
import ServiceCard from '../cards/ServiceCard';

const services = [
  {
    title: 'Psychotherapie',
    description:
      'In der Psychotherapie lernen Sie, effektive Bewältigungsstrategien zu entwickeln, um mit Stress und emotionalen Belastungen umzugehen. Systemische Ansätze helfen Ihnen dabei, tief verwurzelte Verhaltensmuster zu erkennen und langfristig Ressourcen zu aktivieren, um mehr innere Ruhe und Zufriedenheit zu erlangen. Gemeinsam klären wir Ziele, stärken Ihre Selbstwirksamkeit und arbeiten mit praxiserprobten Methoden (z. B. systemische Gespräche, Emotions- und Ressourcenarbeit), damit Sie Belastungen nachhaltig bewältigen und Ihren Alltag wieder frei gestalten können.',
    image: '/psychotherapie.jpg',
    link: '/systemische-therapie-luebeck'
  },
  {
    title: 'Sexualtherapie',
    description:
      'Sexualtherapie unterstützt Sie dabei, sexuelle Schwierigkeiten, Leistungsdruck oder Kommunikationsprobleme sensibel und lösungsorientiert zu bearbeiten. Ich begleite Einzelpersonen und Paare, wertschätzend und diskret. Themen können u.a. Lustunterschiede, Leistungsdruck, Schmerzen, Scham sowie Nähe und Distanz sein. Sie erhalten verständliche Erklärungsmodelle, klare Übungen und Kommunikationswerkzeuge, die Sie allein oder als Paar umsetzen können, wertschätzend, sensibel und lösungsorientiert.',
    image: '/sexuality.jpg',
    link: '/sexualtherapie-luebeck'
  },
  {
    title: 'Paartherapie & Paarberatung',
    description:
      'Paartherapie bietet Ihnen einen geschützten Raum, um Kommunikationsprobleme zu erkennen und gemeinsam nachhaltige Lösungen zu erarbeiten. Die Paarberatung hilft Ihnen, konkrete Beziehungsthemen kurz und mittelfristig zu klären: Kommunikation verbessern, Vertrauen stärken, Konflikte konstruktiv lösen. Wir identifizieren festgefahrene Muster, fördern wertschätzende Gespräche und entwickeln konkrete Vereinbarungen (Fair Fighting, Bedürfnisse, Grenzen). Ob kurz- oder mittelfristig: Sie erhalten alltagstaugliche Impulse, die Vertrauen stärken und Konflikte beruhigen.',
    image: '/couple.jpg',
    link: '/paartherapie-luebeck'
  },
  {
    title: 'Persönlichkeitsentwicklung',
    description:
      'Das Angebot zur Persönlichkeitsentwicklung fördert Ihre individuelle Entfaltung und unterstützt Sie dabei, Ihr Selbstbewusstsein nachhaltig zu stärken. Entdecken Sie Ihre Potenziale und lernen Sie, diese gezielt für Ihre persönliche und berufliche Weiterentwicklung einzusetzen. Wir arbeiten ressourcenorientiert an Klarheit über Werte, Stärken und Grenzen, an hilfreichen Gewohnheiten und einem zugewandten Selbstbild. So gewinnen Sie Orientierung, Selbstvertrauen und die Fähigkeit, Ihre Ziele fokussiert zu verfolgen.',
    image: '/persoenlichkeitsentwicklung.jpg',
    link: '/persoenlichkeitsentwicklung-luebeck'
  },
  {
    title: 'Angstbewältigung',
    description:
      'In den Sitzungen zur Angstbewältigung unterstütze ich Sie dabei, Ängste systematisch zu verstehen und Schritt für Schritt zu reduzieren. Themenbeispiele sind Prüfungsangst, Lampenfieber oder sozialen Unsicherheiten und andere. Erfahren Sie, wie Sie innere Blockaden überwinden, wieder mehr Selbstvertrauen entwickeln und langfristig mehr Lebensfreude gewinnen können. Mit Psychoedukation, Atem- und Entspannungsverfahren sowie schrittweiser Exposition bauen wir Angstreaktionen ab; kognitive Techniken helfen, blockierende Gedanken zu verändern. Sie erhalten einen klaren, gut dosierten Plan – realistisch, sicher und wirksam.',
    image: '/angstbewältigung.jpg',
    link: '/angst-innere-unruhe-luebeck'
  },
  {
    title: 'Familientherapie & Familienberatung',
    description:
      'Die Familientherapie unterstützt Familien dabei, bestehende Konflikte offen anzusprechen und gemeinsam konstruktive Lösungsansätze zu entwickeln. Fördern Sie eine harmonische Kommunikation und ein respektvolles Miteinander in Ihrem familiären Umfeld. Wir betrachten Rollen, Grenzen und Allianzen, entlasten festgefahrene Dynamiken und vereinbaren tragfähige Kommunikationsregeln. Eltern erhalten Orientierung im Alltag, Kinder und Jugendliche werden altersgerecht einbezogen, für mehr Verständnis und Kooperation.',
    image: '/familientherapie.jpg',
    link: '/familientherapie-luebeck'
  },
  {
    title: 'Mutterschaft',
    description:
      'Die Zeit der Mutterschaft bringt viele Veränderungen und Herausforderungen mit sich. Meine Begleitung hilft Ihnen, sich in der neuen Rolle zurechtzufinden, Ihr Selbstvertrauen zu stärken und einen liebevollen Umgang mit sich selbst und Ihrem Kind zu pflegen. Gemeinsam finden wir Wege, die Freuden und Anforderungen der Mutterschaft ressourcenreich und erfüllt zu erleben. Wir sprechen über Identität, Erwartungen, Erschöpfung und Selbstfürsorge, stärken Ihre Ressourcen und entlasten Perfektionsdruck. So gewinnen Sie Sicherheit, finden hilfreiche Routinen und bewahren die Verbindung zu sich und Ihren Liebsten.',
    image: '/park.jpg',
    link: '/mutterschaft-luebeck'
  },
  {
    title: 'Elternschaft',
    description:
      'Eltern zu sein bedeutet, Verantwortung zu übernehmen und täglich neue Entscheidungen zu treffen. Ich unterstützen Sie dabei, Erziehungsziele klar zu definieren, einen wertschätzenden Umgang mit Ihrem Kind zu fördern und Konflikte konstruktiv zu lösen. Stärken Sie Ihre elterlichen Kompetenzen und schaffen Sie eine stabile, liebevolle Familienatmosphäre. Wir besprechen Entwicklungsphasen, Emotionen, Grenzen und Regeln, erarbeiten klare, respektvolle Kommunikation und konstruktive Konfliktlösung, alltagstauglich und zugewandt.',
    image: '/kids.jpg',
    link: '/elternschaft-luebeck'
  },
  {
    title: 'Hypnose',
    description:
      'Hypnose ist eine bewährte Methode, um Zugang zum Unterbewusstsein zu erhalten und innere Blockaden zu lösen. In einem entspannten Zustand können neue Perspektiven entwickelt, Ängste abgebaut und persönliche Ziele effektiver erreicht werden. Entdecken Sie, wie Hypnose Sie auf dem Weg zu mehr Wohlbefinden und innerer Balance unterstützen kann. In angeleiteten Trancezuständen arbeiten wir wirksam und zugleich entspannt, etwa zur Stressreduktion, Stärkung von Zuversicht, Schlafverbesserung oder Veränderung von Gewohnheiten. Hypnose wird behutsam mit systemischer Therapie kombiniert und bleibt stets transparent und sicher.',
    image: '/clouds-4811772_1280.jpg',
    link: '/hypnose-luebeck'
  }
];

const Service = () => {
  return (
    <>
      <Helmet>
        <title>Meine Leistungen – Systemische Therapeutin und Beraterin in Lübeck | Paulina Tolk</title>
        <meta
          name="description"
          content="Psychotherapie, Paartherapie, Angstbewältigung, Familientherapie und Persönlichkeitsentwicklung in Lübeck. Systemische Therapie in Schleswig-Holstein – individuell und evidenzbasiert."
        />
        <meta name="robots" content="index,follow" />
        <meta name="keywords" content="Psychotherapie Lübeck, Systemische Therapie Lübeck, Paartherapie Lübeck, Paar beratung Lübeck, Paarberatung Lübeck, Familientherapie Lübeck, Familien beratung Lübeck, Familienberatung Lübeck, Sexualtherapie Lübeck, Sexual therapie Lübeck, Psychotherapeutin Schleswig-Holstein" />
        <meta property="og:title" content="Leistungen – Psychotherapie & Systemische Therapie in Lübeck" />
        <meta property="og:description" content="Individuelle Psychotherapie und systemische Beratung für Lübeck & Schleswig-Holstein." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.therapie-tolk.de/leistungen" />
        <meta property="og:image" content="https://www.therapie-tolk.de/psychotherapie.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Leistungen – Psychotherapie in Lübeck" />
        <meta name="twitter:description" content="Systemische Therapie, Paartherapie, Angstbewältigung und mehr in Lübeck." />
        <meta name="twitter:image" content="https://www.therapie-tolk.de/psychotherapie.jpg" />
        <link rel="canonical" href="https://www.therapie-tolk.de/leistungen" />
        <link
          rel="preload"
          as="image"
          href="/optimized/psychotherapie-320.avif"
          imageSrcSet="/optimized/psychotherapie-320.avif 320w, /optimized/psychotherapie-600.avif 600w, /optimized/psychotherapie-800.avif 800w, /optimized/psychotherapie-1200.avif 1200w, /optimized/psychotherapie-1600.avif 1600w"
          imageSizes="(min-width: 900px) 360px, 100vw"
          fetchPriority="high"
        />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Leistungen – Psychotherapie & Systemische Therapie',
            itemListElement: services.map((s, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: s.title,
              url: `https://www.therapie-tolk.de/leistungen#${s.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')}`
            })),
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://www.therapie-tolk.de/' },
              { '@type': 'ListItem', position: 2, name: 'Leistungen', item: 'https://www.therapie-tolk.de/leistungen' }
            ]
          })}
        </script>
      </Helmet>
      <PageWrapper maxWidth="xl">
        <Box sx={{ backgroundColor: (t) => t.palette.background.default, width: 'auto', textAlign: 'left' }}>
          <Typography
            variant="h4"
            component="h1"
            gutterBottom
            id="services-heading"
            textAlign="center"
          >
            Meine angebotenen Leistungen
          </Typography>
          <Typography variant="subtitle1" component="p" color="textSecondary" mb={4} textAlign={'center'}>
            Individuelle psychologische Beratung für Ihr Wohlbefinden – von Therapie über Konfliktlösung bis Persönlichkeitsentwicklung.
          </Typography>

          <Grid
            container
            spacing={4}
            component="ul"
            sx={{ listStyle: 'none', p: 0, m: 0, justifyContent: 'center', width: '100%', height: '100%', alignItems: 'stretch', marginTop: 10 }}
          >
            {services.map((service, index) => (
              <Grid key={index} size={{ xs: 12, sm: 6, md: 6 }} component="li" sx={{ display: 'flex' }}>
                <ServiceCard title={service.title} description={service.description} image={service.image} priority={index === 0} link={service.link} />
              </Grid>
            ))}
            <Grid size={{ xs: 12 }}>
              <Typography component="p" textAlign={'center'}>
                Unabhängig von Ihrem individuellen Anliegen dürfen Sie sich vertrauensvoll an mich wenden. Ihr Thema ist bei mir willkommen und wird mit Wertschätzung und Professionalität und Offenheit behandelt.
              </Typography>
            </Grid>
          </Grid>
        </Box>
      </PageWrapper>
    </>
  );
};

export default Service;