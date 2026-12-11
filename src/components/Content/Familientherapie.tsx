import Seo, { FaqItem } from '../seo/Seo';
import { Bullets, Cta, Faq, LandingPage, P, PracticeNote, Section, TextLink } from '../blocks/Blocks';
import { PRICES } from '../../site';

const PATH = '/familientherapie-luebeck';
const CRUMBS = [
  { name: 'Leistungen', path: '/leistungen' },
  { name: 'Familientherapie', path: PATH },
];

const FAQ: FaqItem[] = [
  {
    q: 'Müssen immer alle Familienmitglieder dabei sein?',
    a: 'Nicht unbedingt. Manchmal ist es sinnvoller, wenn nur ein Teil der Familie kommt, zum Beispiel die Eltern oder ein Elternteil mit einem Kind. Das besprechen wir im Erstgespräch.',
  },
  {
    q: 'Wie beziehen wir Kinder oder Jugendliche ein?',
    a: 'Ihrem Alter entsprechend und mit klaren Absprachen. Kinder sollen wissen, warum sie hier sind, und niemand wird vorgeführt.',
  },
  {
    q: 'Was, wenn jemand nicht mitkommen möchte?',
    a: 'Dann arbeiten wir mit denen, die da sind. Auch in Einzelterminen oder mit einem Teil der Familie lässt sich viel bewegen.',
  },
  {
    q: 'Gibt es Hausaufgaben?',
    a: 'Oft ja, aber kleine: eine Vereinbarung oder eine Übung für den Alltag. Dort entscheidet sich, ob sich etwas ändert.',
  },
];

const FamilientherapiePage = () => (
  <>
    <Seo
      title="Familientherapie & Familienberatung in Lübeck | Paulina Tolk"
      description="Familientherapie in Lübeck bei Dauerstreit, Trennung, Patchwork oder Pubertät. Alle kommen zu Wort, Kinder altersgerecht. Praxis in der Altstadt."
      path={PATH}
      image="/familientherapie.jpg"
      crumbs={CRUMBS}
      service={{
        name: 'Familientherapie und Familienberatung in Lübeck',
        description:
          'Familientherapie und Familienberatung in Lübeck: bei wiederkehrenden Konflikten, Trennung, Patchwork-Fragen und Streit zwischen Eltern und Jugendlichen.',
      }}
      faq={FAQ}
    />
    <LandingPage
      title="Familientherapie und Familienberatung in Lübeck"
      lead="Wenn zu Hause dicke Luft herrscht, alle es spüren und niemand weiß, wie man da wieder herauskommt."
      crumbs={CRUMBS}
      image="/familientherapie.jpg"
    >
      <Section title="Wann Familientherapie hilft">
        <Bullets
          items={[
            'Dieselben Konflikte wiederholen sich oder eskalieren immer schneller.',
            'Es ist unklar, wer wofür zuständig ist und wo die Grenzen liegen.',
            'Geschwisterstreit, Patchwork-Fragen oder Loyalitätskonflikte belasten alle.',
            'Gespräche bestehen fast nur noch aus Vorwürfen oder aus Schweigen.',
            'Eine Trennung, ein Umzug oder eine neue Partnerschaft setzt die Familie unter Druck.',
          ]}
        />
      </Section>

      <Section title="Wie ich mit Familien arbeite">
        <P>
          Ich bin für alle da und stehe auf keiner Seite. In einer Familie hat jede und jeder eine eigene Sicht auf den
          Streit, und meistens haben alle ein Stück recht. Meine Aufgabe ist, dass jede Sicht einmal in Ruhe gehört
          wird.
        </P>
        <P>
          Dabei zeichnet sich nach und nach ein Bild ab: Wer verbündet sich mit wem? Wer vermittelt immer? Wer wird
          laut, und wer zieht sich zurück? Wenn das für alle sichtbar ist, lässt es sich verändern.
        </P>
        <P>
          Kinder und Jugendliche beziehe ich so ein, wie es zu ihrem Alter passt. Eltern bekommen Orientierung und
          Anregungen, die sie zu Hause ausprobieren können.
        </P>
      </Section>

      <Section title="Was in den Sitzungen passiert">
        <P>
          Im Erstgespräch klären wir, worum es geht und wer teilnimmt. Danach schauen wir auf Rollen, Grenzen und
          Erwartungen in Ihrer Familie. Wir verabreden Gesprächsregeln, bei denen sich alle sicher fühlen, und
          treffen konkrete Vereinbarungen für den Alltag, zum Beispiel dazu, wer was übernimmt. Bei den folgenden
          Terminen prüfen wir, was funktioniert und was Sie anpassen sollten.
        </P>
      </Section>

      <Section title="Themen in der Familientherapie">
        <Bullets
          items={[
            'Grenzen, Regeln und Konsequenzen',
            'Geschwisterrivalität und Patchwork-Fragen',
            'Umgang mit Stress, Krankheit oder Krisen',
            'Gespräche zwischen Eltern und Jugendlichen',
            'Zusammenarbeit mit Schule und Umfeld, ohne sich dabei zu überlasten',
          ]}
        />
        <P>
          Wenn es vor allem um Erziehungsfragen geht, schauen Sie sich die Seite zur{' '}
          <TextLink to="/elternschaft-luebeck">Elternschaft</TextLink> an. Für Themen zwischen Ihnen als Paar gibt es
          die <TextLink to="/paartherapie-luebeck">Paartherapie</TextLink>.
        </P>
      </Section>

      <Section title="Kosten und Rahmen">
        <P>
          Familien kommen häufig alle zwei bis drei Wochen, je nach Belastung und Thema. Eine Sitzung mit mehreren
          Personen dauert {PRICES.multiMinutes} Minuten und kostet {PRICES.multi}. Familientherapie ist eine
          Selbstzahlerleistung, Einzelheiten stehen in der <TextLink to="/preise">Kostenübersicht</TextLink>.
        </P>
      </Section>

      <Faq items={FAQ} />

      <PracticeNote>
        <P>Schreiben Sie mir bei der Anfrage, wie viele Personen kommen, damit ich den Termin entsprechend planen kann.</P>
      </PracticeNote>

      <Cta
        title="Erstgespräch anfragen"
        text="Beschreiben Sie kurz Ihr Anliegen und wer teilnehmen soll. Den passenden Rahmen finden wir gemeinsam."
      />
    </LandingPage>
  </>
);

export default FamilientherapiePage;
