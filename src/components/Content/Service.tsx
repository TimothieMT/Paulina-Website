import { Helmet } from 'react-helmet';
import { Box, Typography } from '@mui/material';
import Grid from '@mui/material/Grid2';
import PageWrapper from '../layout/PageWrapper';
import ServiceCard from '../cards/ServiceCard';

const services = [
  {
    title: 'Psychotherapie',
    description:
      'In der Psychotherapie lernen Sie, effektive Bewältigungsstrategien zu entwickeln, um mit Stress und emotionalen Belastungen umzugehen. Systemische Ansätze helfen Ihnen dabei, tief verwurzelte Verhaltensmuster zu erkennen und langfristig Ressourcen zu aktivieren, um mehr innere Ruhe und Zufriedenheit zu erlangen.',
    image: '/psychotherapie.jpg',
  },
  {
    title: 'Paartherapie',
    description:
      'Die Paartherapie bietet Ihnen einen geschützten Raum, um Kommunikationsprobleme zu erkennen und gemeinsam nachhaltige Lösungen zu erarbeiten. Mit professioneller Unterstützung können Sie Ihre Beziehung stärken und wertvolle Erkenntnisse gewinnen.',
    image: '/couple.jpg',
  },
  {
    title: 'Persönlichkeitsentwicklung',
    description:
      'Das Angebot zur Persönlichkeitsentwicklung fördert Ihre individuelle Entfaltung und unterstützt Sie dabei, Ihr Selbstbewusstsein nachhaltig zu stärken. Entdecken Sie Ihre Potenziale und lernen Sie, diese gezielt für Ihre persönliche und berufliche Weiterentwicklung einzusetzen.',
    image: '/persoenlichkeitsentwicklung.jpg',
  },
  {
    title: 'Angstbewältigung',
    description:
      'In den Sitzungen zur Angstbewältigung unterstütze ich Sie dabei, Ängste systematisch zu verstehen und Schritt für Schritt zu reduzieren. Themenbeispiele sind Prüfungsangst, Lampenfieber oder sozialen Unsicherheiten und andere. Erfahren Sie, wie Sie innere Blockaden überwinden, wieder mehr Selbstvertrauen entwickeln und langfristig mehr Lebensfreude gewinnen können.',
    image: '/angstbewältigung.jpg',
  },
  {
    title: 'Familientherapie',
    description:
      'Die Familientherapie unterstützt Familien dabei, bestehende Konflikte offen anzusprechen und gemeinsam konstruktive Lösungsansätze zu entwickeln. Fördern Sie eine harmonische Kommunikation und ein respektvolles Miteinander in Ihrem familiären Umfeld.',
    image: '/familientherapie.jpg',
  },
  {
    title: 'Mutterschaft',
    description:
      'Die Zeit der Mutterschaft bringt viele Veränderungen und Herausforderungen mit sich. Meine Begleitung hilft Ihnen, sich in der neuen Rolle zurechtzufinden, Ihr Selbstvertrauen zu stärken und einen liebevollen Umgang mit sich selbst und Ihrem Kind zu pflegen. Gemeinsam finden wir Wege, die Freuden und Anforderungen der Mutterschaft ressourcenreich und erfüllt zu erleben.',
    image: '/park.jpg',
  },
  {
    title: 'Elternschaft',
    description:
      'Eltern zu sein bedeutet, Verantwortung zu übernehmen und täglich neue Entscheidungen zu treffen. Ich unterstützen Sie dabei, Erziehungsziele klar zu definieren, einen wertschätzenden Umgang mit Ihrem Kind zu fördern und Konflikte konstruktiv zu lösen. Stärken Sie Ihre elterlichen Kompetenzen und schaffen Sie eine stabile, liebevolle Familienatmosphäre.',
    image: '/kids.jpg',
  },
  {
    title: 'Hypnose',
    description:
        'Hypnose ist eine bewährte Methode, um Zugang zum Unterbewusstsein zu erhalten und innere Blockaden zu lösen. In einem entspannten Zustand können neue Perspektiven entwickelt, Ängste abgebaut und persönliche Ziele effektiver erreicht werden. Entdecken Sie, wie Hypnose Sie auf dem Weg zu mehr Wohlbefinden und innerer Balance unterstützen kann.',
    image: '/clouds-4811772_1280.jpg',
  }
];

const Service = () => {
  return (
    <>
      <Helmet>
        <title>Meine Leistungen – Systemische Therapeutin und Beraterin in Lübeck | Paulina Tolk</title>
        <meta
            name="description"
            content="Entdecken Sie unsere individuellen psychotherapeutischen Leistungen: Psychotherapie, Paartherapie, Persönlichkeitsentwicklung, Angstbewältigung und Familientherapie in Lübeck."
        />
        <link rel="canonical" href="https://www.therapie-tolk.de/services"/>
      </Helmet>
      <PageWrapper maxWidth="md">
        <Box sx={{ backgroundColor: (t) => t.palette.background.default, width: 'auto', textAlign: 'left' }}>
          <Typography
            variant="h4"
            component="h2"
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
            sx={{ listStyle: 'none', p: 0, m: 0, justifyContent: 'center', width: '100%', alignItems: 'stretch' }}
          >
            {services.map((service, index) => (
              <Grid key={index} size={{ xs: 12, sm: 6, md: 4 }} component="li" sx={{ display: 'flex' }}>
                <ServiceCard title={service.title} description={service.description} image={service.image} />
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