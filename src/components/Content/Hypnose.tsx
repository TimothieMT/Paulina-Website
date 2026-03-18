import { Helmet } from 'react-helmet-async';
import { Box, Button, Divider, Stack, Typography } from '@mui/material';
import PageWrapper from '../layout/PageWrapper';
import { Link as RouterLink } from 'react-router-dom';

const HypnosePage = () => {
    return (
        <>
            <Helmet>
                <title>Hypnose in Lübeck | Begleitend bei Stress & Blockaden | Therapie Tolk</title>
                <meta
                    name="description"
                    content="Hypnose in Lübeck als begleitende Methode: Stress, innere Unruhe, Blockaden. Transparent, respektvoll und passend zu Ihrem Ziel. Erstgespräch anfragen."
                />
                <meta name="robots" content="index,follow" />
                <meta name="keywords" content="Hypnose Lübeck, Hypnose Therapie Lübeck, Stress Hypnose Lübeck" />
                <meta property="og:title" content="Hypnose in Lübeck | Therapie Tolk" />
                <meta property="og:description" content="Hypnose als begleitende Methode bei Stress, Unruhe und Blockaden – transparent und sicher." />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.therapie-tolk.de/hypnose-luebeck" />
                <meta property="og:image" content="https://www.therapie-tolk.de/clouds-4811772_1280.jpg" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Hypnose in Lübeck" />
                <meta name="twitter:description" content="Fokussierte, sichere Hypnose als Teil eines therapeutischen Prozesses. Erstgespräch anfragen." />
                <meta name="twitter:image" content="https://www.therapie-tolk.de/clouds-4811772_1280.jpg" />
                <link rel="canonical" href="https://www.therapie-tolk.de/hypnose-luebeck" />
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'BreadcrumbList',
                        itemListElement: [
                            { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://www.therapie-tolk.de/' },
                            { '@type': 'ListItem', position: 2, name: 'Hypnose', item: 'https://www.therapie-tolk.de/hypnose-luebeck' }
                        ]
                    })}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Service',
                        name: 'Hypnose Lübeck',
                        description: 'Hypnose in Lübeck als begleitende Methode bei Stress, innerer Unruhe und Blockaden. Transparent, respektvoll und eingebettet in einen therapeutischen Prozess.',
                        provider: { '@type': 'Person', name: 'Paulina Tolk', url: 'https://www.therapie-tolk.de/uebermich' },
                        areaServed: ['Lübeck', 'Schleswig-Holstein'],
                        url: 'https://www.therapie-tolk.de/hypnose-luebeck'
                    })}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'FAQPage',
                        mainEntity: [
                            { '@type': 'Question', name: 'Bin ich in Hypnose weg oder kontrolllos?', acceptedAnswer: { '@type': 'Answer', text: 'Nein. Hypnose ist meist ein entspannter, fokussierter Zustand, in dem Sie viel mitbekommen.' } },
                            { '@type': 'Question', name: 'Kann jede Person hypnotisiert werden?', acceptedAnswer: { '@type': 'Answer', text: 'Viele sind gut anleitbar. Entscheidend sind Vertrauen, Sicherheit und ein klares Ziel.' } },
                            { '@type': 'Question', name: 'Wie viele Sitzungen braucht man?', acceptedAnswer: { '@type': 'Answer', text: 'Das hängt vom Thema ab. Nach den ersten Terminen besprechen wir, was sinnvoll ist.' } },
                            { '@type': 'Question', name: 'Ist Hypnose gefährlich?', acceptedAnswer: { '@type': 'Answer', text: 'Bei seriöser, verantwortungsvoller Anwendung und klarer Indikation ist Hypnose in der Regel sicher.' } }
                        ]
                    })}
                </script>
            </Helmet>
            <PageWrapper maxWidth="lg">
                <Box component="article" sx={{ display: 'flex', flexDirection: 'column', gap: 4, backgroundColor: (t) => t.palette.background.default, p: { xs: 2, sm: 4 } }}>
                    <Typography variant="h4" component="h1">
                        Hypnose in Lübeck - begleitend, respektvoll und ohne Show
                    </Typography>
                    <Typography variant="subtitle1" component="p" color="text.secondary">
                        Fokussierte Aufmerksamkeit für mehr Ruhe, weniger Blockaden und klare Ziele, eingebettet in einen sicheren therapeutischen Prozess.
                    </Typography>

                    <Divider />

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Hypnose kann sinnvoll sein, wenn Sie …
                        </Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Sich innerlich angespannt oder getrieben fühlen.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Bestimmte Reaktionen schwer steuern können (z. B. Angst, Grübeln).</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>An einem Thema festhängen (Blockade, Aufschieben, Selbstwert).</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Mehr innere Ruhe und Stabilität entwickeln möchten.</Typography>
                    </Box>
                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Wie ich mit Hypnose arbeite
                        </Typography>
                        <Typography component="p" color="text.secondary" sx={{ mb: 1.5 }}>
                            Hypnose ist Teil eines therapeutischen Prozesses, keine isolierte Show. Wir prüfen zuerst Ziel und Passung, schaffen Sicherheit und arbeiten ressourcenorientiert.
                        </Typography>
                        <Typography component="p" color="text.secondary">
                            Nach jeder Sequenz besprechen wir die Erfahrung und übertragen Erkenntnisse in Ihren Alltag.
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Ablauf
                        </Typography>
                        <Typography component="p" sx={{ mt: 1.5 }}>Vorgespräch: Ziel, Erwartungen, Rahmenbedingungen und Kontraindikationen klären.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Stabilisierung & Ressourcen: innere Sicherheit und tragende Bilder aufbauen.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Hypnose-Sequenz: fokussierte Arbeit passend zu Ihrem Ziel.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Nachgespräch & Integration: Erkenntnisse in den Alltag übertragen.</Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Wobei Hypnose häufig eingesetzt wird
                        </Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Stress, innere Unruhe, Anspannung.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Selbstwert und innere Stabilität.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Bestimmte Ängste (situationsbezogen).</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Schlafbezogene Themen bei Stress.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Blockaden und Aufschieben.</Typography>
                    </Box>
                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Grenzen & Transparenz
                        </Typography>
                        <Typography component="p" color="text.secondary" sx={{ mb: 1.5 }}>
                            Hypnose ist nicht für jede Person und jedes Thema geeignet. Wir klären offen, ob sie sinnvoll ist oder ob ein anderer Ansatz besser passt.
                        </Typography>
                        <Typography component="p" color="text.secondary">
                            Die Sitzungen sind Privat-/Selbstzahlerleistungen. Details finden Sie in der <Button component={RouterLink} to="/pricing" size="small">Kostenübersicht</Button>.
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            FAQ
                        </Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Bin ich in Hypnose weg oder kontrolllos?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Nein. Hypnose ist meist ein entspannter, fokussierter Zustand, in dem Sie viel mitbekommen.</Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Kann jede Person hypnotisiert werden?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Viele sind gut anleitbar. Entscheidend sind Vertrauen, Sicherheit und ein klares Ziel.</Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Wie viele Sitzungen braucht man?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Das hängt vom Thema ab. Nach den ersten Terminen besprechen wir, was sinnvoll ist.</Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Ist Hypnose gefährlich?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Bei seriöser, verantwortungsvoller Anwendung und klarer Indikation ist Hypnose in der Regel sicher.</Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Standort Lübeck
                        </Typography>
                        <Typography component="p" color="text.secondary">
                            Die Hypnose-Sitzungen finden in Lübeck statt. Hinweise zu Anfahrt und Parken erhalten Sie bei Terminvereinbarung; Online-Termine sind nach Absprache möglich, wenn sie zum Anliegen passen.
                        </Typography>
                    </Box>

                    <Box sx={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 1.5, mt: 4 }}>
                        <Typography variant="h6" component="h2">Hypnose-Erstgespräch anfragen</Typography>
                        <Typography component="p" color="text.secondary">Schreiben Sie kurz Ihr Ziel. Ich sage ehrlich, ob Hypnose dafür geeignet ist.</Typography>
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

export default HypnosePage;
