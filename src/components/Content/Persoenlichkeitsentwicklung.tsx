import Seo, { FaqItem } from '../seo/Seo';
import { Bullets, Cta, Faq, LandingPage, P, PracticeNote, Section, TextLink } from '../blocks/Blocks';
import { COACHING_HUB, PRICES } from '../../site';

const PATH = '/persoenlichkeitsentwicklung-luebeck';
const CRUMBS = [COACHING_HUB, { name: 'Persönlichkeitsentwicklung', path: PATH }];

const FAQ: FaqItem[] = [
  {
    q: 'Ist das Coaching oder Therapie?',
    a: 'Persönlichkeitsentwicklung ist Coaching: Es geht um Ihre Entwicklung und nicht um die Behandlung einer Erkrankung. Ich arbeite dabei mit systemischen Methoden. Im Erstgespräch klären wir, was für Sie passt.',
  },
  {
    q: 'Brauche ich ein klares Ziel?',
    a: 'Nein. Ein Gefühl wie „So soll es nicht bleiben“ genügt für den Anfang. Das Ziel schärfen wir gemeinsam.',
  },
  {
    q: 'Wie viel Zeit muss ich einplanen?',
    a: 'Das bestimmen Sie mit Ihrem Tempo. Zwischen den Terminen nehmen Sie kleine Aufgaben mit, die sich im Alltag erledigen lassen.',
  },
  {
    q: 'Geht das auch online?',
    a: 'Ja, per Video. Mehr dazu steht auf der Seite zum Online-Coaching.',
  },
];

const PersoenlichkeitsentwicklungPage = () => (
  <>
    <Seo
      title="Persönlichkeitsentwicklung in Lübeck | Coaching | Paulina Tolk"
      description="Persönlichkeitsentwicklung in Lübeck: selbstbewusster auftreten, Grenzen setzen, klarer entscheiden. Coaching mit psychologischem Hintergrund, auch online."
      path={PATH}
      image="/persoenlichkeitsentwicklung.jpg"
      crumbs={CRUMBS}
      service={{
        name: 'Persönlichkeitsentwicklung in Lübeck',
        description:
          'Coaching zur Persönlichkeitsentwicklung in Lübeck und online: Selbstvertrauen, Grenzen, Entscheidungen und ein freundlicherer Umgang mit sich selbst.',
        areaServed: ['Lübeck', 'Schleswig-Holstein', 'Deutschland'],
      }}
      faq={FAQ}
    />
    <LandingPage
      title="Persönlichkeitsentwicklung in Lübeck"
      lead="Für Menschen, denen eigentlich nichts fehlt und die trotzdem merken: Da geht noch etwas. Mehr Selbstvertrauen zum Beispiel, klarere Entscheidungen oder ein freundlicherer Umgang mit sich selbst."
      crumbs={CRUMBS}
      image="/persoenlichkeitsentwicklung.jpg"
    >
      <Section title="Wann Persönlichkeitsentwicklung passt">
        <Bullets
          items={[
            'Sie möchten selbstbewusster auftreten und deutlicher sagen, was Sie meinen.',
            'Sie stehen vor einer Entscheidung und drehen sich im Kreis.',
            'Sie sagen zu oft Ja und ärgern sich hinterher darüber.',
            'Sie nehmen sich immer wieder dasselbe vor, und nach zwei Wochen ist alles beim Alten.',
            'Sie sind sehr streng mit sich und würden gern nachsichtiger werden.',
          ]}
        />
      </Section>

      <Section title="Wie ich arbeite">
        <P>
          Wir fangen bei dem an, was da ist. Was ist Ihnen wichtig? Was können Sie gut, auch wenn Sie es selbst kaum
          noch bemerken? Und in welchen Situationen handeln Sie gegen das, was Sie eigentlich wollen?
        </P>
        <P>
          Aus den Antworten machen wir kleine Vorhaben für Ihren Alltag. Kein Fünfjahresplan, eher ein Versuch für die
          kommende Woche: im Meeting einmal widersprechen, eine Bitte ablehnen, einen Abend freihalten. Danach schauen
          wir, wie es war.
        </P>
        <P>
          Perfekt werden müssen Sie dabei nicht. Es geht darum, dass Ihre Entscheidungen zu Ihnen passen und Ihr
          Selbstvertrauen auch dann hält, wenn etwas schiefgeht.
        </P>
      </Section>

      <Section title="Ablauf">
        <P>
          Im Erstgespräch klären wir, worum es Ihnen geht und in welche Richtung Sie wollen. In den folgenden
          Sitzungen machen wir eine Bestandsaufnahme Ihrer Werte, Stärken und Gewohnheiten und leiten daraus ab, was
          sich konkret ändern soll. Sie probieren es aus, wir werten aus und passen an. Rückschläge gehören dazu, wir
          planen sie gleich mit ein.
        </P>
      </Section>

      <Section title="Woran wir häufig arbeiten">
        <Bullets
          items={[
            'Sicherer auftreten und klarer kommunizieren',
            'Grenzen setzen und Nein sagen',
            'Selbstmitgefühl und Selbstfürsorge',
            'Prioritäten setzen und Entscheidungen treffen',
            'Gewohnheiten aufbauen, die Kraft geben und keine kosten',
          ]}
        />
        <P>
          Wenn es vor allem um Ihren Beruf geht, lesen Sie bei{' '}
          <TextLink to="/business-coaching-luebeck">Coaching für Beruf und Führung</TextLink> weiter. Steht der Stress
          im Vordergrund, passt <TextLink to="/stress-burnout-coaching-luebeck">Stress und Burnout-Prävention</TextLink>{' '}
          besser. Einen Überblick über alle Angebote finden Sie unter{' '}
          <TextLink to={COACHING_HUB.path}>{COACHING_HUB.name}</TextLink>.
        </P>
      </Section>

      <Section title="Kosten und Rahmen">
        <P>
          Häufig starten wir mit einem Termin alle ein bis zwei Wochen und passen den Abstand an Ihre Ziele an. Eine
          Sitzung dauert {PRICES.singleMinutes} Minuten und kostet {PRICES.single}. Sie zahlen selbst, Einzelheiten
          stehen in der <TextLink to="/preise">Kostenübersicht</TextLink>.
        </P>
      </Section>

      <Faq items={FAQ} />

      <PracticeNote online="coaching" />

      <Cta
        title="Erstgespräch anfragen"
        text="Schreiben Sie mir kurz, was Sie verändern oder klären möchten. Ein paar Stichworte genügen."
      />
    </LandingPage>
  </>
);

export default PersoenlichkeitsentwicklungPage;
