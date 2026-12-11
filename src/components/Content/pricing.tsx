import { Box, Typography } from '@mui/material';
import PageWrapper from '../layout/PageWrapper';
import PageHeader, { headerGap } from '../layout/PageHeader';
import Shell from '../layout/Shell';
import { tokens } from '../../theme';
import Seo from '../seo/Seo';
import { Cta, TextLink } from '../blocks/Blocks';
import { COACHING_HUB, PRACTICE_ID, PRICES, WORKSHOPS, absoluteUrl } from '../../site';

const services = [
  {
    title: 'Einzelsetting',
    head: `Therapie, Beratung und Coaching (${PRICES.singleMinutes} Minuten)`,
    price: PRICES.single,
    description:
      'Für Sie allein. Ob Ihr Anliegen eher Therapie, Beratung oder Persönlichkeitsentwicklung und Coaching ist, spielt für den Preis keine Rolle. Sie haben Zeit und Ruhe für Ihr Thema, und wir suchen nach Lösungen, die zu Ihrem Leben passen.',
  },
  {
    title: 'Mehrpersonensetting',
    head: `Therapiestunde (${PRICES.multiMinutes} Minuten)`,
    price: PRICES.multi,
    description:
      'Für Paare, Familien und andere Konstellationen mit mehreren Personen. Die längere Sitzung gibt allen Beteiligten Raum, zu Wort zu kommen.',
  },
  {
    title: 'Coaching für Unternehmen',
    head: 'Für Mitarbeitende und Führungskräfte',
    price: `ab ${PRICES.businessFrom} pro Stunde`,
    // Einstiegspreis: im Schema als Mindestpreis ausgeben, nicht als Festpreis.
    from: true,
    description:
      'Wenn Sie als Arbeitgeber ein Coaching beauftragen. Wir klären vorab Ziel und Umfang, danach erhalten Sie ein individuelles Angebot. Wer sein Coaching selbst zahlt, bucht die Einzelsitzung.',
  },
];

const priceValue = (price: string) => parseFloat(price.replace(/[^0-9.,]/g, '').replace(',', '.'));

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
                ...(s.from ? { minPrice: priceValue(s.price) } : { price: priceValue(s.price) }),
                priceCurrency: 'EUR',
              },
            })),
          },
        ]}
      />
      <PageWrapper>
        <Box component="article">
          <PageHeader
            title="Kostenübersicht"
            titleId="overview-heading"
            lead="Ich arbeite in eigener Privatpraxis und rechne nicht mit gesetzlichen Krankenkassen ab. Die Kosten für Therapie, Beratung und Coaching tragen Sie selbst. Die genannten Preise sind Endpreise, Umsatzsteuer kommt nicht hinzu."
            crumbs={[{ name: 'Kosten', path: PATH }]}
          />
          <Shell sx={{ pt: headerGap(false) }}>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(3, minmax(0, 1fr))' },
                columnGap: { md: 5, lg: 8 },
                rowGap: { xs: 6, md: 0 },
              }}
            >
              {services.map((service) => {
                // „ab 180 € pro Stunde“: Der Betrag steht groß, die Zusätze davor und danach klein.
                const [, prefix = '', amount = service.price, suffix = ''] =
                  service.price.match(/^(ab )?(\d+ €)( .+)?$/) ?? [];
                return (
                  <Box
                    key={service.title}
                    component="section"
                    sx={{
                      borderTop: `3px solid ${tokens.green}`,
                      pt: 3,
                      // Subgrid: Titel, Zusatz, Preis und Beschreibung stehen in allen Spalten auf einer Höhe.
                      display: 'grid',
                      gridTemplateRows: { md: 'subgrid' },
                      gridRow: { md: 'span 4' },
                      rowGap: 0,
                      alignContent: 'start',
                    }}
                  >
                    <Typography variant="h6" component="h2" sx={{ m: 0 }}>
                      {service.title}
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 0.75 }}>
                      {service.head}
                    </Typography>
                    {/* Der Preis ist die Auskunft, die hier gesucht wird, und steht deshalb groß. */}
                    <Typography
                      component="p"
                      sx={{ fontFamily: tokens.serif, fontSize: '1.2rem', lineHeight: 1.1, color: 'text.primary', mt: 3, mb: 0 }}
                    >
                      {prefix}
                      <Box
                        component="span"
                        sx={{ fontSize: 'clamp(2.2rem, 1.6rem + 1.8vw, 3rem)', letterSpacing: '-0.01em', whiteSpace: 'nowrap', mx: '0.08em' }}
                      >
                        {amount}
                      </Box>
                      {suffix}
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 2.5 }}>
                      {service.description}
                    </Typography>
                  </Box>
                );
              })}
            </Box>
            <Typography component="p" sx={{ mt: { xs: 6, md: 9 }, mb: 0, maxWidth: 680 }}>
              Welche Angebote es gibt, sehen Sie unter <TextLink to="/leistungen">Leistungen</TextLink> und unter{' '}
              <TextLink to={COACHING_HUB.path}>{COACHING_HUB.name}</TextLink>. Wenn Sie unsicher sind, welches Setting
              für Sie infrage kommt, fragen Sie einfach nach. Termine per Video kosten dasselbe wie Termine in der
              Praxis.
            </Typography>
            <Typography component="p" sx={{ mt: 2.5, mb: 0, maxWidth: 680 }}>
              Für <TextLink to={WORKSHOPS.path}>{WORKSHOPS.name}</TextLink> gibt es keinen festen Preis. Er hängt von
              Thema, Dauer, Gruppengröße und Anfahrt ab. Nach einem Vorgespräch erhalten Sie ein Angebot.
            </Typography>
            <Box sx={{ mt: { xs: 5, md: 8 } }}>
              <Cta
                title="Fragen zu den Kosten?"
                text="Schreiben Sie mir oder rufen Sie an. Das klären wir, bevor Sie sich für einen Termin entscheiden."
                primaryLabel="Kontakt aufnehmen"
                showPrices={false}
              />
            </Box>
          </Shell>
        </Box>
      </PageWrapper>
    </>
  );
};

export default Pricing;
