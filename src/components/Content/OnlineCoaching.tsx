import Seo, { FaqItem } from '../seo/Seo';
import { Bullets, Cta, Faq, LandingPage, P, Section, TextLink } from '../blocks/Blocks';
import { COACHING_HUB, PRICES } from '../../site';

const PATH = '/online-coaching';
const CRUMBS = [COACHING_HUB, { name: 'Online-Coaching', path: PATH }];

const FAQ: FaqItem[] = [
  {
    q: 'Was brauche ich für das Online-Coaching?',
    a: 'Einen Laptop, ein Tablet oder ein Smartphone mit Kamera und Mikrofon, eine stabile Internetverbindung und einen Ort, an dem Sie ungestört sprechen können.',
  },
  {
    q: 'Ist das Gespräch vertraulich?',
    a: 'Ja. Für Videotermine gilt dieselbe Vertraulichkeit wie in der Praxis.',
  },
  {
    q: 'Ist auch Therapie online möglich?',
    a: 'Nach Absprache ja, wenn es zu Ihrem Thema und Ihrer Situation passt. Mehr dazu steht auf der Seite Online-Therapie.',
  },
  {
    q: 'Was kostet eine Online-Sitzung?',
    a: `Genauso viel wie in der Praxis: ${PRICES.single} für ${PRICES.singleMinutes} Minuten.`,
  },
];

const OnlineCoachingPage = () => (
  <>
    <Seo
      title="Online-Coaching deutschlandweit | Psychologin Paulina Tolk"
      description="Online-Coaching per Video, deutschlandweit: Persönlichkeitsentwicklung, Beruf, Stress. Vertraulich und ohne Anfahrt, mit Psychologin (M.Sc.) Paulina Tolk."
      path={PATH}
      image="/forestBeach.jpg"
      crumbs={CRUMBS}
      service={{
        name: 'Online-Coaching und Persönlichkeitsentwicklung',
        description:
          'Coaching per Video, deutschlandweit: Persönlichkeitsentwicklung, Beruf und Führung, Stress und Burnout-Prävention.',
        areaServed: ['Deutschland'],
      }}
      faq={FAQ}
    />
    <LandingPage
      title="Online-Coaching: Persönlichkeitsentwicklung per Video"
      lead={`Sie brauchen einen ruhigen Platz, eine stabile Internetverbindung und ${PRICES.singleMinutes} Minuten Zeit. Wo in Deutschland Sie wohnen, spielt keine Rolle.`}
      crumbs={CRUMBS}
      image="/forestBeach.jpg"
    >
      <Section title="Für wen Online-Coaching passt">
        <Bullets
          items={[
            'Sie wohnen nicht in Lübeck oder sind beruflich viel unterwegs.',
            'Ihr Kalender lässt keinen Raum für Anfahrt und Parkplatzsuche.',
            'Sie haben kleine Kinder oder pflegen Angehörige und können schlecht weg.',
            'Sie sprechen in Ihrer gewohnten Umgebung leichter über Persönliches.',
          ]}
        />
      </Section>

      <Section title="So funktioniert es">
        <P>
          Sie schreiben mir, und wir vereinbaren ein Erstgespräch. Vor dem Termin bekommen Sie von mir die Zugangsdaten
          für das Videogespräch. Zur verabredeten Zeit wählen Sie sich ein, mehr ist technisch nicht zu tun.
        </P>
        <P>
          Inhaltlich arbeiten wir wie in der Praxis. Sie schildern Ihr Anliegen, ich frage nach, und wir entwickeln
          Schritte, die Sie bis zum nächsten Mal ausprobieren.
        </P>
      </Section>

      <Section title="Ist das so gut wie vor Ort?">
        <P>
          Ehrlich gesagt: Es ist anders. Im selben Raum entsteht Nähe schneller, und eine Gesprächspause, die dort
          selbstverständlich ist, fühlt sich im Video eher unangenehm an. Dafür sitzen Sie auf Ihrem eigenen Sofa,
          sparen den Weg und können direkt nach der Sitzung notieren, was Ihnen wichtig war.
        </P>
        <P>
          Für Coaching-Themen funktioniert das Format nach meiner Einschätzung gut. Ein Tipp: Planen Sie nach dem
          Termin zehn Minuten ein, bevor Sie das nächste Fenster öffnen. Was wir besprochen haben, braucht einen Moment.
        </P>
      </Section>

      <Section title="Themen im Online-Coaching">
        <P>Alle Coaching-Schwerpunkte sind auch per Video möglich:</P>
        <Bullets
          items={[
            <TextLink to="/persoenlichkeitsentwicklung-luebeck">Persönlichkeitsentwicklung</TextLink>,
            <TextLink to="/business-coaching-luebeck">Coaching für Beruf und Führung</TextLink>,
            <TextLink to="/stress-burnout-coaching-luebeck">Stress und Burnout-Prävention</TextLink>,
          ]}
        />
        <P>
          Einen Überblick finden Sie unter <TextLink to={COACHING_HUB.path}>{COACHING_HUB.name}</TextLink>. Wenn Sie
          etwas belastet und es eher um Therapie als um Coaching geht, lesen Sie bitte unter{' '}
          <TextLink to="/online-therapie">Online-Therapie</TextLink> weiter. Und wenn Sie
          lieber persönlich kommen: Die Praxis liegt in der Lübecker Altstadt, die Anfahrt steht auf der{' '}
          <TextLink to="/kontakt">Kontaktseite</TextLink>.
        </P>
      </Section>

      <Section title="Kosten">
        <P>
          Eine Online-Sitzung dauert {PRICES.singleMinutes} Minuten und kostet {PRICES.single}, genau wie in der
          Praxis. Einzelheiten stehen in der <TextLink to="/preise">Kostenübersicht</TextLink>.
        </P>
      </Section>

      <Faq items={FAQ} />

      <Cta
        title="Online-Erstgespräch anfragen"
        text="Schreiben Sie mir kurz, worum es geht, und wählen Sie im Formular „Online Termin“. Ich melde mich mit Terminvorschlägen."
      />
    </LandingPage>
  </>
);

export default OnlineCoachingPage;
