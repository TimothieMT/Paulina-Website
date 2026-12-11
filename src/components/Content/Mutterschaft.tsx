import Seo, { FaqItem } from '../seo/Seo';
import { Bullets, Cta, Faq, LandingPage, P, PracticeNote, Section, TextLink } from '../blocks/Blocks';
import { PRICES } from '../../site';

const PATH = '/mutterschaft-luebeck';
const CRUMBS = [
  { name: 'Leistungen', path: '/leistungen' },
  { name: 'Mutterschaft', path: PATH },
];

const FAQ: FaqItem[] = [
  {
    q: 'Kann ich mein Baby mitbringen?',
    a: 'Ja, wenn Ihnen das hilft. Wir besprechen vorher, wie die Termine für Sie am besten machbar sind.',
  },
  {
    q: 'Was, wenn ich einfach nur erschöpft bin?',
    a: 'Dann geht es zuerst um Entlastung und darum, wie Sie wieder zu Kräften kommen. Kleine Schritte reichen völlig aus.',
  },
  {
    q: 'Geht das auch online?',
    a: 'Ja, nach Absprache. Für viele Mütter ist ein Videotermin leichter einzurichten als der Weg in die Praxis.',
  },
  {
    q: 'Brauche ich ein konkretes Ziel?',
    a: 'Nein. Wir beginnen mit dem, was gerade am meisten drückt. Ziele ergeben sich unterwegs.',
  },
];

const MutterschaftPage = () => (
  <>
    <Seo
      title="Begleitung für Mütter in Lübeck | Mutterschaft | Paulina Tolk"
      description="Erschöpft, zerrissen, voller Schuldgefühle? Psychologische Begleitung für Mütter in Lübeck und online. Ihr Baby dürfen Sie gern mitbringen."
      path={PATH}
      image="/park.jpg"
      crumbs={CRUMBS}
      service={{
        name: 'Begleitung in der Mutterschaft in Lübeck',
        description:
          'Psychologische Begleitung für Mütter in Lübeck und online: bei Erschöpfung, Schuldgefühlen, Perfektionsdruck und Fragen zur neuen Rolle.',
      }}
      faq={FAQ}
    />
    <LandingPage
      title="Mutterschaft: Begleitung für Mütter in Lübeck"
      lead="Mutter zu werden verändert vieles, auch das, was Sie über sich selbst zu wissen glaubten. Hier dürfen Sie sagen, wie es Ihnen wirklich geht."
      crumbs={CRUMBS}
      image="/park.jpg"
    >
      <Section title="Was Mütter beschäftigt">
        <P>
          Von außen heißt es oft, das sei die schönste Zeit des Lebens. Von innen fühlt es sich nicht immer so an.
          Beides darf wahr sein. Themen, mit denen Sie hier richtig sind:
        </P>
        <Bullets
          items={[
            'Sie suchen Ihren Platz zwischen den eigenen Bedürfnissen und dem, was alle von Ihnen erwarten.',
            'Erschöpfung, Schlafmangel und Gereiztheit bestimmen Ihre Tage.',
            'Schuldgefühle und der Anspruch, alles richtig zu machen, lassen Sie nicht los.',
            'Partnerschaft und Elternrolle sind aus dem Gleichgewicht geraten.',
            'Sie bräuchten Unterstützung, und es fällt Ihnen schwer, darum zu bitten.',
          ]}
        />
      </Section>

      <Section title="Wie ich Sie begleite">
        <P>
          Zuerst geht es um Entlastung. Bevor wir über Rollen und Erwartungen sprechen, schauen wir, wo Sie Schlaf,
          Pausen und Hilfe herbekommen. Erst wenn etwas Luft da ist, lohnt sich der Blick auf die größeren Fragen.
        </P>
        <P>
          Dann sortieren wir: Welche Erwartungen sind wirklich Ihre eigenen? Welche Aufgaben lassen sich anders
          verteilen? Was brauchen Sie, um sich selbst nicht ganz aus dem Blick zu verlieren?
        </P>
        <P>
          Sie gehen mit kleinen Schritten nach Hause, die in einen Alltag mit Kind passen. Perfekt muss dabei nichts
          werden.
        </P>
      </Section>

      <Section title="Häufige Themen">
        <Bullets
          items={[
            'Mentale Belastung und Müdigkeit',
            'Selbstzweifel und ein hoher Anspruch an sich selbst',
            <>
              Partnerschaft und Intimität nach der Geburt (siehe auch{' '}
              <TextLink to="/paartherapie-luebeck">Paartherapie</TextLink>)
            </>,
            'Die Balance zwischen Beruf, Familie und Zeit für sich',
            'Gespräche mit Partner, Familie und Umfeld',
          ]}
        />
        <P>
          Wenn die Niedergeschlagenheit über Wochen anhält oder Sie kaum noch Freude empfinden, sprechen Sie bitte
          zusätzlich mit Ihrer Hebamme, Ihrer Frauenärztin oder Ihrem Hausarzt. Je früher, desto besser.
        </P>
      </Section>

      <Section title="Kosten und Rahmen">
        <P>
          Wie oft und wie lange wir uns sehen, richten wir nach Ihrem Alltag. Eine Einzelsitzung dauert{' '}
          {PRICES.singleMinutes} Minuten und kostet {PRICES.single}. Die Begleitung ist eine Selbstzahlerleistung,
          Einzelheiten stehen in der <TextLink to="/preise">Kostenübersicht</TextLink>.
        </P>
      </Section>

      <Faq items={FAQ} />

      <PracticeNote online="therapie" />

      <Cta
        title="Erstgespräch anfragen"
        text="Ein kurzer Hinweis zu Ihrer Situation reicht. Alles Weitere besprechen wir gemeinsam."
      />
    </LandingPage>
  </>
);

export default MutterschaftPage;
