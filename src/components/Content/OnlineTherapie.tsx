import Seo, { FaqItem } from '../seo/Seo';
import { Bullets, Cta, Faq, LandingPage, P, Section, TextLink } from '../blocks/Blocks';
import { ONLINE_THERAPY, PRICES } from '../../site';

const PATH = ONLINE_THERAPY.path;
const CRUMBS = [
  { name: 'Leistungen', path: '/leistungen' },
  { name: ONLINE_THERAPY.name, path: PATH },
];

const FAQ: FaqItem[] = [
  {
    q: 'Muss ich in Lübeck oder Schleswig-Holstein wohnen?',
    a: 'Nein. Online-Termine sind von überall in Deutschland möglich. Sie brauchen nur einen Ort, an dem Sie ungestört sprechen können.',
  },
  {
    q: 'Ist ein Videogespräch dasselbe wie ein Termin in der Praxis?',
    a: 'Es ist anders. Im selben Raum entsteht Nähe schneller, dafür entfällt online der Weg, und Sie sitzen in Ihrer vertrauten Umgebung. Ob das Format zu Ihnen und Ihrem Anliegen passt, klären wir im Erstgespräch.',
  },
  {
    q: 'Was brauche ich technisch?',
    a: 'Einen Laptop, ein Tablet oder ein Smartphone mit Kamera und Mikrofon und eine stabile Internetverbindung. Kopfhörer helfen, wenn noch jemand in der Wohnung ist.',
  },
  {
    q: 'Ist das Gespräch vertraulich?',
    a: 'Ja. Für Videotermine gilt dieselbe Vertraulichkeit wie in der Praxis.',
  },
  {
    q: 'Übernimmt die gesetzliche Krankenkasse die Kosten?',
    a: 'Nein. Ich arbeite als Heilpraktikerin für Psychotherapie in einer Privatpraxis und rechne nicht mit gesetzlichen Krankenkassen ab. Die Sitzungen zahlen Sie selbst, online wie vor Ort.',
  },
  {
    q: 'Was ist, wenn es mir sehr schlecht geht?',
    a: 'Dann ist ein Videotermin nicht der richtige Weg. In akuter Not wählen Sie bitte den Notruf 112 oder rufen Sie die TelefonSeelsorge an (0800 111 0 111, kostenlos und rund um die Uhr).',
  },
];

const OnlineTherapiePage = () => (
  <>
    <Seo
      title="Systemische Therapie online, deutschlandweit | Paulina Tolk"
      description="Systemische Therapie und Beratung online per Video, deutschlandweit: für Einzelpersonen und Paare. Privatpraxis von Psychologin (M.Sc.) Paulina Tolk."
      path={PATH}
      image="/titelzwei.jpg"
      crumbs={CRUMBS}
      service={{
        name: 'Systemische Therapie und Beratung online',
        description:
          'Systemische Therapie, Paarberatung und psychologische Beratung per Video, deutschlandweit. Für Einzelpersonen und Paare.',
        areaServed: ['Deutschland'],
      }}
      faq={FAQ}
    />
    <LandingPage
      title="Systemische Therapie und Beratung online"
      lead="Per Video, von überall in Deutschland. Für alle, die nicht in Lübeck wohnen oder für die der Weg in eine Praxis gerade zu viel ist."
      crumbs={CRUMBS}
      image="/titelzwei.jpg"
    >
      <Section title="Für wen Online-Termine passen">
        <Bullets
          items={[
            'In Ihrer Nähe finden Sie niemanden, der systemisch arbeitet.',
            'Sie leben auf dem Land, pendeln oder sind beruflich oft unterwegs.',
            'Kinder, Pflege oder die eigene Gesundheit machen feste Wege schwierig.',
            'Sie und Ihre Partnerin oder Ihr Partner leben an zwei verschiedenen Orten.',
            'Zu Hause fällt es Ihnen leichter, über Persönliches zu sprechen.',
          ]}
        />
      </Section>

      <Section title="Was online gut geht">
        <P>
          Ein Gespräch trägt auch über den Bildschirm. Sie erzählen, ich frage nach, und nach und nach wird klarer, was
          zwischen Ihnen und den Menschen um Sie herum passiert. Das funktioniert per Video bei vielen Anliegen, mit
          denen Menschen auch in die Praxis kommen:
        </P>
        <Bullets
          items={[
            <>
              <TextLink to="/systemische-therapie-luebeck">Systemische Einzeltherapie</TextLink> bei Überforderung,
              nach einer Trennung oder in Umbrüchen
            </>,
            <>
              <TextLink to="/angst-innere-unruhe-luebeck">Angst und innere Unruhe</TextLink>, Grübeln und ständige
              Anspannung
            </>,
            <>
              <TextLink to="/paartherapie-luebeck">Paartherapie und Paarberatung</TextLink>
            </>,
            <>
              <TextLink to="/elternschaft-luebeck">Elternberatung</TextLink> und{' '}
              <TextLink to="/mutterschaft-luebeck">Begleitung für Mütter</TextLink>
            </>,
          ]}
        />
        <P>
          Geht es Ihnen eher um berufliche oder persönliche Ziele als um eine Belastung? Dann passt das{' '}
          <TextLink to="/online-coaching">Online-Coaching</TextLink> besser.
        </P>
      </Section>

      <Section title="Paartherapie und Paarberatung online">
        <P>
          Paare können gemeinsam vor einem Gerät sitzen oder sich von zwei Orten aus zuschalten. Das zweite ist für
          Fernbeziehungen oft die einzige Möglichkeit, überhaupt regelmäßig zu dritt zu sprechen. Was für Sie besser
          passt, besprechen wir vor dem ersten Termin.
        </P>
        <P>
          Eine Bitte vorab: Sorgen Sie dafür, dass in dieser Zeit niemand mithört und keine Kinder hereinkommen. Im
          Streit braucht es einen geschützten Rahmen, auch zu Hause.
        </P>
      </Section>

      <Section title="Wann ein Termin vor Ort besser ist">
        <P>
          Nicht alles gehört vor einen Bildschirm. Wenn Sie in einer akuten Krise stecken, wenn Sie zu Hause nicht frei
          sprechen können oder wenn Ihnen der direkte Kontakt wichtig ist, brauchen Sie Unterstützung in Ihrer Nähe.
          Zeigt sich das im Erstgespräch, sage ich es Ihnen offen und überlege mit Ihnen, an wen Sie sich wenden
          können.
        </P>
        <P>
          Meine Praxis ist keine Notfallstelle. In akuter Not wählen Sie bitte den Notruf 112 oder rufen Sie die
          TelefonSeelsorge an (0800 111 0 111, kostenlos und rund um die Uhr).
        </P>
      </Section>

      <Section title="So läuft es ab">
        <P>
          Sie schreiben mir über das <TextLink to="/kontakt">Kontaktformular</TextLink> und wählen dort „Online
          Termin“. Wir vereinbaren ein Erstgespräch, und vor dem Termin bekommen Sie von mir die Zugangsdaten für das
          Videogespräch.
        </P>
        <P>
          Suchen Sie sich für die Sitzung einen ruhigen Platz und stellen Sie das Telefon stumm. Viele legen sich
          Papier und Stift bereit, weil nach dem Gespräch oft noch ein Gedanke kommt, der festgehalten werden will.
        </P>
      </Section>

      <Section title="Kosten">
        <P>
          Online-Termine kosten dasselbe wie Termine in der Praxis: {PRICES.single} für eine Einzelsitzung von{' '}
          {PRICES.singleMinutes} Minuten, {PRICES.multi} für eine Paarsitzung von {PRICES.multiMinutes} Minuten. Die
          Sitzungen sind eine Selbstzahlerleistung. Einzelheiten stehen in der{' '}
          <TextLink to="/preise">Kostenübersicht</TextLink>.
        </P>
      </Section>

      <Faq items={FAQ} />

      <Section title="Lieber persönlich?">
        <P>
          Die Praxis liegt in der Lübecker Altstadt. Adresse und Anfahrt stehen auf der{' '}
          <TextLink to="/kontakt">Kontaktseite</TextLink>.
        </P>
      </Section>

      <Cta
        title="Online-Erstgespräch anfragen"
        text="Schreiben Sie mir kurz, worum es geht und von wo aus Sie teilnehmen. Ich melde mich mit Terminvorschlägen."
      />
    </LandingPage>
  </>
);

export default OnlineTherapiePage;
