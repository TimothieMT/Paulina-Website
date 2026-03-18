import { Helmet } from 'react-helmet-async';
import { Box, Button, Divider, Stack, Typography } from '@mui/material';
import PageWrapper from '../layout/PageWrapper';
import { Link as RouterLink } from 'react-router-dom';

const PersoenlichkeitsentwicklungPage = () => {
    return (
        <>
            <Helmet>
                <title>Persönlichkeitsentwicklung in Lübeck | Klarheit & Selbstvertrauen | Therapie Tolk</title>
                <meta
                    name="description"
                    content="Persönlichkeitsentwicklung in Lübeck: Klarheit über Werte, Grenzen und Ziele gewinnen. Selbstvertrauen stärken und Gewohnheiten aufbauen. Erstgespräch anfragen."
                />
                <meta name="robots" content="index,follow" />
                <meta name="keywords" content="Persönlichkeitsentwicklung Lübeck, Selbstbewusstsein stärken Lübeck, Coaching Lübeck" />
                <meta property="og:title" content="Persönlichkeitsentwicklung in Lübeck | Therapie Tolk" />
                <meta property="og:description" content="Ressourcenorientierte Begleitung für mehr Klarheit, Selbstvertrauen und fokussierte Ziele." />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.therapie-tolk.de/persoenlichkeitsentwicklung-luebeck" />
                <meta property="og:image" content="https://www.therapie-tolk.de/persoenlichkeitsentwicklung.jpg" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Persönlichkeitsentwicklung in Lübeck" />
                <meta name="twitter:description" content="Mehr Selbstvertrauen, klare Grenzen, stimmige Ziele. Ressourcenorientierte Begleitung in Lübeck." />
                <meta name="twitter:image" content="https://www.therapie-tolk.de/persoenlichkeitsentwicklung.jpg" />
                <link rel="canonical" href="https://www.therapie-tolk.de/persoenlichkeitsentwicklung-luebeck" />
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'BreadcrumbList',
                        itemListElement: [
                            { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://www.therapie-tolk.de/' },
                            { '@type': 'ListItem', position: 2, name: 'Persönlichkeitsentwicklung', item: 'https://www.therapie-tolk.de/persoenlichkeitsentwicklung-luebeck' }
                        ]
                    })}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Service',
                        name: 'Persönlichkeitsentwicklung Lübeck',
                        description: 'Persönlichkeitsentwicklung in Lübeck: Klarheit über Werte, Grenzen und Ziele gewinnen. Selbstvertrauen stärken und Gewohnheiten aufbauen.',
                        provider: { '@type': 'Person', name: 'Paulina Tolk', url: 'https://www.therapie-tolk.de/uebermich' },
                        areaServed: ['Lübeck', 'Schleswig-Holstein'],
                        url: 'https://www.therapie-tolk.de/persoenlichkeitsentwicklung-luebeck'
                    })}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'FAQPage',
                        mainEntity: [
                            { '@type': 'Question', name: 'Ist das Coaching oder Therapie?', acceptedAnswer: { '@type': 'Answer', text: 'Wir arbeiten therapeutisch-systemisch mit Fokus auf Entwicklung, wir klären im Erstgespräch, was passt.' } },
                            { '@type': 'Question', name: 'Brauche ich ein klares Ziel?', acceptedAnswer: { '@type': 'Answer', text: 'Nein. Wir entwickeln Ziele gemeinsam, wenn sie noch unscharf sind.' } },
                            { '@type': 'Question', name: 'Wie viel Zeit muss ich einplanen?', acceptedAnswer: { '@type': 'Answer', text: 'Das hängt von Ihrem Tempo ab. Zwischen den Terminen erhalten Sie kleine, machbare Schritte.' } },
                            { '@type': 'Question', name: 'Geht das auch online?', acceptedAnswer: { '@type': 'Answer', text: 'Online-Sitzungen sind nach Absprache möglich.' } }
                        ]
                    })}
                </script>
            </Helmet>
            <PageWrapper maxWidth="lg">
                <Box component="article" sx={{ display: 'flex', flexDirection: 'column', gap: 4, backgroundColor: (t) => t.palette.background.default, p: { xs: 2, sm: 4 } }}>
                    <Typography variant="h4" component="h1">
                        Persönlichkeitsentwicklung in Lübeck – Klarheit, Selbstvertrauen, Fokus
                    </Typography>
                    <Typography variant="subtitle1" component="p" color="text.secondary">
                        Werte klären, Stärken nutzen, Grenzen setzen und Gewohnheiten etablieren, die zu Ihnen passen.
                    </Typography>

                    <Divider />

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Wann Persönlichkeitsentwicklung hilft
                        </Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Sie möchten selbstbewusster auftreten und klarer kommunizieren.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Sie wünschen sich Orientierung bei Entscheidungen und Prioritäten.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Sie wollen Grenzen setzen, ohne sich schuldig zu fühlen.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Sie möchten Routinen etablieren, die zu Ihren Zielen passen.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Sie suchen mehr innere Ruhe und einen freundlicheren Umgang mit sich selbst.</Typography>
                    </Box>
                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Ansatz
                        </Typography>
                        <Typography component="p" color="text.secondary" sx={{ mb: 1.5 }}>
                            Ressourcenorientiert und pragmatisch: Wir schauen auf Werte, Stärken, Muster und Grenzen und übersetzen Erkenntnisse in konkrete Schritte.
                        </Typography>
                        <Typography component="p" color="text.secondary">
                            Ziel ist nicht Perfektion, sondern stimmige Entscheidungen und ein belastbares Selbstvertrauen.
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Ablauf
                        </Typography>
                        <Typography component="p" sx={{ mt: 1.5 }}>Erstgespräch: Anliegen, Zielrichtung und Rahmen klären.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Standortbestimmung: Werte, Stärken, aktuelle Muster sichtbar machen.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Ziele und Gewohnheiten ableiten: was konkret verändert werden soll.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Umsetzung: kleine Schritte testen, Feedback einholen, anpassen.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Festigen: funktionierende Routinen verstärken, Rückfälle abfedern.</Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Typische Ziele
                        </Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Sicherer auftreten und klarer kommunizieren.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Grenzen setzen und Nein sagen können.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Selbstmitgefühl und Selbstfürsorge stärken.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Prioritäten und Entscheidungen fokussieren.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Gewohnheiten etablieren, die Energie geben statt nehmen.</Typography>
                    </Box>
                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Kosten & Rahmen
                        </Typography>
                        <Typography component="p" color="text.secondary" sx={{ mb: 1.5 }}>
                            Die Begleitung erfolgt auf Privat-/Selbstzahlerbasis. Häufig starten wir alle ein bis zwei Wochen und passen die Frequenz an Ihre Ziele an.
                        </Typography>
                        <Typography component="p" color="text.secondary">
                            Preise finden Sie in der <Button component={RouterLink} to="/pricing" size="small">Kostenübersicht</Button>.
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            FAQ
                        </Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Ist das Coaching oder Therapie?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Wir arbeiten therapeutisch-systemisch mit Fokus auf Entwicklung, wir klären im Erstgespräch, was passt.</Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Brauche ich ein klares Ziel?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Nein. Wir entwickeln Ziele gemeinsam, wenn sie noch unscharf sind.</Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Wie viel Zeit muss ich einplanen?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Das hängt von Ihrem Tempo ab. Zwischen den Terminen erhalten Sie kleine, machbare Schritte.</Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Geht das auch online?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Online-Sitzungen sind nach Absprache möglich.</Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Standort Lübeck
                        </Typography>
                        <Typography component="p" color="text.secondary">
                            Termine finden in Lübeck statt; Informationen zu Anfahrt und Parken erhalten Sie mit der Bestätigung. Online-Termine sind je nach Anliegen möglich.
                        </Typography>
                    </Box>

                    <Box sx={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 1.5, mt: 4 }}>
                        <Typography variant="h6" component="h2">Erstgespräch anfragen</Typography>
                        <Typography component="p" color="text.secondary">Schreiben Sie kurz, was Sie verändern oder klären möchten. Ein paar Stichworte genügen.</Typography>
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

export default PersoenlichkeitsentwicklungPage;
