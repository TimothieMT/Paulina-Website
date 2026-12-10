import { Box, Typography } from '@mui/material';
import Grid from '@mui/material/Grid2';
import PageWrapper from '../layout/PageWrapper';
import Seo from '../seo/Seo';
import { Cta, TextLink } from '../blocks/Blocks';
import { COACHING_HUB, PRACTICE_ID, PRICES, absoluteUrl } from '../../site';

const services = [
  {
    title: 'Einzelsetting',
    head: `Therapiestunde (${PRICES.singleMinutes} Minuten)`,
    price: PRICES.single,
    description:
      'Für Sie allein. In der Einzeltherapie haben Sie Zeit und Ruhe für Ihr Anliegen. Wir schauen uns Ihre Situation an und suchen nach Lösungen, die zu Ihrem Leben passen.',
  },
  {
    title: 'Mehrpersonensetting',
    head: `Therapiestunde (${PRICES.multiMinutes} Minuten)`,
    price: PRICES.multi,
    description:
      'Für Paare, Familien und andere Konstellationen mit mehreren Personen. Die längere Sitzung gibt allen Beteiligten Raum, zu Wort zu kommen.',
  },
  {
    title: COACHING_HUB.name,
    head: `Einzelsitzung (${PRICES.singleMinutes} Minuten)`,
    price: PRICES.single,
    description:
      'Für persönliche und berufliche Anliegen, in der Praxis oder per Video. Unternehmen, die ein Coaching für Mitarbeitende beauftragen möchten, erhalten ein individuelles Angebot.',
  },
];

const PATH = '/preise';

const Pricing = () => {
  return (
    <>
      <Seo
        title="Kosten: Therapie & Coaching in Lübeck | Paulina Tolk"
        description={`Was kostet eine Sitzung? Einzeltermin (${PRICES.singleMinutes} Min.) ${PRICES.single}, Paare und Familien (${PRICES.multiMinutes} Min.) ${PRICES.multi}. Privatpraxis für Selbstzahler in Lübeck.`}
        path={PATH}
        image="/psychotherapie.jpg"
        crumbs={[{ name: 'Kosten', path: PATH }]}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'OfferCatalog',
            name: 'Therapie- und Coaching-Angebote',
            url: absoluteUrl(PATH),
            itemListElement: services.map((s) => ({
              '@type': 'Offer',
              offeredBy: { '@id': PRACTICE_ID },
              itemOffered: {
                '@type': 'Service',
                name: s.title,
                description: s.description,
              },
              priceSpecification: {
                '@type': 'PriceSpecification',
                price: parseFloat(s.price.replace(/[^0-9.,]/g, '').replace(',', '.')),
                priceCurrency: 'EUR',
              },
            })),
          },
        ]}
      />
      <PageWrapper maxWidth="xl">
        <Box
          component="article"
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            textAlign: 'left',
            backgroundColor: (t) => t.palette.background.default,
            width: '90%',
            p: { xs: 2, sm: 4 },
          }}
        >
          <Typography variant="h4" component="h1" id="overview-heading" gutterBottom>
            Kostenübersicht
          </Typography>
          <Typography component="p" sx={{ mt: 2, maxWidth: 820 }}>
            Ich arbeite in eigener Privatpraxis und rechne nicht mit gesetzlichen Krankenkassen ab. Die Kosten für
            Therapie, Beratung und Coaching tragen Sie selbst.
          </Typography>
          <Grid container spacing={6} sx={{ mt: 5 }}>
            {services.map((service) => (
              <Grid key={service.title} size={{ xs: 12, md: 4 }}>
                <Box component="section" sx={{ textAlign: 'left' }}>
                  <Typography variant="h6" component="h2">
                    {service.title}
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 0.5 }}>
                    {service.head}
                  </Typography>
                  <Typography variant="subtitle1" component="p" sx={{ mt: 1.5 }}>
                    {service.price}
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 2 }}>
                    {service.description}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
          <Typography component="p" sx={{ mt: 6, maxWidth: 820 }}>
            Welche Angebote es gibt, sehen Sie unter <TextLink to="/leistungen">Leistungen</TextLink> und unter{' '}
            <TextLink to={COACHING_HUB.path}>{COACHING_HUB.name}</TextLink>. Wenn Sie unsicher sind, welches Setting
            für Sie infrage kommt, fragen Sie einfach nach. Termine per Video kosten dasselbe wie Termine in der
            Praxis.
          </Typography>
          <Box sx={{ width: '100%' }}>
            <Cta
              title="Fragen zu den Kosten?"
              text="Schreiben Sie mir oder rufen Sie an. Das klären wir, bevor Sie sich für einen Termin entscheiden."
              primaryLabel="Kontakt aufnehmen"
              showPrices={false}
            />
          </Box>
        </Box>
      </PageWrapper>
    </>
  );
};

export default Pricing;
