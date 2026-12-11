import Seo, { FaqItem } from '../seo/Seo';
import { Bullets, Cta, Faq, LandingPage, P, PracticeNote, Section, TextLink } from '../blocks/Blocks';
import { PRICES } from '../../site';

const PATH = '/paartherapie-luebeck';
const CRUMBS = [
  { name: 'Leistungen', path: '/leistungen' },
  { name: 'Paartherapie', path: PATH },
];

const FAQ: FaqItem[] = [
  {
    q: 'Müssen wir beide motiviert sein?',
    a: 'Am besten sind beide offen dafür. Wenn eine oder einer von Ihnen zweifelt, ist das ein Thema für das Erstgespräch und kein Ausschlussgrund.',
  },
  {
    q: 'Was, wenn wir im Termin streiten?',
    a: 'Das kommt vor und ist in Ordnung. Ich bekomme dann mit, wie es zwischen Ihnen läuft. Meine Aufgabe ist es, das Gespräch zu verlangsamen und in eine Richtung zu lenken, die Sie weiterbringt.',
  },
  {
    q: 'Können auch Einzeltermine sinnvoll sein?',
    a: 'Manchmal ja, zum Beispiel, um etwas für sich zu sortieren. Das sprechen wir vorher offen zu dritt ab, damit kein Ungleichgewicht entsteht.',
  },
  {
    q: 'Ist Paartherapie nur bei Krisen sinnvoll?',
    a: 'Nein. Sie können auch kommen, bevor es brennt, oder weil Sie Ihre Beziehung weiterentwickeln möchten.',
  },
];

const PaartherapiePage = () => (
  <>
    <Seo
      title="Paartherapie & Paarberatung in Lübeck | Paulina Tolk"
      description="Paartherapie in Lübeck bei Dauerstreit, Distanz, Vertrauensbruch oder Trennungsgedanken. Allparteiliche Begleitung in der Altstadt oder online."
      path={PATH}
      image="/couple.jpg"
      crumbs={CRUMBS}
      service={{
        name: 'Paartherapie und Paarberatung in Lübeck',
        description:
          'Paartherapie und Paarberatung in Lübeck: bei wiederkehrendem Streit, emotionaler Distanz, verletztem Vertrauen und Trennungsfragen.',
      }}
      faq={FAQ}
    />
    <LandingPage
      title="Paartherapie und Paarberatung in Lübeck"
      lead="Für Paare, die sich im Streit verhakt haben, die kaum noch miteinander reden oder nicht wissen, ob sie zusammenbleiben wollen."
      crumbs={CRUMBS}
      image="/couple.jpg"
    >
      <Section title="Wann Paartherapie sinnvoll ist">
        <Bullets
          items={[
            'Der Streit dreht sich im Kreis, und es geht immer um dieselben Themen.',
            'Sie leben nebeneinander her und sprechen fast nur noch über Organisatorisches.',
            'Vertrauen wurde verletzt, etwa durch eine Affäre, durch Lügen oder überschrittene Grenzen.',
            'Seit die Kinder da sind, bleibt vom Paar kaum noch etwas übrig.',
            'Eine große Entscheidung steht an: zusammenbleiben, sich trennen oder neu anfangen.',
          ]}
        />
      </Section>

      <Section title="Meine Rolle: auf keiner Seite">
        <P>
          Ich bin allparteilich. Ich entscheide also nicht, wer recht hat, und ergreife für niemanden Partei. Mich
          interessiert, was zwischen Ihnen beiden abläuft. Wer zieht sich zurück, wenn es schwierig wird, und wer macht
          dann Druck? Was hört die eine, wenn der andere schweigt?
        </P>
        <P>
          Wenn es in der Sitzung laut wird, bremse ich. Sie sollen hier die Gespräche führen können, die zu Hause nicht
          mehr gelingen.
        </P>
      </Section>

      <Section title="Wie die Sitzungen ablaufen">
        <P>
          Im Erstgespräch schildern Sie beide, worum es aus Ihrer Sicht geht und was Sie sich wünschen. Das darf
          unterschiedlich sein, und meistens ist es das auch.
        </P>
        <P>
          Danach schauen wir uns Ihre typischen Streitsituationen genauer an und üben, anders miteinander zu sprechen:
          langsamer, mit weniger Vorwürfen und so, dass beim anderen ankommt, was Sie eigentlich brauchen.
        </P>
        <P>
          Daraus entstehen Vereinbarungen für den Alltag, etwa zum Umgang mit Konflikten, zur Zeit zu zweit oder zur
          Aufteilung der Aufgaben. In den folgenden Terminen prüfen wir, was davon trägt und was Sie anpassen müssen.
        </P>
      </Section>

      <Section title="Themen in der Paartherapie">
        <Bullets
          items={[
            'Streitkultur und die Art, wie Sie miteinander reden',
            <>
              Nähe, Sexualität und Intimität (mehr dazu unter{' '}
              <TextLink to="/sexualtherapie-luebeck">Sexualtherapie</TextLink>)
            </>,
            'Eifersucht, Vertrauen und alte Verletzungen',
            'Mental Load, Rollenverteilung, Herkunfts- und Schwiegerfamilie',
            <>
              Eltern sein und trotzdem Paar bleiben (siehe auch{' '}
              <TextLink to="/elternschaft-luebeck">Elternschaft</TextLink>)
            </>,
          ]}
        />
        <P>
          Auch eine Trennung kann am Ende stehen. Dann begleite ich Sie dabei, sie respektvoll zu klären.
        </P>
      </Section>

      <Section title="Dauer und Kosten">
        <P>
          Häufig beginnen Paare mit einem Termin alle zwei Wochen. Wie viele Sitzungen sinnvoll sind, hängt von Ihrem
          Ziel ab und davon, wie fest sich Ihre Muster eingespielt haben.
        </P>
        <P>
          Eine Paarsitzung dauert {PRICES.multiMinutes} Minuten und kostet {PRICES.multi}. Paartherapie ist eine
          Selbstzahlerleistung. Einzelheiten stehen in der <TextLink to="/preise">Kostenübersicht</TextLink>.
        </P>
      </Section>

      <Faq items={FAQ} />

      <PracticeNote online="therapie" />

      <Cta
        title="Erstgespräch anfragen"
        text="Schreiben Sie mir kurz, worum es geht und wann Sie erreichbar sind. Sie müssen sich vorher nicht einig sein, auch nicht darüber, was eigentlich das Problem ist."
      />
    </LandingPage>
  </>
);

export default PaartherapiePage;
