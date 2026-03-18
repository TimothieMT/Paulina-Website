import { Helmet } from 'react-helmet-async';
import { Box, Button, Divider, Stack, Typography } from '@mui/material';
import PageWrapper from '../layout/PageWrapper';
import { Link as RouterLink } from 'react-router-dom';

const ElternschaftPage = () => {
    return (
        <>
            <Helmet>
                <title>Begleitung in der Elternschaft in Lübeck | Klar, wertschätzend, alltagstauglich | Therapie Tolk</title>
                <meta
                    name="description"
                    content="Elternschaft in Lübeck: Erziehungsziele klären, Konflikte konstruktiv lösen, wertschätzende Kommunikation mit Kindern stärken. Erstgespräch anfragen."
                />
                <meta name="robots" content="index,follow" />
                <meta name="keywords" content="Elternberatung Lübeck, Elternschaft Unterstützung Lübeck, Erziehungsberatung Lübeck" />
                <meta property="og:title" content="Begleitung in der Elternschaft in Lübeck" />
                <meta property="og:description" content="Erziehungsziele klären, Grenzen setzen, Konflikte lösen. Wertschätzende Elternberatung in Lübeck." />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.therapie-tolk.de/elternschaft-luebeck" />
                <meta property="og:image" content="https://www.therapie-tolk.de/kids.jpg" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Elternschaft in Lübeck" />
                <meta name="twitter:description" content="Klarer Rahmen, wertschätzende Kommunikation, realistische Lösungen für Eltern." />
                <meta name="twitter:image" content="https://www.therapie-tolk.de/kids.jpg" />
                <link rel="canonical" href="https://www.therapie-tolk.de/elternschaft-luebeck" />
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'BreadcrumbList',
                        itemListElement: [
                            { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://www.therapie-tolk.de/' },
                            { '@type': 'ListItem', position: 2, name: 'Elternschaft', item: 'https://www.therapie-tolk.de/elternschaft-luebeck' }
                        ]
                    })}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Service',
                        name: 'Elternberatung Lübeck',
                        description: 'Elternschaft in Lübeck: Erziehungsziele klären, Konflikte konstruktiv lösen, wertschätzende Kommunikation mit Kindern stärken.',
                        provider: { '@type': 'Person', name: 'Paulina Tolk', url: 'https://www.therapie-tolk.de/uebermich' },
                        areaServed: ['Lübeck', 'Schleswig-Holstein'],
                        url: 'https://www.therapie-tolk.de/elternschaft-luebeck'
                    })}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'FAQPage',
                        mainEntity: [
                            { '@type': 'Question', name: 'Sollten beide Eltern teilnehmen?', acceptedAnswer: { '@type': 'Answer', text: 'Idealerweise ja, aber auch Einzeltermine sind möglich, wenn das praktikabler ist.' } },
                            { '@type': 'Question', name: 'Sind Kinder bei Terminen dabei?', acceptedAnswer: { '@type': 'Answer', text: 'Je nach Alter und Thema. Wir entscheiden gemeinsam, was sinnvoll ist.' } },
                            { '@type': 'Question', name: 'Bekommen wir Handouts oder Formulierungen?', acceptedAnswer: { '@type': 'Answer', text: 'Ja, Sie erhalten konkrete Vorschläge, die Sie im Alltag testen können.' } },
                            { '@type': 'Question', name: 'Geht das auch online?', acceptedAnswer: { '@type': 'Answer', text: 'Online ist nach Absprache möglich, wenn das organisatorisch leichter ist.' } }
                        ]
                    })}
                </script>
            </Helmet>
            <PageWrapper maxWidth="lg">
                <Box component="article" sx={{ display: 'flex', flexDirection: 'column', gap: 4, backgroundColor: (t) => t.palette.background.default, p: { xs: 2, sm: 4 } }}>
                    <Typography variant="h4" component="h1">
                        Elternschaft in Lübeck - klar, wertschätzend, alltagstauglich
                    </Typography>
                    <Typography variant="subtitle1" component="p" color="text.secondary">
                        Erziehungsziele klären, Grenzen setzen, Konflikte deeskalieren und die Beziehung zu Ihrem Kind stärken.
                    </Typography>


                    <Divider />

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Typische Anliegen
                        </Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Konsequenzen setzen, ohne ständig zu eskalieren.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Grenzen und Regeln klar, aber wertschätzend kommunizieren.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Umgang mit Wut, Frust oder Rückzug von Kindern.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Alltag organisieren: Zuständigkeiten, Routinen, Bildschirmzeiten.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Absprachen zwischen Eltern vereinheitlichen.</Typography>
                    </Box>
                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Vorgehen
                        </Typography>
                        <Typography component="p" color="text.secondary" sx={{ mb: 1.5 }}>
                            Klar, praktisch und respektvoll. Wir entwickeln konkrete Formulierungen, Rituale und Vereinbarungen, die im Alltag funktionieren.
                        </Typography>
                        <Typography component="p" color="text.secondary">
                            Ziel ist, dass Sie Sicherheit im Handeln gewinnen und Ihr Kind sich gehört und geführt fühlt.
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Ablauf
                        </Typography>
                        <Typography component="p" sx={{ mt: 1.5 }}>Erstgespräch: Anliegen, Altersstufen und Ziele klären.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Analyse: typische Konfliktsituationen und Auslöser verstehen.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Werkzeuge: konkrete Formulierungen, Routinen und deeskalierende Schritte.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Umsetzung: ausprobieren, anpassen, üben.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Festigen: Regeln verankern, Konsistenz halten, Fortschritte sichern.</Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Häufige Schwerpunkte
                        </Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Gefühlsstarke Kinder begleiten.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Übergänge erleichtern (Kita, Schule, Pubertät).</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Schlaf, Bildschirmzeit, Hausaufgaben strukturieren.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Mental Load zwischen Eltern aufteilen.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Kooperation fördern statt Machtkampf.</Typography>
                    </Box>
                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Kosten & Rahmen
                        </Typography>
                        <Typography component="p" color="text.secondary" sx={{ mb: 1.5 }}>
                            Elternberatung ist eine Privat-/Selbstzahlerleistung. Häufig starten wir im zweiwöchigen Rhythmus und passen die Frequenz an Ihren Bedarf an.
                        </Typography>
                        <Typography component="p" color="text.secondary">
                            Preise finden Sie in der <Button component={RouterLink} to="/pricing" size="small">Kostenübersicht</Button>.
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            FAQ
                        </Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Sollten beide Eltern teilnehmen?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Idealerweise ja, aber auch Einzeltermine sind möglich, wenn das praktikabler ist.</Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Sind Kinder bei Terminen dabei?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Je nach Alter und Thema. Wir entscheiden gemeinsam, was sinnvoll ist.</Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Bekommen wir Handouts oder Formulierungen?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Ja, Sie erhalten konkrete Vorschläge, die Sie im Alltag testen können.</Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Geht das auch online?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Online ist nach Absprache möglich, wenn das organisatorisch leichter ist.</Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Standort Lübeck
                        </Typography>
                        <Typography component="p" color="text.secondary">
                            Die Sitzungen findet in Lübeck statt. Details zu Anfahrt und Parken erhalten Sie mit der Terminbestätigung. Online-Termine sind nach Absprache möglich.
                        </Typography>
                    </Box>

                    <Box sx={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 1.5, mt: 4 }}>
                        <Typography variant="h6" component="h2">Erstgespräch anfragen</Typography>
                        <Typography component="p" color="text.secondary">Schildern Sie kurz Ihr Anliegen und das Alter Ihres Kindes. Wir klären die nächsten Schritte.</Typography>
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

export default ElternschaftPage;
