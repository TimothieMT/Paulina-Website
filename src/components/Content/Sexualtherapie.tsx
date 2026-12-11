import Seo, { FaqItem } from '../seo/Seo';
import { Bullets, Cta, Faq, LandingPage, P, PracticeNote, Section, Steps, TextLink } from '../blocks/Blocks';
import { PRICES } from '../../site';

const PATH = '/sexualtherapie-luebeck';
const CRUMBS = [
  { name: 'Leistungen', path: '/leistungen' },
  { name: 'Sexualtherapie', path: PATH },
];

const FAQ: FaqItem[] = [
  {
    q: 'Müssen beide Partner motiviert sein?',
    a: 'Das hilft, ist aber keine Bedingung. Im Erstgespräch klären wir, was unter Ihren Voraussetzungen machbar ist.',
  },
  {
    q: 'Gibt es eine medizinische Abklärung?',
    a: 'Nicht bei mir. Bei körperlichen Beschwerden ist eine ärztliche Abklärung sinnvoll. In der Therapie arbeiten wir psychologisch und systemisch.',
  },
  {
    q: 'Arbeiten wir auch einzeln?',
    a: 'Ja, wenn es hilfreich ist, zum Beispiel zur Vorbereitung oder Nachbesprechung eines Paartermins. Sie können auch von vornherein allein kommen.',
  },
  {
    q: 'Wie diskret ist die Begleitung?',
    a: 'Alle Gespräche sind vertraulich. Was Sie mir erzählen, bleibt in diesem Raum.',
  },
];

const SexualtherapiePage = () => (
  <>
    <Seo
      title="Sexualtherapie in Lübeck | Einzeln & als Paar | Paulina Tolk"
      description="Sexualtherapie in Lübeck: vertrauliche Gespräche über Lustunterschiede, Leistungsdruck, Schmerzen und Scham. Einzeln oder als Paar, auch online."
      path={PATH}
      image="/sexuality.jpg"
      crumbs={CRUMBS}
      service={{
        name: 'Sexualtherapie in Lübeck',
        description:
          'Sexualtherapie für Einzelpersonen und Paare in Lübeck: bei Lustunterschieden, Leistungsdruck, Schmerzen, Scham und Schwierigkeiten mit Nähe.',
      }}
      faq={FAQ}
    />
    <LandingPage
      title="Sexualtherapie in Lübeck"
      lead="Über Sex zu sprechen fällt den meisten schwer, sogar mit dem Menschen, mit dem sie ihn haben. Hier können Sie es in Ruhe tun, allein oder zu zweit."
      crumbs={CRUMBS}
      image="/sexuality.jpg"
    >
      <Section title="Anlässe für eine Sexualtherapie">
        <Bullets
          items={[
            'Sie haben unterschiedlich viel Lust, und das führt zu Spannungen.',
            'Schmerzen, Scham oder Leistungsdruck belasten Sie.',
            'Nähe und Distanz lassen sich nur schwer ausbalancieren.',
            'Gespräche über Sexualität enden im Streit oder finden gar nicht mehr statt.',
            'Grenzverletzungen oder Unsicherheiten wirken nach.',
          ]}
        />
      </Section>

      <Section title="Was Sie hier erwartet">
        <P>
          Sexualtherapie bei mir heißt: Wir reden. Es ist eine therapeutische Begleitung und keine medizinische
          Behandlung. Übungen, die ich vorschlage, probieren Sie zu Hause aus, allein oder als Paar und nur in Ihrem
          Tempo.
        </P>
        <P>
          Ich höre zu, ohne zu werten. Kommen Sie als Paar, stehe ich auf keiner Seite. Oft hilft es schon zu
          verstehen, wie Lust, Erregung und Anspannung zusammenhängen und warum der Körper unter Druck nicht mitspielt.
        </P>
        <P>
          Darauf bauen wir auf: Was wünschen Sie sich? Was soll anders werden? Und wie sagen Sie es dem anderen so,
          dass es nicht als Vorwurf ankommt?
        </P>
      </Section>

      <Section title="Ablauf">
        <Steps
          items={[
            'Im Erstgespräch klären wir Ihr Anliegen und ob wir zueinander passen.',
            'Wir legen gemeinsam fest, was sich verändern soll.',
            'Wir schauen, was die Schwierigkeit auslöst und aufrechterhält. Das können Erwartungen sein, alte Erfahrungen oder schlicht Stress.',
            'Sie bekommen Übungen und Gesprächshilfen für zu Hause.',
            'Wir besprechen, was sich getan hat, und passen das Vorgehen an.',
          ]}
        />
      </Section>

      <Section title="Häufige Themen">
        <Bullets
          items={[
            'Unterschiedliche Lust und unterschiedliche Bedürfnisse',
            'Schmerzen, Vaginismus, Erektions- oder Erregungsprobleme. Hier begleite ich therapeutisch, die medizinische Abklärung gehört in ärztliche Hände.',
            'Scham, Leistungsdruck und das eigene Körperbild',
            'Nähe und Distanz, Intimität nach einer Krise',
            'Über Wünsche und Grenzen sprechen',
          ]}
        />
        <P>
          Geht es weniger um Sexualität und mehr um die Beziehung insgesamt, passt die{' '}
          <TextLink to="/paartherapie-luebeck">Paartherapie</TextLink> besser.
        </P>
      </Section>

      <Section title="Kosten und Rahmen">
        <P>
          Sie können einzeln oder als Paar kommen. Meist starten wir mit einem Termin alle zwei Wochen und passen den
          Rhythmus bei Bedarf an. Eine Einzelsitzung ({PRICES.singleMinutes} Minuten) kostet {PRICES.single}, eine
          Paarsitzung ({PRICES.multiMinutes} Minuten) {PRICES.multi}. Sexualtherapie ist eine Selbstzahlerleistung,
          Einzelheiten stehen in der <TextLink to="/preise">Kostenübersicht</TextLink>.
        </P>
      </Section>

      <Faq items={FAQ} />

      <PracticeNote />

      <Cta
        title="Erstgespräch anfragen"
        text="Schreiben Sie kurz, worum es geht. Sie müssen nichts im Detail schildern, ein paar Stichworte genügen."
      />
    </LandingPage>
  </>
);

export default SexualtherapiePage;
