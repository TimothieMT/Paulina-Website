import { Helmet } from 'react-helmet-async';
import { Box, Button, Divider, Stack, Typography } from '@mui/material';
import PageWrapper from '../layout/PageWrapper';
import { Link as RouterLink } from 'react-router-dom';

const PaartherapiePage = () => {
    return (
        <>
            <Helmet>
                <title>Paartherapie Lübeck | Paarberatung privat | Therapie Tolk</title>
                <meta
                    name="description"
                    content="Paartherapie in Lübeck bei Konflikten, Distanz oder Krisen. Strukturierter Prozess, klare Ziele, respektvolle Moderation. Erstgespräch anfragen."
                />
                <meta name="robots" content="index,follow" />
                <meta name="keywords" content="Paartherapie Lübeck, Paarberatung Lübeck, Paarberatung privat" />
                <meta property="og:title" content="Paartherapie in Lübeck | Therapie Tolk" />
                <meta property="og:description" content="Paartherapie bei Konflikten, Distanz oder Krisen. Strukturierter Prozess und klare Vereinbarungen." />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.therapie-tolk.de/paartherapie-luebeck" />
                <meta property="og:image" content="https://www.therapie-tolk.de/couple.jpg" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Paartherapie in Lübeck" />
                <meta name="twitter:description" content="Respektvolle Moderation, klare Ziele, alltagstaugliche Schritte. Erstgespräch anfragen." />
                <meta name="twitter:image" content="https://www.therapie-tolk.de/couple.jpg" />
                <link rel="canonical" href="https://www.therapie-tolk.de/paartherapie-luebeck" />
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'BreadcrumbList',
                        itemListElement: [
                            { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://www.therapie-tolk.de/' },
                            { '@type': 'ListItem', position: 2, name: 'Paartherapie', item: 'https://www.therapie-tolk.de/paartherapie-luebeck' }
                        ]
                    })}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Service',
                        name: 'Paartherapie Lübeck',
                        description: 'Paartherapie in Lübeck bei Konflikten, Distanz oder Krisen. Strukturierter Prozess, klare Ziele, respektvolle Moderation.',
                        provider: { '@type': 'Person', name: 'Paulina Tolk', url: 'https://www.therapie-tolk.de/uebermich' },
                        areaServed: ['Lübeck', 'Schleswig-Holstein'],
                        url: 'https://www.therapie-tolk.de/paartherapie-luebeck'
                    })}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'FAQPage',
                        mainEntity: [
                            { '@type': 'Question', name: 'Müssen wir beide motiviert sein?', acceptedAnswer: { '@type': 'Answer', text: 'Idealerweise sind beide offen. Wenn eine Person unsicher ist, klären wir das im Erstgespräch.' } },
                            { '@type': 'Question', name: 'Was, wenn wir im Termin streiten?', acceptedAnswer: { '@type': 'Answer', text: 'Das passiert. Meine Aufgabe ist es zu moderieren, zu entschleunigen und in einen konstruktiven Austausch zu bringen.' } },
                            { '@type': 'Question', name: 'Können auch Einzeltermine sinnvoll sein?', acceptedAnswer: { '@type': 'Answer', text: 'Manchmal ja – etwa zum Sortieren oder bei asymmetrischen Themen. Wir besprechen das transparent.' } },
                            { '@type': 'Question', name: 'Ist Paartherapie nur bei Krisen sinnvoll?', acceptedAnswer: { '@type': 'Answer', text: 'Nein. Viele Paare kommen präventiv oder zur Weiterentwicklung.' } }
                        ]
                    })}
                </script>
            </Helmet>
            <PageWrapper maxWidth="lg">
                <Box component="article" sx={{ display: 'flex', flexDirection: 'column', gap: 4, backgroundColor: (t) => t.palette.background.default, p: { xs: 2, sm: 4 } }}>
                    <Typography variant="h4" component="h1">
                        Paartherapie in Lübeck – wenn Sie wieder zueinander finden wollen
                    </Typography>
                    <Typography variant="subtitle1" component="p" color="text.secondary">
                        Konflikte beruhigen, wieder verständlich werden und Vereinbarungen treffen, die im Alltag funktionieren.
                    </Typography>

                    <Divider />

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Paartherapie kann helfen, wenn …
                        </Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Streit sich im Kreis dreht und immer gleiche Themen auslöst.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Sie sich emotional entfernt haben oder kaum noch miteinander sprechen.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Vertrauen verletzt wurde (z. B. Lügen, Affäre, Grenzverletzungen).</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Der Alltag als Eltern die Beziehung „auffrisst“.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Wichtige Entscheidungen anstehen (zusammenbleiben, trennen, neu starten).</Typography>
                    </Box>
                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Was Sie erwartet
                        </Typography>
                        <Typography component="p" color="text.secondary" sx={{ mb: 1.5 }}>
                            Strukturierte, faire, allparteiliche Moderation. Es geht nicht darum, wer recht hat, sondern darum zu verstehen, was zwischen Ihnen passiert und wie Sie handlungsfähig werden.
                        </Typography>
                        <Typography component="p" color="text.secondary">
                            Sie erhalten konkrete Vereinbarungen und Übungen, die in Ihren Alltag passen, ohne dass Gespräche eskalieren müssen.
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Ablauf
                        </Typography>
                        <Typography component="p" sx={{ mt: 1.5 }}>Erstgespräch & Zielklärung: was ist Ihr Thema, was wünschen Sie sich?</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Dynamiken sichtbar machen: typische Muster erkennen (Rückzug vs. Druck, Vorwürfe vs. Schweigen).</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Kommunikation, die ankommt: Bedürfnisse ausdrücken, Grenzen respektieren, Gespräche entschleunigen.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Vereinbarungen für den Alltag: Umgang mit Konflikten, Zeit füreinander, Nähe/Distanz, Rollenverteilung.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Stabilisieren & dranbleiben: was wirkt, was braucht Anpassung?</Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Typische Themen
                        </Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Streitkultur und Gesprächsführung.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Nähe, Sexualität, Intimität.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Eifersucht, Vertrauen, Verletzungen.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Mental Load, Rollen, Familie und Schwiegerfamilie.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Kinder/Elternsein und trotzdem Paar bleiben.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Trennungsbegleitung: respektvoll klären, falls es dazu kommt.</Typography>
                    </Box>
                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Dauer & Kosten
                        </Typography>
                        <Typography component="p" color="text.secondary" sx={{ mb: 1.5 }}>
                            Viele Paare starten mit Terminen alle zwei Wochen. Wie viele Sitzungen sinnvoll sind, hängt vom Ziel und von der Festigkeit Ihrer Muster ab.
                        </Typography>
                        <Typography component="p" color="text.secondary">
                            Paartherapie ist eine Privat-/Selbstzahlerleistung. Details finden Sie in der <Button component={RouterLink} to="/pricing" size="small">Kostenübersicht</Button>.
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            FAQ
                        </Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Müssen wir beide motiviert sein?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Idealerweise sind beide offen. Wenn eine Person unsicher ist, klären wir das im Erstgespräch.</Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Was, wenn wir im Termin streiten?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Das passiert. Meine Aufgabe ist es zu moderieren, zu entschleunigen und in einen konstruktiven Austausch zu bringen.</Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Können auch Einzeltermine sinnvoll sein?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Manchmal ja – etwa zum Sortieren oder bei asymmetrischen Themen. Wir besprechen das transparent.</Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Ist Paartherapie nur bei Krisen sinnvoll?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Nein. Viele Paare kommen präventiv oder zur Weiterentwicklung.</Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Standort Lübeck
                        </Typography>
                        <Typography component="p" color="text.secondary">
                            Die Paartermine finden in Lübeck statt; genaue Hinweise zu Anfahrt und Parken erhalten Sie mit der Terminbestätigung. Online-Termine sind nach Absprache möglich.
                        </Typography>
                    </Box>

                    <Box sx={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                        <Typography variant="h6" component="h2">Erstgespräch anfragen</Typography>
                        <Typography component="p" color="text.secondary">Schreiben Sie kurz Ihr Anliegen und wann Sie am besten erreichbar sind. Sie müssen sich vorher nicht einig sein.</Typography>
                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center" mt={6}>
                            <Box sx={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 2 }}>
                                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
                                    <Button component={RouterLink} to="/kontakt" variant="contained" color="primary">
                                        Erstgespräch anfragen
                                    </Button>
                                    <Button component={RouterLink} to="/preise" variant="outlined" color="primary">
                                        Kostenübersicht ansehen
                                    </Button>
                                </Stack>
                            </Box>
                        </Stack>
                    </Box>
                </Box>
            </PageWrapper>
        </>
    );
};

export default PaartherapiePage;
