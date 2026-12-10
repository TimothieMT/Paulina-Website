import { Box, Typography } from '@mui/material';
import Grid from '@mui/material/Grid2';
import Seo, { FaqItem } from '../seo/Seo';
import { Cta, Faq, LandingPage, P, PracticeNote, Section, TextLink } from '../blocks/Blocks';
import { COACHING_HUB, PRICES } from '../../site';

const PATH = COACHING_HUB.path;
const CRUMBS = [COACHING_HUB];

const AREAS = [
  {
    title: 'Persönlichkeitsentwicklung',
    path: '/persoenlichkeitsentwicklung-luebeck',
    text: 'Selbstbewusster auftreten, Grenzen setzen, Entscheidungen treffen und freundlicher mit sich selbst umgehen.',
  },
  {
    title: 'Coaching für Beruf und Führung',
    path: '/business-coaching-luebeck',
    text: 'Die erste Führungsrolle, ein Konflikt im Team oder die Frage, ob Sie bleiben oder gehen sollen.',
  },
  {
    title: 'Stress und Burnout-Prävention',
    path: '/stress-burnout-coaching-luebeck',
    text: 'Herausfinden, was Sie auslaugt, und gegensteuern, solange Sie noch Kraft dafür haben.',
  },
  {
    title: 'Online-Coaching',
    path: '/online-coaching',
    text: 'Alle Themen per Video, wenn Sie nicht in Lübeck wohnen oder sich den Weg sparen möchten.',
  },
];

const FAQ: FaqItem[] = [
  {
    q: 'Brauche ich ein klares Ziel, bevor ich komme?',
    a: 'Nein. Es reicht, wenn Sie wissen, dass sich etwas ändern soll. Das Ziel zu schärfen ist Teil der ersten Sitzungen.',
  },
  {
    q: 'Wie viele Sitzungen sind üblich?',
    a: 'Das hängt vom Anliegen ab. Für eine einzelne Entscheidung genügen manchmal wenige Termine. Wer an Gewohnheiten oder an seinem Auftreten arbeitet, kommt meist über einen längeren Zeitraum.',
  },
  {
    q: 'Was qualifiziert Sie als Coach?',
    a: 'Ich habe Psychologie studiert (M.Sc., Freie Universität Berlin) und bin in systemischer Therapie und Beratung weitergebildet. „Coach“ ist kein geschützter Titel, deshalb lohnt sich die Frage nach der Ausbildung immer.',
  },
  {
    q: 'Kann mein Arbeitgeber das Coaching bezahlen?',
    a: 'Ja. Die Rechnung kann auf Ihr Unternehmen ausgestellt werden. Sprechen Sie mich bei der Anfrage einfach darauf an.',
  },
  {
    q: 'Ist Coaching auch online möglich?',
    a: 'Ja, per Video und unabhängig davon, wo Sie wohnen.',
  },
];

const CoachingPage = () => (
  <>
    <Seo
      title="Persönlichkeitsentwicklung & Coaching in Lübeck | Paulina Tolk"
      description="Coaching und Persönlichkeitsentwicklung in Lübeck und online: für Beruf, Führung, Stress und persönliche Ziele. Mit psychologischem Hintergrund (M.Sc.)."
      path={PATH}
      image="/persoenlichkeitsentwicklung.jpg"
      crumbs={CRUMBS}
      service={{
        name: 'Persönlichkeitsentwicklung und Coaching in Lübeck',
        description:
          'Coaching und Persönlichkeitsentwicklung in Lübeck und online: persönliche Entwicklung, Beruf und Führung, Stress und Burnout-Prävention.',
        areaServed: ['Lübeck', 'Schleswig-Holstein', 'Deutschland'],
      }}
      faq={FAQ}
    />
    <LandingPage
      title="Persönlichkeitsentwicklung & Coaching in Lübeck"
      lead="Sie stecken in keiner Krise. Sie wollen etwas klären, entscheiden oder besser machen als bisher. Dafür ist dieses Angebot da."
      crumbs={CRUMBS}
    >
      <Section title="Für wen das gedacht ist">
        <P>
          Coaching ist für Menschen, die im Großen und Ganzen gut zurechtkommen und an einer bestimmten Stelle
          weiterkommen wollen. Das kann privat sein oder beruflich. Oft hängt beides zusammen, denn wer im Job nicht
          Nein sagen kann, kann es zu Hause meist auch nicht.
        </P>
        <P>Die vier Schwerpunkte:</P>
        <Grid container spacing={3} component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mt: 1 }}>
          {AREAS.map((area) => (
            <Grid key={area.path} size={{ xs: 12, sm: 6 }} component="li">
              <Box sx={{ backgroundColor: 'background.paper', borderRadius: 2, p: 3, height: '100%', boxSizing: 'border-box' }}>
                <Typography component="h3" sx={{ fontFamily: 'medium, sans-serif', color: 'text.primary', mb: 0.5 }}>
                  <TextLink to={area.path}>{area.title}</TextLink>
                </Typography>
                <Typography component="p" variant="body2">
                  {area.text}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Section>

      <Section title="Was Sie von mir erwarten können">
        <P>
          Ich bin Psychologin (M.Sc.) und systemische Therapeutin und Beraterin. Im Coaching frage ich auf dieselbe Art
          wie in der Therapie, nur mit einem anderen Ziel: Es geht um Ihre Vorhaben und nicht um die Behandlung einer
          Erkrankung.
        </P>
        <P>
          Fertige Ratschläge bekommen Sie von mir selten. Ich stelle Fragen, halte Ihnen gelegentlich einen Spiegel
          vor und sage es auch, wenn ich etwas anders sehe als Sie. Die Entscheidungen treffen Sie.
        </P>
      </Section>

      <Section title="Coaching oder Therapie?">
        <P>
          Die Grenze ist nicht immer scharf, aber sie ist wichtig. Coaching richtet sich an gesunde Menschen mit einem
          Anliegen. Therapie ist das Richtige, wenn Sie seelisch stark belastet sind, etwa durch anhaltende Ängste,
          tiefe Niedergeschlagenheit oder eine Erschöpfung, die nicht mehr weggeht.
        </P>
        <P>
          Weil ich beides anbiete, müssen Sie das nicht vorher allein entscheiden. Wir klären es im Erstgespräch. Und
          wenn sich im Coaching zeigt, dass mehr dahintersteckt, sage ich Ihnen das offen. Meine therapeutischen
          Angebote finden Sie unter <TextLink to="/leistungen">Leistungen</TextLink>.
        </P>
      </Section>

      <Section title="So läuft ein Coaching ab">
        <P>
          Im Erstgespräch schildern Sie Ihr Anliegen, und wir halten fest, was am Ende anders sein soll. Eine Sitzung
          dauert {PRICES.singleMinutes} Minuten. Zwischen den Terminen probieren Sie aus, was wir besprochen haben, und
          bringen Ihre Erfahrungen wieder mit. Wie oft wir uns sehen, legen wir gemeinsam fest.
        </P>
        <P>
          Sie können in die Praxis in der Lübecker Altstadt kommen oder per Video teilnehmen.
        </P>
      </Section>

      <Section title="Für Unternehmen">
        <P>
          Sie möchten einer Führungskraft oder einem Teammitglied ein Coaching ermöglichen? Schreiben Sie mir, dann
          besprechen wir den Rahmen und ich erstelle Ihnen ein Angebot. Was im Coaching gesagt wird, bleibt
          vertraulich zwischen mir und der Person, die ich begleite.
        </P>
      </Section>

      <Section title="Kosten">
        <P>
          Eine Einzelsitzung ({PRICES.singleMinutes} Minuten) kostet {PRICES.single}. Für Unternehmen erstelle ich ein
          individuelles Angebot. Alle Preise stehen in der <TextLink to="/preise">Kostenübersicht</TextLink>.
        </P>
      </Section>

      <Faq items={FAQ} />

      <PracticeNote online="coaching" />

      <Cta
        title="Lassen Sie uns sprechen"
        text="Schreiben Sie mir in zwei, drei Sätzen, worum es geht. Im Erstgespräch finden wir heraus, ob Coaching das Richtige ist und ob wir zueinander passen."
      />
    </LandingPage>
  </>
);

export default CoachingPage;
