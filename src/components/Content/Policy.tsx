import { Helmet } from 'react-helmet-async';
import { Box, Typography, Link as MuiLink } from '@mui/material';
import { useInView } from 'react-intersection-observer';
import PageWrapper from '../layout/PageWrapper';



const Policy = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <>
      <Helmet>
        <title>Datenschutzerklärung | Therapie Paulina Tolk, Lübeck</title>
        <meta
          name="description"
          content="Datenschutzerklärung der Praxis von M.Sc. Psych., HP Psych. Paulina Tolk in Lübeck: Informationen zur Verarbeitung Ihrer Daten auf dieser Website."
        />
        <link rel="canonical" href="https://www.therapie-tolk.de/policy" />
      </Helmet>
      <PageWrapper maxWidth="md">
        <Box ref={ref} component="section" aria-labelledby="policy-heading" sx={{ width: '100%' }}>
          {inView && (
            <Box
              component="section"
              aria-labelledby="services-heading"
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                width: '90%',
                p: { xs: 2, sm: 4 },
              }}
            >
              <Box
                sx={{
                  backgroundColor: (t) => t.palette.background.default,
                  width: '100%',
                  maxWidth: { xs: '100%', sm: '70%' },
                  p: { xs: 2, sm: 4 },
                }}
              >
                <Typography variant="h4" component="h1" gutterBottom>
                  <Box
                    component="span"
                    sx={{
                      display: { xs: 'block', sm: 'inline' },
                    }}
                  >
                    Datenschutz
                  </Box>
                  <Box
                    component="span"
                    sx={{
                      display: { xs: 'block', sm: 'inline' },
                    }}
                  >
                    erklärung
                  </Box>
                </Typography>

                <section>
                  <Typography variant="h6" component="h2" gutterBottom sx={{ mt: 4 }}>
                    1. Datenschutz auf einen Blick – Allgemeine Hinweise
                  </Typography>
                  <Typography component="p">
                    Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten
                    passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie
                    persönlich identifiziert werden können. Ausführliche Informationen entnehmen Sie dieser
                    Datenschutzerklärung.
                  </Typography>
                </section>

                <section>
                  <Typography variant="h6" component="h2" gutterBottom sx={{ mt: 4 }}>
                    2. Hosting
                  </Typography>
                  <Typography component="p">
                    Wir hosten die Inhalte unserer Website bei folgendem Anbieter:
                    <br />
                    <strong>Hetzner</strong>
                    <br />
                    Hetzner Online GmbH, Industriestr. 25, 91710 Gunzenhausen
                    <br />
                    Details entnehmen Sie der Datenschutzerklärung von Hetzner:{' '}
                    <MuiLink href="https://www.hetzner.com/de/legal/privacy-policy/" target="_blank" sx={{
                      wordBreak: 'break-word',
                      overflowWrap: 'break-word',
                    }}>
                      https://www.hetzner.com/de/legal/privacy-policy/
                    </MuiLink>
                    <br />
                    Die Nutzung von Hetzner erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Sofern Sie eine
                    entsprechende Einwilligung erteilt haben, erfolgt die Verarbeitung ausschließlich auf Grundlage von
                    Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG.
                  </Typography>
                </section>

                <section>
                  <Typography variant="h6" component="h2" gutterBottom sx={{ mt: 4 }}>
                    Auftragsverarbeitung
                  </Typography>
                  <Typography component="p">
                    Wir haben einen Vertrag über Auftragsverarbeitung (AVV) zur Nutzung des oben genannten Dienstes
                    geschlossen. Dadurch wird sichergestellt, dass die personenbezogenen Daten unserer Websitebesucher nur
                    nach unseren Weisungen und unter Einhaltung der DSGVO verarbeitet werden.
                  </Typography>
                </section>

                <section>
                  <Typography variant="h6" component="h2" gutterBottom sx={{ mt: 4 }}>
                    3. Allgemeine Hinweise und Pflichtinformationen Datenschutz
                  </Typography>
                  <Typography component="p">
                    Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst und behandeln diese vertraulich und gemäß
                    den gesetzlichen Datenschutzvorschriften. Bei der Nutzung unserer Website werden verschiedene
                    personenbezogene Daten erhoben, die in dieser Datenschutzerklärung erläutert werden. Bitte beachten
                    Sie, dass bei der Datenübertragung im Internet Sicherheitslücken bestehen können, sodass ein
                    vollständiger Schutz nicht gewährleistet werden kann.
                  </Typography>
                </section>

                <section>
                  <Typography variant="h6" component="h2" gutterBottom sx={{ mt: 4 }}>
                    Besondere Kategorien personenbezogener Daten (Gesundheitsdaten)
                  </Typography>
                  <Typography component="p">
                    Da es sich um eine psychotherapeutische Praxis handelt, verarbeiten wir im Rahmen der
                    Terminvereinbarung und Behandlung auch sensible Gesundheitsdaten. Diese Daten unterliegen einem
                    besonderen Schutz und werden ausschließlich auf Grundlage Ihrer ausdrücklichen Einwilligung oder
                    gesetzlicher Vorgaben verarbeitet.
                  </Typography>
                </section>

                <section>
                  <Typography variant="h6" component="h2" gutterBottom sx={{ mt: 4 }}>
                    Hinweis zur verantwortlichen Stelle
                  </Typography>
                  <Typography component="p">
                    Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:
                  </Typography>
                  <Typography component="p">
                    M.Sc. Psych., HP Psych. Paulina Tolk
                    <br />
                    Systemische Therapeutin und Beraterin (SG)
                    <br />
                    Praxis für Psychotherapie
                    <br />
                    Beckergrube 2
                    <br />
                    23552 Lübeck
                    <br />
                    Mobil:{' '}
                    <MuiLink href="tel:+49157 55504410" underline="none" color={"#737373"}>
                      0157 55504410
                    </MuiLink>
                    <br />
                    E-Mail:{' '}
                    <MuiLink href="mailto:therapie.tolk@gmail.com" underline="none" color={"#737373"}>
                      therapie.tolk@gmail.com
                    </MuiLink>
                  </Typography>
                </section>

                <section>
                  <Typography variant="h6" component="h2" gutterBottom sx={{ mt: 4 }}>
                    Speicherdauer
                  </Typography>
                  <Typography component="p">
                    Sofern in dieser Datenschutzerklärung nichts anderes angegeben wird, verbleiben Ihre personenbezogenen
                    Daten bei uns, bis der Zweck der Datenverarbeitung entfällt. Sollten Sie ein berechtigtes
                    Löschersuchen geltend machen oder eine Einwilligung widerrufen, werden Ihre Daten gelöscht, sofern
                    keine anderen rechtlich zulässigen Gründe einer weiteren Speicherung entgegenstehen.
                  </Typography>
                </section>

                <section>
                  <Typography variant="h6" component="h2" gutterBottom sx={{ mt: 4 }}>
                    Allgemeine Hinweise zu den Rechtsgrundlagen der Datenverarbeitung
                  </Typography>
                  <Typography component="p">
                    Erfolgt die Verarbeitung Ihrer Daten auf Grundlage Ihrer Einwilligung, geschieht dies auf Basis von
                    Art. 6 Abs. 1 lit. a DSGVO bzw. Art. 9 Abs. 2 lit. a DSGVO (bei besonderen Datenkategorien). Bei
                    ausdrücklicher Einwilligung in die Übertragung personenbezogener Daten in Drittstaaten erfolgt die
                    Verarbeitung zudem auf Grundlage von Art. 49 Abs. 1 lit. a DSGVO. Für die Speicherung von Cookies oder
                    den Zugriff auf Endgeräte (z. B. via Device-Fingerprinting) greifen wir auf § 25 Abs. 1 TDDDG zurück.
                    Wird die Verarbeitung zur Vertragserfüllung oder zur Durchführung vorvertraglicher Maßnahmen benötigt,
                    erfolgt diese auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO. Ebenso verarbeiten wir Daten zur Erfüllung
                    gesetzlicher Verpflichtungen auf Basis von Art. 6 Abs. 1 lit. c DSGVO. Darüber hinaus kann die
                    Verarbeitung auch auf Grundlage unseres berechtigten Interesses (Art. 6 Abs. 1 lit. f DSGVO) erfolgen.
                  </Typography>
                </section>

                <section>
                  <Typography variant="h6" component="h2" gutterBottom sx={{ mt: 4 }}>
                    Empfänger von personenbezogenen Daten
                  </Typography>
                  <Typography component="p">
                    Im Rahmen unserer Geschäftstätigkeit arbeiten wir mit verschiedenen externen Stellen zusammen, an die
                    personenbezogene Daten – sofern erforderlich – weitergegeben werden. Dies geschieht z. B. im Rahmen
                    von Vertragserfüllungen oder gesetzlicher Verpflichtungen.
                  </Typography>
                </section>

                <section>
                  <Typography variant="h6" component="h2" gutterBottom sx={{ mt: 4 }}>
                    Kontaktaufnahme per E-Mail, Telefon oder Kontaktformular
                  </Typography>
                  <Typography component="p">
                    Wenn Sie mit uns Kontakt aufnehmen (z. B. per E-Mail, Telefon oder über das Kontaktformular), werden
                    Ihre Angaben
                    inklusive der von Ihnen dort gemachten personenbezogenen Daten zwecks Bearbeitung der Anfrage sowie
                    für den Fall
                    von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
                    <br /><br />
                    Über das Kontaktformular erheben wir Ihren Namen, Ihre E-Mail-Adresse, Ihre Nachricht und die
                    gewünschte Terminart (online oder in der Praxis). Zusätzlich können Sie freiwillig auswählen, worum
                    es Ihnen geht, zum Beispiel Therapie oder Beratung, ein Paar- oder Familientermin,
                    Persönlichkeitsentwicklung und Coaching oder eine Anfrage für ein Unternehmen. Diese Angabe dient
                    allein dazu, Ihre Anfrage einzuordnen. Das Formular lässt sich auch ohne sie absenden.
                    <br /><br />
                    Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre
                    Anfrage mit der
                    Erfüllung eines Vertrags zusammenhängt oder zur Durchführung vorvertraglicher Maßnahmen erforderlich
                    ist.
                    In allen übrigen Fällen beruht die Verarbeitung auf Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO)
                    und/oder auf
                    unserem berechtigten Interesse (Art. 6 Abs. 1 lit. f DSGVO) an der effektiven Bearbeitung der an uns
                    gerichteten Anfragen.
                  </Typography>
                </section>

                <section>
                  <Typography variant="h6" component="h2" gutterBottom sx={{ mt: 4 }}>
                    Widerruf Ihrer Einwilligung zur Datenverarbeitung
                  </Typography>
                  <Typography component="p">
                    Sie können eine bereits erteilte Einwilligung jederzeit widerrufen. Die bis zum Widerruf erfolgte
                    Datenverarbeitung bleibt hiervon unberührt.
                  </Typography>
                </section>

                <section>
                  <Typography variant="h6" component="h2" gutterBottom sx={{ mt: 4 }}>
                    Widerspruchsrecht gegen die Datenerhebung in besonderen Fällen sowie gegen Direktwerbung (Art. 21
                    DSGVO)
                  </Typography>
                  <Typography component="p">
                    Erfolgt die Datenverarbeitung auf Grundlage von Art. 6 Abs. 1 lit. e oder f DSGVO, haben Sie das
                    Recht, aus Gründen Ihrer besonderen Situation Widerspruch einzulegen – auch hinsichtlich eines darauf
                    basierenden Profilings. Werden Ihre Daten zur Direktwerbung verarbeitet, können Sie dieser
                    Verarbeitung jederzeit widersprechen.
                  </Typography>
                </section>

                <section>
                  <Typography variant="h6" component="h2" gutterBottom sx={{ mt: 4 }}>
                    Beschwerderecht bei der zuständigen Aufsichtsbehörde
                  </Typography>
                  <Typography component="p">
                    Im Falle von Verstößen gegen die DSGVO haben Sie das Recht, sich bei einer Aufsichtsbehörde zu
                    beschweren – insbesondere in dem Mitgliedstaat Ihres gewöhnlichen Aufenthalts, Arbeitsplatzes oder des
                    Orts des mutmaßlichen Verstoßes.
                  </Typography>
                </section>

                <section>
                  <Typography variant="h6" component="h2" gutterBottom sx={{ mt: 4 }}>
                    Recht auf Datenübertragbarkeit
                  </Typography>
                  <Typography component="p">
                    Sie haben das Recht, Daten, die wir auf Grundlage Ihrer Einwilligung oder zur Vertragserfüllung
                    automatisiert verarbeiten, in einem gängigen, maschinenlesbaren Format zu erhalten oder direkt an
                    einen anderen Verantwortlichen übermitteln zu lassen.
                  </Typography>
                </section>

                <section>
                  <Typography variant="h6" component="h2" gutterBottom sx={{ mt: 4 }}>
                    Auskunft, Berichtigung und Löschung
                  </Typography>
                  <Typography component="p">
                    Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen
                    Daten, deren Herkunft, Empfänger und Zweck der Verarbeitung sowie ein Recht auf Berichtigung oder
                    Löschung dieser Daten.
                  </Typography>
                </section>

                <section>
                  <Typography variant="h6" component="h2" gutterBottom sx={{ mt: 4 }}>
                    Recht auf Einschränkung der Verarbeitung
                  </Typography>
                  <Typography component="p">
                    Sie haben das Recht, die Verarbeitung Ihrer personenbezogenen Daten einzuschränken – etwa wenn Sie die
                    Richtigkeit der bei uns gespeicherten Daten bestreiten, die Verarbeitung unrechtmäßig erfolgte oder
                    wenn Sie die Daten zur Geltendmachung von Rechtsansprüchen benötigen.
                  </Typography>
                </section>

                <section>
                  <Typography variant="h6" component="h2" gutterBottom sx={{ mt: 4 }}>
                    Datensicherheit
                  </Typography>
                  <Typography component="p">
                    Wir treffen alle notwendigen technischen und organisatorischen Maßnahmen, um Ihre personenbezogenen
                    Daten gegen Verlust, Missbrauch, unberechtigten Zugriff, Weitergabe, Veränderung oder Zerstörung zu
                    schützen.
                  </Typography>
                </section>

                <section>
                  <Typography variant="h6" component="h2" gutterBottom sx={{ mt: 4 }}>
                    4. Schriftarten – lokal eingebundene Fonts
                  </Typography>
                  <Typography component="p">
                    Diese Website verwendet lokal eingebundene Schriftarten (z.&nbsp;B. Montserrat als WOFF2-Dateien).
                    Beim Aufruf der Seite wird keine Verbindung zu Servern von Drittanbietern wie Google hergestellt –
                    Ihre IP-Adresse wird hierfür nicht an Dritte übermittelt. Die Einbindung erfolgt datenschutzfreundlich
                    mit <code>font-display: swap</code>, um die Lesbarkeit während des Ladens sicherzustellen.
                    Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (nutzerfreundliche Darstellung); soweit eine
                    Einwilligung für optionale Darstellungsfunktionen erforderlich wäre, beruht die Verarbeitung auf
                    Art. 6 Abs. 1 lit. a DSGVO.
                  </Typography>
                </section>

                <section>
                  <Typography variant="h6" component="h2" gutterBottom sx={{ mt: 4 }}>
                    EU‑US Data Privacy Framework (DPF)
                  </Typography>
                  <Typography component="p" sx={{ mb: 10 }}>
                    Für die Einbindung der hier verwendeten Schriftarten findet keine Datenübermittlung in die USA statt.
                    Eine Übermittlung personenbezogener Daten in Drittstaaten erfolgt nur, sofern dies gesetzlich
                    zulässig und erforderlich ist (z.&nbsp;B. bei separat eingesetzten Diensten, die in dieser
                    Datenschutzerklärung ausdrücklich genannt werden).
                  </Typography>
                </section>

                <section>
                  <Typography variant="h6" component="h2" gutterBottom sx={{ mt: 4 }}>
                    Änderungen dieser Datenschutzerklärung
                  </Typography>
                  <Typography component="p">
                    Wir behalten uns vor, diese Datenschutzerklärung gelegentlich anzupassen, um sie an geänderte
                    Rechtslagen oder bei Änderungen des Dienstes sowie der Datenverarbeitung anzupassen. Bitte informieren
                    Sie sich regelmäßig über den aktuellen Stand der Datenschutzerklärung.
                  </Typography>
                </section>
              </Box>
            </Box>
          )}
        </Box>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'Welche Daten verarbeiten Sie bei einer Kontaktaufnahme?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Wir verarbeiten die von Ihnen im Formular angegebenen Daten (Name, E-Mail, Nachricht, gewünschte Terminart und, falls angegeben, Ihr Anliegen) ausschließlich zur Bearbeitung Ihrer Anfrage.'
                }
              },
              {
                '@type': 'Question',
                name: 'Wie lange speichern Sie meine Daten?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Wir speichern personenbezogene Daten nur so lange, wie es für die Bearbeitung Ihrer Anfrage oder aufgrund gesetzlicher Pflichten erforderlich ist.'
                }
              },
              {
                '@type': 'Question',
                name: 'An wen werden Daten weitergegeben?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Eine Weitergabe erfolgt nur, wenn dies für die Vertragserfüllung notwendig ist, eine gesetzliche Verpflichtung besteht oder Sie ausdrücklich einwilligen.'
                }
              }
            ],
          })}
        </script>
      </PageWrapper>
    </>
  );
};

export default Policy;