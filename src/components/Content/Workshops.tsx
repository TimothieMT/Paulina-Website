import Seo, { FaqItem } from '../seo/Seo';
import { Bullets, Cta, Faq, LandingPage, P, Section, Steps, TextLink } from '../blocks/Blocks';
import { COACHING_HUB, WORKSHOPS } from '../../site';

const PATH = WORKSHOPS.path;
const CRUMBS = [COACHING_HUB, WORKSHOPS];

const FAQ: FaqItem[] = [
  {
    q: 'Welche Themen sind möglich?',
    a: 'Beispiele sind Burnout-Prävention, Stressbewältigung sowie Kommunikation und Konflikte im Team. Sie können auch ein eigenes Thema mitbringen. Im Vorgespräch klären wir, ob ich dafür die Richtige bin.',
  },
  {
    q: 'Wie lange dauert ein Workshop, und wie groß darf die Gruppe sein?',
    a: 'Das richtet sich nach Ihrem Bedarf. Feste Formate gibt es nicht. Dauer und Gruppengröße legen wir im Vorgespräch fest.',
  },
  {
    q: 'Kommen Sie zu uns ins Unternehmen?',
    a: 'Ja. Der Workshop kann bei Ihnen vor Ort oder online stattfinden. Bei längerer Anfahrt kommen Fahrtkosten und der zusätzliche Zeitaufwand hinzu. Beides steht gesondert im Angebot.',
  },
  {
    q: 'Was kostet ein Workshop?',
    a: 'Das hängt von Thema, Dauer, Gruppengröße und Anfahrt ab. Nach dem Vorgespräch erhalten Sie ein schriftliches Angebot.',
  },
  {
    q: 'Wer leitet den Workshop?',
    a: 'Ich selbst. Ich bin Psychologin (M.Sc., Freie Universität Berlin), in systemischer Therapie und Beratung weitergebildet und habe bereits Workshops geleitet.',
  },
];

const WorkshopsPage = () => (
  <>
    <Seo
      title="Workshops für Unternehmen | Burnout-Prävention | Paulina Tolk"
      description="Workshops für Teams und Führungskräfte: Burnout-Prävention, Stressbewältigung, Kommunikation und Konflikte. Vor Ort oder online, zu Ihrem Thema."
      path={PATH}
      crumbs={CRUMBS}
      service={{
        name: 'Workshops für Unternehmen',
        description:
          'Workshops für Teams und Führungskräfte zu Burnout-Prävention, Stressbewältigung, Kommunikation und Konflikten im Team. Im Unternehmen vor Ort oder online. Thema, Dauer und Gruppengröße nach Absprache.',
        areaServed: ['Lübeck', 'Schleswig-Holstein', 'Deutschland'],
      }}
      faq={FAQ}
    />
    <LandingPage
      title="Workshops für Unternehmen"
      lead="Für Teams und Führungskräfte, die sich mit Stress, Belastung oder dem Miteinander im Arbeitsalltag beschäftigen wollen. Das Thema bringen Sie mit, den Workshop arbeite ich dafür aus."
      crumbs={CRUMBS}
    >
      <Section title="Für wen das gedacht ist">
        <P>
          Sie führen ein Unternehmen, eine Abteilung oder ein Team und möchten Ihre Mitarbeitenden zu einem Thema
          schulen, das im Alltag zu kurz kommt. Vielleicht häufen sich die Krankmeldungen, vielleicht knirscht es
          zwischen zwei Abteilungen, vielleicht wollen Sie vorsorgen, bevor es so weit ist.
        </P>
        <P>
          Ein Workshop gibt dafür den Rahmen: Eine Gruppe nimmt sich Zeit für ein Thema, bekommt das nötige
          Hintergrundwissen und probiert aus, was sie danach im Arbeitsalltag anders machen will.
        </P>
      </Section>

      <Section title="Mögliche Themen">
        <Bullets
          items={[
            'Burnout-Prävention: Warnzeichen erkennen, bei sich selbst und im Team, und gegensteuern, bevor jemand ausfällt.',
            'Stressbewältigung: was Dauerstress mit Körper und Kopf macht und was im Arbeitsalltag wirklich entlastet.',
            'Kommunikation im Team: Rückmeldung geben, Kritik ansprechen, Missverständnisse früh klären.',
            'Konflikte im Team: wie sie entstehen, warum sie sich festfahren und wie man wieder ins Gespräch kommt.',
          ]}
        />
        <P>
          Das sind Beispiele. Wenn Ihr Unternehmen ein anderes Thema beschäftigt, bringen Sie es mit. Im Vorgespräch
          klären wir, ob ich dafür die Richtige bin, und wenn nicht, sage ich es Ihnen.
        </P>
      </Section>

      <Section title="So entsteht Ihr Workshop">
        <Steps
          items={[
            'Vorgespräch: Sie schildern den Anlass, wer teilnehmen soll und was die Gruppe am Ende mitnehmen soll.',
            'Konzept und Angebot: Ich arbeite den Workshop für Ihr Thema aus und schicke Ihnen ein Angebot mit Inhalt, Dauer und Preis.',
            'Durchführung: bei Ihnen im Unternehmen oder online, zum vereinbarten Termin.',
            'Nachbereitung: Auf Wunsch besprechen wir anschließend, wie es gelaufen ist und ob ein weiterer Termin sinnvoll ist.',
          ]}
        />
      </Section>

      <Section title="Ort, Dauer und Gruppengröße">
        <P>
          Feste Formate gibt es nicht. Wie lange der Workshop dauert und wie viele Personen teilnehmen, richtet sich
          nach Ihrem Bedarf. Beides legen wir im Vorgespräch fest.
        </P>
        <P>
          Auch beim Ort bin ich flexibel: Ich komme zu Ihnen ins Unternehmen, oder der Workshop findet online statt.
          Bei längerer Anfahrt kommen Fahrtkosten und der zusätzliche Zeitaufwand hinzu. Beides weise ich im Angebot
          gesondert aus.
        </P>
      </Section>

      <Section title="Was ein Workshop nicht ist">
        <P>
          Ein Workshop ist Schulung und Vorsorge, keine Therapie und keine Behandlung. Niemand muss vor Kolleginnen
          und Kollegen Persönliches erzählen, und was Einzelne mir anvertrauen, gebe ich nicht an die Geschäftsführung
          weiter.
        </P>
        <P>
          Zeigt sich im Workshop, dass jemand allein mehr Unterstützung braucht, spreche ich das unter vier Augen an.
          Dafür gibt es das Einzelcoaching zur{' '}
          <TextLink to="/stress-burnout-coaching-luebeck">Burnout-Prävention</TextLink> oder eine{' '}
          <TextLink to="/systemische-therapie-luebeck">Therapie</TextLink>.
        </P>
      </Section>

      <Section title="Kosten">
        <P>
          Einen festen Preis gibt es nicht, weil er von Thema, Dauer, Gruppengröße und Anfahrt abhängt. Nach dem
          Vorgespräch erhalten Sie ein schriftliches Angebot, in dem die einzelnen Posten stehen.
        </P>
        <P>
          Sie möchten keine Gruppe schulen, sondern einer Führungskraft oder einem Teammitglied eine Begleitung
          ermöglichen? Dafür gibt es das{' '}
          <TextLink to="/business-coaching-luebeck">Coaching für Beruf und Führung</TextLink>, das Sie als Arbeitgeber
          beauftragen können.
        </P>
      </Section>

      <Faq items={FAQ} />

      <Cta
        title="Workshop anfragen"
        text="Schreiben Sie mir kurz, um welches Thema es geht und wie groß die Gruppe ungefähr ist. Im Kontaktformular können Sie dafür „Anfrage für ein Unternehmen“ auswählen. Ich melde mich für ein Vorgespräch."
        primaryLabel="Workshop anfragen"
        showPrices={false}
      />
    </LandingPage>
  </>
);

export default WorkshopsPage;
