import Seo, { FaqItem } from '../seo/Seo';
import { Bullets, Cta, Faq, LandingPage, P, PracticeNote, Section, Steps, TextLink } from '../blocks/Blocks';

const PATH = '/hypnose-luebeck';
const CRUMBS = [
  { name: 'Leistungen', path: '/leistungen' },
  { name: 'Hypnose', path: PATH },
];

const FAQ: FaqItem[] = [
  {
    q: 'Bin ich in Hypnose weg oder kontrolllos?',
    a: 'Nein. Hypnose ist meist ein entspannter, konzentrierter Zustand, in dem Sie viel mitbekommen. Sie können jederzeit sprechen, sich bewegen oder die Sitzung beenden.',
  },
  {
    q: 'Kann jede Person hypnotisiert werden?',
    a: 'Die meisten Menschen lassen sich gut anleiten. Wichtiger als Begabung sind Vertrauen, ein Gefühl von Sicherheit und ein klares Ziel.',
  },
  {
    q: 'Wie viele Sitzungen braucht man?',
    a: 'Das hängt vom Thema ab. Nach den ersten Terminen besprechen wir, was sinnvoll ist.',
  },
  {
    q: 'Ist Hypnose gefährlich?',
    a: 'Verantwortungsvoll angewendet und bei passendem Anliegen ist Hypnose in der Regel sicher. Ob etwas dagegen spricht, klären wir im Vorgespräch.',
  },
];

const HypnosePage = () => (
  <>
    <Seo
      title="Hypnose in Lübeck | Klinische Hypnose (M.E.G.) | Paulina Tolk"
      description="Hypnose in Lübeck als Teil der Therapie: bei Stress, innerer Unruhe und Blockaden. Ohne Show, Sie behalten die Kontrolle. Vorgespräch anfragen."
      path={PATH}
      image="/clouds-4811772_1280.jpg"
      crumbs={CRUMBS}
      service={{
        name: 'Hypnose in Lübeck',
        description:
          'Klinische Hypnose als ergänzende Methode in der Therapie: bei Stress, innerer Unruhe, Blockaden und Fragen des Selbstwerts.',
      }}
      faq={FAQ}
    />
    <LandingPage
      title="Hypnose in Lübeck"
      lead="Mit Bühnenhypnose hat das nichts zu tun. Hypnose ist ein Zustand konzentrierter Entspannung, in dem Sie wach bleiben und alles mitbekommen. Ich setze sie als Ergänzung zur Therapie ein."
      crumbs={CRUMBS}
      image="/clouds-4811772_1280.jpg"
    >
      <Section title="Was Hypnose ist und was nicht">
        <P>
          Sie kennen den Zustand vermutlich schon: wenn Sie so in ein Buch vertieft sind, dass Sie die Zeit vergessen.
          In der Hypnose führe ich Sie gezielt in diese Art der Aufmerksamkeit. Sie macht es leichter, an innere
          Bilder, Gefühle und Fähigkeiten heranzukommen, die im Alltagsstress untergehen.
        </P>
        <P>
          Ich kann Sie in Hypnose zu nichts bringen, was Sie nicht wollen. Bei mir ist sie außerdem immer in Gespräche
          eingebettet: Wir bereiten jede Sitzung vor und besprechen sie nach.
        </P>
      </Section>

      <Section title="Wofür ich Hypnose einsetze">
        <P>Hypnose kann sinnvoll sein, wenn Sie</P>
        <Bullets
          items={[
            'sich innerlich angespannt oder getrieben fühlen,',
            'bestimmte Reaktionen schwer steuern können, etwa Angst oder Grübeln,',
            'an einem Thema festhängen, zum Beispiel am Aufschieben oder an Selbstzweifeln,',
            'mehr innere Ruhe und Stabilität entwickeln möchten.',
          ]}
        />
        <P>
          Typische Themen sind Stress und Anspannung, Selbstwert, situationsbezogene Ängste und Schlafprobleme, die mit
          Stress zusammenhängen. Wie ich bei Angst sonst arbeite, lesen Sie unter{' '}
          <TextLink to="/angst-innere-unruhe-luebeck">Angst und innere Unruhe</TextLink>.
        </P>
      </Section>

      <Section title="Ablauf einer Hypnose-Sitzung">
        <Steps
          items={[
            'Vorgespräch: Wir klären Ihr Ziel, Ihre Erwartungen und ob etwas gegen Hypnose spricht.',
            'Vorbereitung: Sie lernen, einen inneren Ort der Sicherheit aufzusuchen, auf den Sie jederzeit zurückgreifen können.',
            'Hypnose: Ich leite Sie an, und wir arbeiten konzentriert an Ihrem Thema.',
            'Nachgespräch: Wir besprechen, was Sie erlebt haben und was Sie davon in den Alltag mitnehmen.',
          ]}
        />
      </Section>

      <Section title="Grenzen und Kosten">
        <P>
          Hypnose passt nicht zu jedem Menschen und nicht zu jedem Thema. Ich sage Ihnen ehrlich, ob ich sie für Ihr
          Anliegen geeignet finde oder ob ein anderer Weg besser passt.
        </P>
        <P>
          Ausgebildet bin ich in klinischer Hypnose und Hypnotherapie bei der M.E.G., der Milton Erickson Gesellschaft
          für Klinische Hypnose. Mehr zu meinem Werdegang steht unter <TextLink to="/uebermich">Über mich</TextLink>.
        </P>
        <P>
          Die Sitzungen sind Selbstzahlerleistungen. Die Preise finden Sie in der{' '}
          <TextLink to="/preise">Kostenübersicht</TextLink>.
        </P>
      </Section>

      <Faq items={FAQ} />

      <PracticeNote />

      <Cta
        title="Vorgespräch zur Hypnose anfragen"
        text="Schreiben Sie mir kurz, was Sie erreichen möchten. Ich sage Ihnen ehrlich, ob Hypnose dafür geeignet ist."
        primaryLabel="Vorgespräch anfragen"
      />
    </LandingPage>
  </>
);

export default HypnosePage;
