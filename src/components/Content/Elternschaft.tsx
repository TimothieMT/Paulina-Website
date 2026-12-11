import Seo, { FaqItem } from '../seo/Seo';
import { Bullets, Cta, Faq, LandingPage, P, PracticeNote, Section, TextLink } from '../blocks/Blocks';
import { PRICES } from '../../site';

const PATH = '/elternschaft-luebeck';
const CRUMBS = [
  { name: 'Leistungen', path: '/leistungen' },
  { name: 'Elternschaft', path: PATH },
];

const FAQ: FaqItem[] = [
  {
    q: 'Sollten beide Eltern teilnehmen?',
    a: 'Am besten ja, weil Absprachen dann von beiden getragen werden. Einzeltermine sind aber genauso möglich, wenn es anders nicht geht.',
  },
  {
    q: 'Sind Kinder bei den Terminen dabei?',
    a: 'Das hängt vom Alter und vom Thema ab. Wir entscheiden gemeinsam, was sinnvoll ist.',
  },
  {
    q: 'Bekommen wir Handouts oder Formulierungen?',
    a: 'Ja. Sie erhalten konkrete Vorschläge, die Sie im Alltag testen können.',
  },
  {
    q: 'Geht das auch online?',
    a: 'Ja, nach Absprache. Gerade wenn die Kinderbetreuung schwierig ist, kann ein Videotermin die einfachere Lösung sein.',
  },
];

const ElternschaftPage = () => (
  <>
    <Seo
      title="Elternberatung in Lübeck | Elternschaft | Paulina Tolk"
      description="Elternberatung in Lübeck: Wutanfälle, Grenzen, Bildschirmzeit, Pubertät. Konkrete Formulierungen und Absprachen für Ihren Familienalltag. Auch online."
      path={PATH}
      image="/kids.jpg"
      crumbs={CRUMBS}
      service={{
        name: 'Elternberatung in Lübeck',
        description:
          'Beratung für Eltern in Lübeck und online: Grenzen setzen, Konflikte mit Kindern entschärfen, Absprachen zwischen den Eltern finden.',
      }}
      faq={FAQ}
    />
    <LandingPage
      title="Elternschaft: Beratung für Eltern in Lübeck"
      lead="Sie lieben Ihr Kind und sind trotzdem regelmäßig mit Ihrer Geduld am Ende. Das geht fast allen Eltern so. Hier schauen wir, wie Ihr Alltag wieder leichter wird."
      crumbs={CRUMBS}
      image="/kids.jpg"
    >
      <Section title="Typische Anliegen">
        <Bullets
          items={[
            'Sie möchten konsequent sein, ohne dass jede Kleinigkeit eskaliert.',
            'Sie wollen Grenzen klar ansprechen und dabei freundlich bleiben.',
            'Ihr Kind reagiert mit Wut, Frust oder Rückzug, und Sie wissen nicht mehr weiter.',
            'Der Alltag ist ein Dauerthema: Zuständigkeiten, Routinen, Bildschirmzeiten.',
            'Sie und der andere Elternteil ziehen nicht an einem Strang.',
          ]}
        />
      </Section>

      <Section title="Wie wir vorgehen">
        <P>
          Ich halte Ihnen keinen Erziehungsvortrag. Wir nehmen uns Ihre Situationen vor, zum Beispiel den Morgen vor
          der Schule oder den Abend, an dem das Tablet ausgehen soll. Was passiert da genau, Schritt für Schritt? Wo
          kippt es?
        </P>
        <P>
          Daraus entwickeln wir Dinge zum Ausprobieren: Sätze, die Sie sagen können, kleine Rituale, Absprachen
          zwischen Ihnen als Eltern. Sie testen das zu Hause, und beim nächsten Termin schauen wir, was geklappt hat.
          Was nicht funktioniert, ändern wir.
        </P>
        <P>
          Am Ende sollen Sie sicherer handeln können, und Ihr Kind soll merken, dass es gehört wird und dass jemand
          die Richtung vorgibt.
        </P>
      </Section>

      <Section title="Häufige Themen">
        <Bullets
          items={[
            'Kinder mit starken Gefühlen begleiten',
            'Übergänge erleichtern: Kita, Schule, Pubertät',
            'Schlaf, Bildschirmzeit und Hausaufgaben',
            'Mental Load zwischen den Eltern fairer aufteilen',
            'Zusammenarbeit statt Machtkampf',
          ]}
        />
        <P>
          Betrifft der Konflikt die ganze Familie, ist die{' '}
          <TextLink to="/familientherapie-luebeck">Familientherapie</TextLink> der bessere Rahmen. Für Mütter, die vor
          allem selbst Entlastung brauchen, gibt es die Seite zur{' '}
          <TextLink to="/mutterschaft-luebeck">Mutterschaft</TextLink>.
        </P>
      </Section>

      <Section title="Kosten und Rahmen">
        <P>
          Häufig beginnen wir im Abstand von zwei Wochen und passen das an Ihren Bedarf an. Kommen Sie allein, gilt
          der Preis für die Einzelsitzung ({PRICES.singleMinutes} Minuten, {PRICES.single}). Kommen Sie zu zweit, gilt
          der Preis für das Mehrpersonensetting ({PRICES.multiMinutes} Minuten, {PRICES.multi}). Elternberatung ist
          eine Selbstzahlerleistung, Einzelheiten stehen in der <TextLink to="/preise">Kostenübersicht</TextLink>.
        </P>
      </Section>

      <Faq items={FAQ} />

      <PracticeNote online="therapie" />

      <Cta
        title="Erstgespräch anfragen"
        text="Schildern Sie kurz Ihr Anliegen und das Alter Ihres Kindes. Dann klären wir die nächsten Schritte."
      />
    </LandingPage>
  </>
);

export default ElternschaftPage;
