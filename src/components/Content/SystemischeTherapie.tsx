import Seo, { FaqItem } from '../seo/Seo';
import { Bullets, Cta, Faq, LandingPage, P, PracticeNote, Section, TextLink } from '../blocks/Blocks';
import { PRICES } from '../../site';

const PATH = '/systemische-therapie-luebeck';
const CRUMBS = [
  { name: 'Leistungen', path: '/leistungen' },
  { name: 'Systemische Therapie', path: PATH },
];

const FAQ: FaqItem[] = [
  {
    q: 'Ist systemische Therapie auch sinnvoll, wenn eigentlich alles okay ist?',
    a: 'Ja. Sie brauchen keine Krise als Eintrittskarte. Sie können auch kommen, weil Sie sich selbst besser verstehen oder in Gesprächen klarer werden möchten.',
  },
  {
    q: 'Muss ich über alles sprechen?',
    a: 'Nein. Sie entscheiden, worüber wir reden und wie tief wir gehen. Was Sie nicht erzählen möchten, bleibt bei Ihnen.',
  },
  {
    q: 'Arbeiten wir nur im Gespräch?',
    a: 'Überwiegend ja. Wenn es passt und Sie das möchten, kommen Übungen oder andere Methoden dazu.',
  },
  {
    q: 'Kann ich auch online Termine machen?',
    a: 'Ja, nach Absprache und wenn es zu Ihrem Thema und Ihrer Situation passt.',
  },
  {
    q: 'Wie schnell merke ich etwas?',
    a: 'Erleichterung stellt sich oft schon ein, wenn die Dinge sortiert sind und ein Plan steht. Bis sich im Alltag dauerhaft etwas ändert, braucht es meist mehrere Sitzungen.',
  },
  {
    q: 'Übernimmt die gesetzliche Krankenkasse die Kosten?',
    a: 'Nein. Ich arbeite als Heilpraktikerin für Psychotherapie in einer Privatpraxis und rechne nicht mit gesetzlichen Krankenkassen ab. Die Sitzungen zahlen Sie selbst.',
  },
];

const SystemischeTherapiePage = () => (
  <>
    <Seo
      title="Systemische Therapie in Lübeck | Privatpraxis Paulina Tolk"
      description="Systemische Therapie in Lübeck für Erwachsene: bei Überforderung, wiederkehrenden Konflikten und Umbrüchen. Privatpraxis in der Altstadt, auch online."
      path={PATH}
      image="/psychotherapie.jpg"
      crumbs={CRUMBS}
      service={{
        name: 'Systemische Therapie in Lübeck',
        description:
          'Systemische Einzeltherapie in Lübeck und online: bei Überforderung, wiederkehrenden Konflikten, Trennung und Neuanfang.',
      }}
      faq={FAQ}
    />
    <LandingPage
      title="Systemische Therapie in Lübeck"
      lead="Für Zeiten, in denen Sie allein nicht mehr weiterkommen: bei Überforderung, nach einer Trennung oder wenn sich derselbe Konflikt zum zehnten Mal wiederholt."
      crumbs={CRUMBS}
      image="/psychotherapie.jpg"
    >
      <Section title="Wann sich ein Gespräch lohnt">
        <P>Sie müssen nicht in einer schweren Krise stecken, um herzukommen. Typische Anlässe sind:</P>
        <Bullets
          items={[
            'Sie fühlen sich seit Wochen überfordert, angespannt oder innerlich unruhig.',
            'Sie geraten immer wieder in ähnliche Konflikte, ob in der Partnerschaft, in der Familie oder bei der Arbeit.',
            'Eine Trennung, ein Jobwechsel oder ein anderer Umbruch hat Ihr Leben durcheinandergebracht.',
            'Sie möchten selbstsicherer werden und besser für Ihre Grenzen einstehen.',
          ]}
        />
      </Section>

      <Section title="Was „systemisch“ bedeutet">
        <P>
          Ich schaue nicht nur auf das Symptom. Mich interessiert, in welchem Zusammenhang es steht: Welche Rolle haben
          Sie in Ihrer Familie? Was erwarten andere von Ihnen, und was erwarten Sie von sich selbst? Wo ist der Druck
          gerade am größten?
        </P>
        <P>
          Die Vergangenheit wälzen wir dabei nicht endlos. Wir sprechen über früher, soweit es Ihnen heute hilft. Am
          Ende soll etwas stehen, das Sie im Alltag ausprobieren können.
        </P>
      </Section>

      <Section title="So läuft die Therapie ab">
        <P>
          Im Erstgespräch erzählen Sie, worum es geht, und wir prüfen, ob wir zueinander passen. Danach legen wir fest,
          woran wir arbeiten. Manchmal ist das Ziel sofort klar. Manchmal geht es zuerst darum, dass Sie wieder Boden
          unter den Füßen bekommen.
        </P>
        <P>
          In den Sitzungen stelle ich viele Fragen, auch ungewohnte. Sie helfen zu erkennen, was Sie festhält und was
          Sie stärkt. Zwischen den Terminen probieren Sie kleine Veränderungen aus: ein Gespräch anders führen, eine
          Bitte ablehnen, eine Entscheidung treffen. Beim nächsten Mal schauen wir, was funktioniert hat und was nicht.
        </P>
      </Section>

      <Section title="Typische Themen">
        <Bullets
          items={[
            'Stress, innere Unruhe und Überforderung',
            'Selbstwert, Grenzen und das Neinsagen',
            'Konflikte in Partnerschaft, Familie oder Beruf',
            'Entscheidungen und Neuanfänge',
            'Rollen, die sich wiederholen, zum Beispiel immer die Verantwortung zu tragen',
            'Bedürfnisse aussprechen, ohne dass es gleich Streit gibt',
          ]}
        />
        <P>
          Für Paare und Familien gibt es eigene Angebote: die <TextLink to="/paartherapie-luebeck">Paartherapie</TextLink>{' '}
          und die <TextLink to="/familientherapie-luebeck">Familientherapie</TextLink>. Steht bei Ihnen die Angst im
          Vordergrund, lesen Sie bei <TextLink to="/angst-innere-unruhe-luebeck">Angst und innere Unruhe</TextLink>{' '}
          weiter.
        </P>
      </Section>

      <Section title="Dauer und Kosten">
        <P>
          Meist beginnen wir mit einem Termin alle ein bis zwei Wochen und vergrößern die Abstände später. Manche
          Themen sind nach wenigen Sitzungen geklärt, andere brauchen mehr Zeit.
        </P>
        <P>
          Eine Einzelsitzung dauert {PRICES.singleMinutes} Minuten und kostet {PRICES.single}. Ich arbeite als
          Heilpraktikerin für Psychotherapie in einer Privatpraxis, die Kosten tragen Sie selbst. Alles Weitere steht in
          der <TextLink to="/preise">Kostenübersicht</TextLink>.
        </P>
      </Section>

      <Faq items={FAQ} />

      <PracticeNote online="therapie" />

      <Cta
        title="Bereit für ein erstes Gespräch?"
        text="Schreiben Sie mir kurz, worum es geht und zu welchen Tageszeiten Sie können. Ein paar Stichworte genügen."
      />
    </LandingPage>
  </>
);

export default SystemischeTherapiePage;
