import Seo, { FaqItem } from '../seo/Seo';
import { Bullets, Cta, Faq, LandingPage, P, PracticeNote, Section, TextLink } from '../blocks/Blocks';
import { PRICES } from '../../site';

const PATH = '/angst-innere-unruhe-luebeck';
const CRUMBS = [
  { name: 'Leistungen', path: '/leistungen' },
  { name: 'Angst & innere Unruhe', path: PATH },
];

const FAQ: FaqItem[] = [
  {
    q: 'Was, wenn ich Angst habe, über die Angst zu sprechen?',
    a: 'Das ist verständlich und kein Hindernis. Wir fangen dort an, wo es für Sie aushaltbar ist, und Sie bestimmen, wie weit wir gehen.',
  },
  {
    q: 'Muss ich Medikamente nehmen?',
    a: 'Das entscheide nicht ich. Ob Medikamente sinnvoll sind, klären Sie mit Ihrer Ärztin oder Ihrem Arzt. Bei mir geht es um Gespräche und um Strategien für den Alltag.',
  },
  {
    q: 'Wie schnell wird es besser?',
    a: 'Das ist unterschiedlich. Manche spüren früh Erleichterung, sobald sie verstehen, was in ihnen vorgeht, und die ersten Übungen greifen. Bis es stabil bleibt, braucht es meist mehrere Sitzungen.',
  },
  {
    q: 'Kann das auch online funktionieren?',
    a: 'Ja, nach Absprache. Voraussetzung ist, dass es zu Ihrem Thema passt und Sie sich vor dem Bildschirm wohlfühlen.',
  },
];

const AngstUnruhePage = () => (
  <>
    <Seo
      title="Hilfe bei Angst & innerer Unruhe in Lübeck | Paulina Tolk"
      description="Wenn Grübeln, Panik oder ständige Anspannung den Alltag bestimmen: therapeutische Begleitung bei Angst und innerer Unruhe in Lübeck und online."
      path={PATH}
      image="/angstbewältigung.jpg"
      crumbs={CRUMBS}
      service={{
        name: 'Therapie bei Angst und innerer Unruhe in Lübeck',
        description:
          'Therapeutische Begleitung bei Angst, Grübeln, Panikgefühlen und innerer Unruhe in Lübeck und online.',
      }}
      faq={FAQ}
    />
    <LandingPage
      title="Angst und innere Unruhe: Hilfe in Lübeck"
      lead="Angst kann laut sein, wie Herzrasen mitten in der Supermarktschlange. Oder leise, als Grübeln, das nachts nicht aufhört. In beiden Fällen lässt sich etwas tun."
      crumbs={CRUMBS}
      image="/angstbewältigung.jpg"
    >
      <Section title="Woran Sie merken, dass es zu viel wird">
        <P>
          Ein gewisses Maß an Angst gehört zum Leben. Unterstützung ist sinnvoll, wenn die Angst Ihren Alltag bestimmt,
          zum Beispiel so:
        </P>
        <Bullets
          items={[
            'Ihre Gedanken kreisen ständig um das, was schiefgehen könnte.',
            'Sie schlafen schlecht und kommen auch tagsüber nicht zur Ruhe.',
            'Ihr Körper schlägt Alarm, mit Herzrasen, Enge oder Schwindel, obwohl keine Gefahr da ist.',
            'Sie meiden Orte, Situationen oder Gespräche, die früher kein Problem waren.',
            'Sie sind schneller gereizt und erschöpft, als Sie es von sich kennen.',
          ]}
        />
        <P>
          Körperliche Beschwerden lassen Sie bitte zuerst ärztlich abklären. Wenn organisch alles in Ordnung ist, sind
          Sie bei mir richtig.
        </P>
      </Section>

      <Section title="Warum Angst so hartnäckig ist">
        <P>
          Angst ist zunächst ein Schutzprogramm. Der Körper macht sich bereit für Flucht oder Kampf, auch wenn bloß
          eine Präsentation ansteht. Das fühlt sich bedrohlich an, ist für sich genommen aber ungefährlich.
        </P>
        <P>
          Schwierig wird es, wenn wir anfangen, der Angst aus dem Weg zu gehen. Wer nicht mehr Bus fährt, hat heute
          seine Ruhe und nächste Woche noch mehr Angst vor dem Bus. Diesen Kreislauf schauen wir uns gemeinsam an.
        </P>
      </Section>

      <Section title="Wie wir daran arbeiten">
        <P>
          Zuerst sortieren wir: Wann tritt die Angst auf, was geht ihr voraus, was tun Sie dann? Schon dieser Überblick
          nimmt oft etwas Druck heraus.
        </P>
        <P>
          Danach bekommen Sie Werkzeug an die Hand. Das sind Atem- und Körperübungen, die Ihr Nervensystem beruhigen,
          und Wege, aus dem Grübeln auszusteigen. Dazu kommt ein Plan, wie Sie sich dem, was Sie meiden, in kleinen
          Schritten wieder nähern. Das Tempo bestimmen Sie.
        </P>
        <P>
          Manchmal zeigt sich unterwegs, dass hinter der Angst schlicht zu viel Druck steckt. Dann geht es auch darum,
          Grenzen zu setzen. Ergänzend kann <TextLink to="/hypnose-luebeck">Hypnose</TextLink> helfen, zur Ruhe zu
          kommen.
        </P>
      </Section>

      <Section title="Was sich verändern kann">
        <Bullets
          items={[
            'Weniger Grübeln und mehr ruhige Momente',
            'Besser einschlafen und abschalten',
            'Wieder tun, was Sie lange vermieden haben',
            'Mehr Vertrauen in sich und den eigenen Körper',
            'Ein Alltag, in dem die Angst nicht mehr das Sagen hat',
          ]}
        />
        <P>
          Versprechen kann ich Ihnen das nicht, denn jede Angst hat ihre eigene Geschichte. Es sind aber Ziele, an
          denen wir gemeinsam arbeiten können.
        </P>
      </Section>

      <Section title="Kosten und Rahmen">
        <P>
          Meist starten wir mit Terminen alle ein bis zwei Wochen und stimmen den Rhythmus dann auf Ihre Belastung ab.
          Eine Sitzung dauert {PRICES.singleMinutes} Minuten und kostet {PRICES.single}. Die Begleitung ist eine
          Selbstzahlerleistung, Einzelheiten stehen in der <TextLink to="/preise">Kostenübersicht</TextLink>.
        </P>
      </Section>

      <Faq items={FAQ} />

      <Section title="In einer akuten Krise">
        <P>
          Meine Praxis ist keine Notfallstelle. Wenn Sie sich in akuter Not befinden, wählen Sie bitte den Notruf 112
          oder rufen Sie die TelefonSeelsorge an (0800 111 0 111, kostenlos und rund um die Uhr). Weitere Anlaufstellen
          finden Sie auf der <TextLink to="/kontakt">Kontaktseite</TextLink>.
        </P>
      </Section>

      <PracticeNote online="therapie" />

      <Cta
        title="Erstgespräch anfragen"
        text="Sie müssen nichts perfekt formulieren. Ein kurzer Satz dazu, wie es Ihnen gerade geht, reicht."
      />
    </LandingPage>
  </>
);

export default AngstUnruhePage;
