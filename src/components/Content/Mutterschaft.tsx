import { Helmet } from 'react-helmet-async';
import { Box, Button, Divider, Stack, Typography } from '@mui/material';
import PageWrapper from '../layout/PageWrapper';
import { Link as RouterLink } from 'react-router-dom';

const MutterschaftPage = () => {
    return (
        <>
            <Helmet>
                <title>Begleitung in der Mutterschaft in Lübeck | Stabil & selbstfürsorglich | Therapie Tolk</title>
                <meta
                    name="description"
                    content="Begleitung in der Mutterschaft in Lübeck: Identität klären, Erwartungen sortieren, Selbstfürsorge stärken. Realistische Schritte für einen entlasteten Alltag."
                />
                <meta name="robots" content="index,follow" />
                <meta name="keywords" content="Mutterschaft Unterstützung Lübeck, mentale Belastung Mutter Lübeck, Selbstfürsorge Mutter" />
                <meta property="og:title" content="Begleitung in der Mutterschaft in Lübeck" />
                <meta property="og:description" content="Ressourcenorientierte Begleitung für Mütter: Erwartungen sortieren, Erschöpfung entlasten, Selbstfürsorge stärken." />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.therapie-tolk.de/mutterschaft-luebeck" />
                <meta property="og:image" content="https://www.therapie-tolk.de/park.jpg" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Begleitung in der Mutterschaft" />
                <meta name="twitter:description" content="Mutterschaft mit mehr Selbstfürsorge und Klarheit gestalten. Termine in Lübeck." />
                <meta name="twitter:image" content="https://www.therapie-tolk.de/park.jpg" />
                <link rel="canonical" href="https://www.therapie-tolk.de/mutterschaft-luebeck" />
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'BreadcrumbList',
                        itemListElement: [
                            { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://www.therapie-tolk.de/' },
                            { '@type': 'ListItem', position: 2, name: 'Mutterschaft', item: 'https://www.therapie-tolk.de/mutterschaft-luebeck' }
                        ]
                    })}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Service',
                        name: 'Begleitung in der Mutterschaft Lübeck',
                        description: 'Begleitung in der Mutterschaft in Lübeck: Identität klären, Erwartungen sortieren, Selbstfürsorge stärken.',
                        provider: { '@type': 'Person', name: 'Paulina Tolk', url: 'https://www.therapie-tolk.de/uebermich' },
                        areaServed: ['Lübeck', 'Schleswig-Holstein'],
                        url: 'https://www.therapie-tolk.de/mutterschaft-luebeck'
                    })}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'FAQPage',
                        mainEntity: [
                            { '@type': 'Question', name: 'Kann ich mein Baby mitbringen?', acceptedAnswer: { '@type': 'Answer', text: 'Wenn es für Sie hilfreich ist, ja. Wir besprechen, wie Termine für Sie am besten machbar sind.' } },
                            { '@type': 'Question', name: 'Was, wenn ich mich erschöpft fühle?', acceptedAnswer: { '@type': 'Answer', text: 'Dann priorisieren wir Entlastung und Selbstfürsorge. Kleine Schritte sind völlig ausreichend.' } },
                            { '@type': 'Question', name: 'Geht das auch online?', acceptedAnswer: { '@type': 'Answer', text: 'Online-Termine sind nach Absprache möglich, wenn es für Sie praktischer ist.' } },
                            { '@type': 'Question', name: 'Brauche ich ein konkretes Ziel?', acceptedAnswer: { '@type': 'Answer', text: 'Nein. Wir starten mit dem, was gerade drückt, und entwickeln Ziele Schritt für Schritt.' } }
                        ]
                    })}
                </script>
            </Helmet>
            <PageWrapper maxWidth="lg">
                <Box component="article" sx={{ display: 'flex', flexDirection: 'column', gap: 4, backgroundColor: (t) => t.palette.background.default, p: { xs: 2, sm: 4 } }}>
                    <Typography variant="h4" component="h1">
                        Mutterschaft in Lübeck – sicher, selbstfürsorglich, realistisch
                    </Typography>
                    <Typography variant="subtitle1" component="p" color="text.secondary">
                        Erwartungen sortieren, Erschöpfung entlasten, Selbstvertrauen in der neuen Rolle stärken, ohne Perfektionsdruck.
                    </Typography>


                    <Divider />

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Wobei Begleitung helfen kann
                        </Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Identität zwischen eigenen Bedürfnissen und Erwartungen finden.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Umgang mit Erschöpfung, Schlafmangel oder Reizbarkeit.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Schuldgefühle oder Perfektionsdruck reduzieren.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Partnerschaft und Elternrolle in Balance bringen.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Unterstützungsnetz aufbauen und um Hilfe bitten.</Typography>
                    </Box>
                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Wie ich arbeite
                        </Typography>
                        <Typography component="p" color="text.secondary" sx={{ mb: 1.5 }}>
                            Entlastend, wertschätzend und realistisch. Wir priorisieren Stabilisierung, Selbstfürsorge und klare Absprachen im Alltag.
                        </Typography>
                        <Typography component="p" color="text.secondary">
                            Sie erhalten kleine, machbare Schritte, die wirklich umsetzbar sind – passend zu Ihrer Lebenssituation.
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Ablauf
                        </Typography>
                        <Typography component="p" sx={{ mt: 1.5 }}>Erstgespräch: Anliegen und Belastungen sortieren.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Stabilisierung: Schlaf, Entlastung, Unterstützung priorisieren.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Rollen klären: Erwartungen, Grenzen, Aufgaben verteilen.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Selbstfürsorge & Kommunikation: alltagstaugliche Routinen etablieren.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Festigen: funktionierende Schritte beibehalten, Überlastung vorbeugen.</Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Typische Themen
                        </Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Mentale Belastung und Müdigkeit.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Selbstzweifel und hoher Anspruch an sich.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Partnerschaft und Intimität nach der Geburt.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Balance zwischen Job, Familie und Zeit für sich.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Kommunikation mit Umfeld und Familie.</Typography>
                    </Box>
                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Kosten & Rahmen
                        </Typography>
                        <Typography component="p" color="text.secondary" sx={{ mb: 1.5 }}>
                            Die Begleitung ist Privat-/Selbstzahlerleistung. Wir stimmen Frequenz und Terminlängen auf Ihren Alltag ab.
                        </Typography>
                        <Typography component="p" color="text.secondary">
                            Preise finden Sie in der <Button component={RouterLink} to="/pricing" size="small">Kostenübersicht</Button>.
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            FAQ
                        </Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Kann ich mein Baby mitbringen?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Wenn es für Sie hilfreich ist, ja. Wir besprechen, wie Termine für Sie am besten machbar sind.</Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Was, wenn ich mich erschöpft fühle?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Dann priorisieren wir Entlastung und Selbstfürsorge. Kleine Schritte sind völlig ausreichend.</Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Geht das auch online?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Online-Termine sind nach Absprache möglich, wenn es für Sie praktischer ist.</Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Brauche ich ein konkretes Ziel?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Nein. Wir starten mit dem, was gerade drückt, und entwickeln Ziele Schritt für Schritt.</Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Standort Lübeck
                        </Typography>
                        <Typography component="p" color="text.secondary">
                            Termine finden in Lübeck statt. Hinweise zu Anfahrt und Parken erhalten Sie mit der Bestätigung. Online ist nach Absprache möglich.
                        </Typography>
                    </Box>

                    <Box sx={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 1.5, mt: 4 }}>
                        <Typography variant="h6" component="h2">Erstgespräch anfragen</Typography>
                        <Typography component="p" color="text.secondary">Ein kurzer Hinweis zu Ihrer Situation reicht. Wir gestalten die nächsten Schritte gemeinsam.</Typography>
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

export default MutterschaftPage;
