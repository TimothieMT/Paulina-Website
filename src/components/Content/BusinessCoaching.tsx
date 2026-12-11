import Seo, { FaqItem } from '../seo/Seo';
import { Bullets, Cta, Faq, LandingPage, P, PracticeNote, Section, TextLink } from '../blocks/Blocks';
import { COACHING_HUB, PRICES, WORKSHOPS } from '../../site';

const PATH = '/business-coaching-luebeck';
const CRUMBS = [COACHING_HUB, { name: 'Beruf & Führung', path: PATH }];

const FAQ: FaqItem[] = [
  {
    q: 'Kennen Sie sich in meiner Branche aus?',
    a: 'Vermutlich nicht so gut wie Sie, und das ist auch nicht nötig. Die fachlichen Fragen beantworten Sie selbst. Ich bringe den Blick auf Menschen, Rollen und Konflikte mit.',
  },
  {
    q: 'Erfährt mein Arbeitgeber, was wir besprechen?',
    a: 'Nein. Auch wenn Ihr Unternehmen das Coaching bezahlt, bleiben die Inhalte zwischen Ihnen und mir.',
  },
  {
    q: 'Wie viele Termine brauche ich?',
    a: 'Für eine einzelne Entscheidung oder die Vorbereitung auf ein schwieriges Gespräch reichen manchmal wenige Sitzungen. Der Einstieg in eine Führungsrolle ist eher ein Thema für mehrere Monate.',
  },
  {
    q: 'Geht das auch online oder in der Mittagspause?',
    a: 'Online ja, per Video. Die Termine stimmen wir so ab, dass sie in Ihren Arbeitstag passen.',
  },
];

const BusinessCoachingPage = () => (
  <>
    <Seo
      title="Business-Coaching in Lübeck | Beruf & Führung | Paulina Tolk"
      description="Coaching für Beruf und Führung in Lübeck und online: neue Führungsrolle, Konflikte im Team, berufliche Neuorientierung. Vertraulich und unabhängig."
      path={PATH}
      image="/forest.jpg"
      crumbs={CRUMBS}
      service={{
        name: 'Business-Coaching in Lübeck',
        description:
          'Coaching für Führungskräfte, Selbstständige und Berufstätige in Lübeck und online: Führung, Konflikte im Team, Karriereentscheidungen und berufliche Neuorientierung.',
        areaServed: ['Lübeck', 'Schleswig-Holstein', 'Deutschland'],
      }}
      faq={FAQ}
    />
    <LandingPage
      title="Coaching für Beruf und Führung in Lübeck"
      lead="Für Führungskräfte, Selbstständige und alle, die beruflich an einem Punkt stehen, an dem Nachdenken allein nicht mehr weiterhilft."
      crumbs={CRUMBS}
      image="/forest.jpg"
    >
      <Section title="Typische Anlässe">
        <Bullets
          items={[
            'Sie führen zum ersten Mal ein Team, vielleicht sogar Ihre früheren Kolleginnen und Kollegen.',
            'Ein Konflikt im Team oder mit der eigenen Vorgesetzten kostet Sie den Schlaf.',
            'Sie fragen sich, ob Sie bleiben, wechseln oder sich selbstständig machen sollen.',
            'Sie kehren nach der Elternzeit oder einer längeren Pause zurück und müssen sich neu einfinden.',
            'Sie möchten in Verhandlungen, Präsentationen oder Gehaltsgesprächen sicherer auftreten.',
            'Sie tragen viel Verantwortung und haben niemanden, mit dem Sie offen darüber reden können.',
          ]}
        />
      </Section>

      <Section title="Warum ein Blick von außen hilft">
        <P>
          In der Firma hat jeder eigene Interessen. Zu Hause mag man nicht schon wieder über die Arbeit reden. Im
          Coaching sprechen Sie mit jemandem, der zuhört, nachfragt und nichts von Ihnen will.
        </P>
        <P>
          Ihre Branche kennen Sie besser als ich. Mein Fach ist das, was zwischen Menschen passiert: wie Konflikte
          entstehen, warum Gespräche entgleisen und weshalb wir Entscheidungen vor uns herschieben, obwohl wir die
          Antwort längst ahnen. Als Psychologin und systemische Beraterin schaue ich dabei nie nur auf Sie allein. Ich
          schaue auf das Gefüge, in dem Sie arbeiten: Team, Vorgesetzte, unausgesprochene Regeln.
        </P>
      </Section>

      <Section title="Wie wir arbeiten">
        <P>
          Sie bringen eine konkrete Situation mit, zum Beispiel das Gespräch, das Sie seit Wochen aufschieben. Wir
          nehmen sie auseinander: Was genau macht es schwer? Was befürchten Sie? Was wäre ein gutes Ergebnis, und was
          ein gerade noch akzeptables?
        </P>
        <P>
          Danach wird es praktisch. Wir legen uns Sätze zurecht, spielen das Gespräch durch oder sortieren die
          Optionen einer Entscheidung, bis klar ist, was dafür und was dagegen spricht. Sie gehen mit einem nächsten
          Schritt aus der Sitzung, und beim folgenden Termin sprechen wir darüber, wie es gelaufen ist.
        </P>
      </Section>

      <Section title="Für Unternehmen">
        <P>
          Wenn Sie als Arbeitgeber ein Coaching für eine Führungskraft oder ein Teammitglied beauftragen möchten,
          klären wir vorab zu dritt, was das Ziel ist. Die Inhalte der Sitzungen bleiben vertraulich. Schreiben Sie
          mir über die <TextLink to="/kontakt">Kontaktseite</TextLink>, dann erstelle ich Ihnen ein Angebot.
        </P>
        <P>
          Soll ein ganzes Team geschult werden, passt ein Workshop besser. Mehr dazu steht unter{' '}
          <TextLink to={WORKSHOPS.path}>{WORKSHOPS.name}</TextLink>.
        </P>
      </Section>

      <Section title="Wo Coaching aufhört">
        <P>
          Wenn der Job Sie nicht mehr schlafen lässt, Sie morgens kaum noch aufstehen mögen oder die Erschöpfung auch
          im Urlaub bleibt, reicht Coaching unter Umständen nicht aus. Dann spreche ich das an, und wir überlegen, ob
          die <TextLink to="/stress-burnout-coaching-luebeck">Burnout-Prävention</TextLink> oder eine{' '}
          <TextLink to="/systemische-therapie-luebeck">Therapie</TextLink> der passendere Weg ist.
        </P>
      </Section>

      <Section title="Kosten und Rahmen">
        <P>
          Wenn Sie selbst zahlen, dauert eine Sitzung {PRICES.singleMinutes} Minuten und kostet {PRICES.single}. Sie
          findet in der Praxis in der Lübecker Altstadt oder per Video statt. Beauftragt Ihr Arbeitgeber das Coaching,
          erstelle ich ein individuelles Angebot, der Preis beginnt bei {PRICES.businessFrom} pro Stunde. Einzelheiten
          stehen in der <TextLink to="/preise">Kostenübersicht</TextLink>.
        </P>
      </Section>

      <Faq items={FAQ} />

      <PracticeNote online="coaching" />

      <Cta
        title="Erstgespräch anfragen"
        text="Schreiben Sie mir kurz, vor welcher Frage Sie stehen. Ob Sie privat anfragen oder für Ihr Unternehmen, spielt für den ersten Kontakt keine Rolle."
      />
    </LandingPage>
  </>
);

export default BusinessCoachingPage;
