import { Helmet } from 'react-helmet-async';
import { Box, Button, Divider, Stack, Typography } from '@mui/material';
import PageWrapper from '../layout/PageWrapper';
import { Link as RouterLink } from 'react-router-dom';

const SexualtherapiePage = () => {
    return (
        <>
            <Helmet>
                <title>Sexualtherapie in Lübeck | Diskret & lösungsorientiert | Therapie Tolk</title>
                <meta
                    name="description"
                    content="Sexualtherapie in Lübeck: sensibel, diskret und alltagsnah. Unterstützung bei Lustunterschieden, Schmerzen, Leistungsdruck oder Scham. Erstgespräch anfragen."
                />
                <meta name="robots" content="index,follow" />
                <meta name="keywords" content="Sexualtherapie Lübeck, Sexualberatung Lübeck, Paarberatung Sexualität" />
                <meta property="og:title" content="Sexualtherapie in Lübeck | Therapie Tolk" />
                <meta property="og:description" content="Sexualtherapie in Lübeck – respektvoll, transparent und lösungsorientiert bei sexuellen Schwierigkeiten oder Kommunikationsproblemen." />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.therapie-tolk.de/sexualtherapie-luebeck" />
                <meta property="og:image" content="https://www.therapie-tolk.de/sexuality.jpg" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Sexualtherapie in Lübeck" />
                <meta name="twitter:description" content="Sensibel, diskret, klar strukturiert. Sexualtherapie für Einzelpersonen und Paare." />
                <meta name="twitter:image" content="https://www.therapie-tolk.de/sexuality.jpg" />
                <link rel="canonical" href="https://www.therapie-tolk.de/sexualtherapie-luebeck" />
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'BreadcrumbList',
                        itemListElement: [
                            { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://www.therapie-tolk.de/' },
                            { '@type': 'ListItem', position: 2, name: 'Sexualtherapie', item: 'https://www.therapie-tolk.de/sexualtherapie-luebeck' }
                        ]
                    })}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Service',
                        name: 'Sexualtherapie Lübeck',
                        description: 'Sexualtherapie in Lübeck: sensibel, diskret und alltagsnah. Unterstützung bei Lustunterschieden, Schmerzen, Leistungsdruck oder Scham.',
                        provider: { '@type': 'Person', name: 'Paulina Tolk', url: 'https://www.therapie-tolk.de/uebermich' },
                        areaServed: ['Lübeck', 'Schleswig-Holstein'],
                        url: 'https://www.therapie-tolk.de/sexualtherapie-luebeck'
                    })}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'FAQPage',
                        mainEntity: [
                            { '@type': 'Question', name: 'Müssen beide Partner motiviert sein?', acceptedAnswer: { '@type': 'Answer', text: 'Hilfreich, aber nicht zwingend. Wir klären im Erstgespräch, was machbar ist.' } },
                            { '@type': 'Question', name: 'Gibt es eine medizinische Abklärung?', acceptedAnswer: { '@type': 'Answer', text: 'Bei körperlichen Beschwerden ist eine ärztliche Abklärung sinnvoll. In der Therapie arbeiten wir psychologisch-systemisch.' } },
                            { '@type': 'Question', name: 'Arbeiten wir auch einzeln?', acceptedAnswer: { '@type': 'Answer', text: 'Ja, wenn das hilfreich ist – z. B. für Vorbereitung oder Nachbesprechung.' } },
                            { '@type': 'Question', name: 'Wie diskret ist die Begleitung?', acceptedAnswer: { '@type': 'Answer', text: 'Alle Gespräche sind vertraulich. Wir arbeiten in einem geschützten, respektvollen Rahmen.' } }
                        ]
                    })}
                </script>
            </Helmet>
            <PageWrapper maxWidth="lg">
                <Box component="article" sx={{ display: 'flex', flexDirection: 'column', gap: 4, backgroundColor: (t) => t.palette.background.default, p: { xs: 2, sm: 4 } }}>
                    <Typography variant="h4" component="h1">
                        Sexualtherapie in Lübeck – sensibel, diskret, lösungsorientiert
                    </Typography>
                    <Typography variant="subtitle1" component="p" color="text.secondary">
                        Raum für offene Gespräche über Sexualität, Nähe, Scham oder Schmerzen – mit klaren Übungen und verständlicher Psychoedukation.
                    </Typography>

                    <Divider />

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Sexualtherapie kann sinnvoll sein, wenn …
                        </Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Lustunterschiede zu Spannungen führen.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Schmerzen, Scham oder Leistungsdruck Sie belasten.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Nähe und Distanz schwer auszubalancieren sind.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Gespräche über Sexualität im Streit enden.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Grenzverletzungen oder Unsicherheiten nachwirken.</Typography>
                    </Box>
                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Wie ich arbeite
                        </Typography>
                        <Typography component="p" color="text.secondary" sx={{ mb: 1.5 }}>
                            Wertschätzend, transparent und allparteilich. Wir klären Ziele, schaffen Sicherheit und nutzen verständliche Modelle, um Reaktionen und Bedürfnisse zu verstehen.
                        </Typography>
                        <Typography component="p" color="text.secondary">
                            Sie erhalten konkrete Übungen und Kommunikationswerkzeuge, die Sie allein oder als Paar anwenden können – ohne Druck, in Ihrem Tempo.
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Ablauf
                        </Typography>
                        <Typography component="p" sx={{ mt: 1.5 }}>Erstgespräch: Anliegen, Ziele, Rahmen und Passung klären.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Zieldefinition: gemeinsam festlegen, was sich verändern soll.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Muster verstehen: Auslöser, Erwartungen und Dynamiken sichtbar machen.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Übungen & Kommunikation: Schrittfolgen, die Intimität stärken und Druck reduzieren.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Überprüfen & festigen: was wirkt, was braucht Anpassung?</Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Fokus-Themen
                        </Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Lustunterschiede und unterschiedliche Bedürfnisse.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Schmerzen, Vaginismus, Erektions- oder Erregungsprobleme (therapeutische Begleitung, keine medizinische Behandlung).</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Scham, Leistungsdruck, Körperbild.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Nähe/Distanz, Intimität nach Krisen.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Kommunikation über Wünsche und Grenzen.</Typography>
                    </Box>
                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Kosten & Rahmen
                        </Typography>
                        <Typography component="p" color="text.secondary" sx={{ mb: 1.5 }}>
                            Sexualtherapie ist eine Privat-/Selbstzahlerleistung. Termine können einzeln oder als Paar wahrgenommen werden.
                        </Typography>
                        <Typography component="p" color="text.secondary">
                            Details finden Sie in der <Button component={RouterLink} to="/pricing" size="small">Kostenübersicht</Button>. Häufig starten wir alle zwei Wochen und passen den Rhythmus bei Bedarf an.
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            FAQ
                        </Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Müssen beide Partner motiviert sein?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Hilfreich, aber nicht zwingend. Wir klären im Erstgespräch, was machbar ist.</Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Gibt es eine medizinische Abklärung?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Bei körperlichen Beschwerden ist eine ärztliche Abklärung sinnvoll. In der Therapie arbeiten wir psychologisch-systemisch.</Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Arbeiten wir auch einzeln?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Ja, wenn das hilfreich ist – z. B. für Vorbereitung oder Nachbesprechung.</Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Wie diskret ist die Begleitung?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Alle Gespräche sind vertraulich. Wir arbeiten in einem geschützten, respektvollen Rahmen.</Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Standort Lübeck
                        </Typography>
                        <Typography component="p" color="text.secondary">
                            Die Sitzungen finden in Lübeck statt; Hinweise zu Anfahrt und Parken erhalten Sie mit der Terminbestätigung. Online-Termine sind nach Absprache möglich, wenn es zu Ihrem Anliegen passt.
                        </Typography>
                    </Box>

                    <Box sx={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 1.5, mt: 4 }}>
                        <Typography variant="h6" component="h2">Erstgespräch anfragen</Typography>
                        <Typography component="p" color="text.secondary">Schreiben Sie kurz, worum es geht. Sie müssen nichts detailliert schildern – ein paar Stichworte genügen.</Typography>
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

export default SexualtherapiePage;
