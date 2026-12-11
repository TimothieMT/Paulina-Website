import Seo, { FaqItem } from '../seo/Seo';
import { Bullets, Cta, Faq, LandingPage, P, PracticeNote, Section, TextLink } from '../blocks/Blocks';
import { COACHING_HUB, PRICES, WORKSHOPS } from '../../site';

const PATH = '/stress-burnout-coaching-luebeck';
const CRUMBS = [COACHING_HUB, { name: 'Stress & Burnout-Prävention', path: PATH }];

const FAQ: FaqItem[] = [
  {
    q: 'Woran erkenne ich, ob ich noch gestresst oder schon im Burnout bin?',
    a: 'Eine klare Linie gibt es nicht. Ein Hinweis ist, ob Erholung noch wirkt: Wenn ein freies Wochenende Sie wieder auflädt, sind Sie eher im Stress. Wenn auch Urlaub nichts mehr ändert, sollten Sie das ärztlich und therapeutisch abklären lassen.',
  },
  {
    q: 'Bekomme ich Entspannungsübungen?',
    a: 'Auch, wenn Sie das möchten. Atemübungen allein lösen aber selten das Problem. Meist geht es darum, was Sie sich aufladen und warum.',
  },
  {
    q: 'Ich habe keine Zeit für noch einen Termin. Was dann?',
    a: 'Das höre ich als Teil des Themas. Wir können mit größeren Abständen arbeiten oder per Video, damit der Weg entfällt.',
  },
  {
    q: 'Ersetzt das Coaching eine Therapie?',
    a: 'Nein. Coaching ist Vorbeugung für Menschen, die belastet, aber nicht erkrankt sind. Wenn ich den Eindruck habe, dass Sie mehr brauchen, sage ich es Ihnen.',
  },
];

const StressBurnoutPage = () => (
  <>
    <Seo
      title="Stress-Coaching & Burnout-Prävention in Lübeck | Paulina Tolk"
      description="Dauerstress, schlechter Schlaf, keine Erholung mehr? Stress-Coaching und Burnout-Prävention in Lübeck und online, mit psychologischem Hintergrund."
      path={PATH}
      image="/entspannt.jpg"
      crumbs={CRUMBS}
      service={{
        name: 'Stress-Coaching und Burnout-Prävention in Lübeck',
        description:
          'Coaching bei Dauerstress und zur Burnout-Prävention in Lübeck und online: Belastungen erkennen, Grenzen setzen, Erholung wieder möglich machen.',
        areaServed: ['Lübeck', 'Schleswig-Holstein', 'Deutschland'],
      }}
      faq={FAQ}
    />
    <LandingPage
      title="Stress-Coaching und Burnout-Prävention in Lübeck"
      lead="Bevor aus viel zu viel wird: Hier schauen wir uns an, was Sie auslaugt und was Sie ändern können, solange Sie noch Kraft dafür haben."
      crumbs={CRUMBS}
      image="/entspannt.jpg"
    >
      <Section title="Warnzeichen, die Sie ernst nehmen sollten">
        <Bullets
          items={[
            'Sie liegen abends wach und gehen die Aufgaben von morgen durch.',
            'Das Wochenende reicht nicht mehr, um sich zu erholen.',
            'Sie reagieren gereizt auf Kleinigkeiten, gerade bei den Menschen, die Ihnen wichtig sind.',
            'Dinge, die Ihnen früher Freude gemacht haben, fühlen sich wie weitere Termine an.',
            'Sie funktionieren noch, aber es fühlt sich an wie Autopilot.',
          ]}
        />
        <P>
          Keines dieser Zeichen bedeutet für sich genommen, dass Sie krank sind. Zusammen sagen sie aber: So geht es
          auf Dauer nicht weiter.
        </P>
      </Section>

      <Section title="Was wir im Coaching tun">
        <P>
          Am Anfang steht eine nüchterne Bestandsaufnahme. Was kostet Sie Kraft, und was gibt Ihnen welche? Meist
          fällt die Rechnung eindeutig aus, und trotzdem ändert man nichts. Deshalb fragen wir weiter: Was hält Sie
          davon ab, weniger zu machen? Bei vielen ist es der eigene Anspruch, die Angst, jemanden zu enttäuschen, oder
          die Überzeugung, ohne sie gehe es nicht.
        </P>
        <P>
          Dann suchen wir Stellschrauben, an denen Sie wirklich drehen können. Das kann eine Aufgabe sein, die Sie
          abgeben, ein fester Feierabend oder ein Gespräch mit der Chefin, das Sie bisher gescheut haben. Wir bereiten
          solche Schritte vor und sprechen danach darüber, wie es gelaufen ist.
        </P>
        <P>
          Auf Wunsch zeige ich Ihnen Übungen, mit denen Sie Körper und Kopf herunterfahren. Sie ersetzen keine
          Veränderung im Alltag, machen sie aber leichter.
        </P>
      </Section>

      <Section title="Was Coaching nicht leistet">
        <P>
          Burnout-Prävention heißt Vorbeugung. Wenn Sie bereits so erschöpft sind, dass Sie Ihren Alltag kaum noch
          bewältigen, wenn Sie anhaltend niedergeschlagen sind oder körperliche Beschwerden haben, gehört das
          zuerst in ärztliche Hände. Begleitend kann dann eine{' '}
          <TextLink to="/systemische-therapie-luebeck">Therapie</TextLink> sinnvoll sein. Bei starker innerer Unruhe
          und Angst lesen Sie bitte unter <TextLink to="/angst-innere-unruhe-luebeck">Angst und innere Unruhe</TextLink>{' '}
          weiter.
        </P>
        <P>Im Erstgespräch schauen wir gemeinsam, wo Sie gerade stehen. Sie müssen das nicht vorher wissen.</P>
      </Section>

      <Section title="Kosten und Rahmen">
        <P>
          Eine Sitzung dauert {PRICES.singleMinutes} Minuten und kostet {PRICES.single}. Sie können in die Praxis in
          der Lübecker Altstadt kommen oder per Video teilnehmen. Für Unternehmen, die etwas für ihre Mitarbeitenden
          tun möchten, erstelle ich ein Angebot, auch für{' '}
          <TextLink to={WORKSHOPS.path}>Workshops zur Burnout-Prävention</TextLink>. Einzelheiten stehen in der{' '}
          <TextLink to="/preise">Kostenübersicht</TextLink>.
        </P>
      </Section>

      <Faq items={FAQ} />

      <PracticeNote online="coaching" />

      <Cta
        title="Erstgespräch anfragen"
        text="Schreiben Sie mir kurz, wie es Ihnen gerade geht. Sie müssen nichts beschönigen und nichts dramatisieren."
      />
    </LandingPage>
  </>
);

export default StressBurnoutPage;
