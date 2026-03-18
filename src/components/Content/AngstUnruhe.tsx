import { Helmet } from 'react-helmet-async';
import { Box, Button, Divider, Stack, Typography } from '@mui/material';
import PageWrapper from '../layout/PageWrapper';
import { Link as RouterLink } from 'react-router-dom';

const AngstUnruhePage = () => {
    return (
        <>
            <Helmet>
                <title>Hilfe bei Angst & innerer Unruhe in Lübeck | Privat | Therapie Tolk</title>
                <meta
                    name="description"
                    content="Unterstützung bei Angst, innerer Unruhe, Stress und Überforderung in Lübeck. Strukturierter Ablauf, praktische Schritte, transparenter Rahmen. Erstgespräch anfragen."
                />
                <meta name="robots" content="index,follow" />
                <meta name="keywords" content="Angsttherapie Lübeck, Hilfe bei Angst Lübeck, innere Unruhe Lübeck" />
                <meta property="og:title" content="Hilfe bei Angst & innerer Unruhe in Lübeck" />
                <meta property="og:description" content="Strukturierter Ablauf, praktische Schritte und transparenter Rahmen für weniger Angst und mehr Ruhe." />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.therapie-tolk.de/angst-innere-unruhe-luebeck" />
                <meta property="og:image" content="https://www.therapie-tolk.de/angstbewältigung.jpg" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Angst & innere Unruhe in Lübeck" />
                <meta name="twitter:description" content="Unterstützung bei Angst, Stress und Überforderung. Erstgespräch anfragen." />
                <meta name="twitter:image" content="https://www.therapie-tolk.de/angstbewältigung.jpg" />
                <link rel="canonical" href="https://www.therapie-tolk.de/angst-innere-unruhe-luebeck" />
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'BreadcrumbList',
                        itemListElement: [
                            { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://www.therapie-tolk.de/' },
                            { '@type': 'ListItem', position: 2, name: 'Angst und innere Unruhe', item: 'https://www.therapie-tolk.de/angst-innere-unruhe-luebeck' }
                        ]
                    })}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Service',
                        name: 'Angst und innere Unruhe Therapie Lübeck',
                        description: 'Unterstützung bei Angst, innerer Unruhe, Stress und Überforderung in Lübeck. Strukturierter Ablauf und praktische Schritte.',
                        provider: { '@type': 'Person', name: 'Paulina Tolk', url: 'https://www.therapie-tolk.de/uebermich' },
                        areaServed: ['Lübeck', 'Schleswig-Holstein'],
                        url: 'https://www.therapie-tolk.de/angst-innere-unruhe-luebeck'
                    })}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'FAQPage',
                        mainEntity: [
                            { '@type': 'Question', name: 'Was, wenn ich Angst habe, über die Angst zu sprechen?', acceptedAnswer: { '@type': 'Answer', text: 'Sehr verständlich. Wir gehen Schritt für Schritt. Sie bestimmen Tempo und Tiefe.' } },
                            { '@type': 'Question', name: 'Muss ich Medikamente nehmen?', acceptedAnswer: { '@type': 'Answer', text: 'Das entscheiden Sie mit ärztlicher Begleitung. Hier geht es um psychotherapeutische Unterstützung und praktische Strategien.' } },
                            { '@type': 'Question', name: 'Wie schnell wird es besser?', acceptedAnswer: { '@type': 'Answer', text: 'Manche spüren früh Entlastung, wenn Dinge sortiert sind und Tools greifen. Für stabile Veränderungen braucht es meist mehrere Schritte.' } },
                            { '@type': 'Question', name: 'Kann das auch online funktionieren?', acceptedAnswer: { '@type': 'Answer', text: 'Online-Sitzungen sind nach Absprache möglich, wenn das zum Thema passt und Sie sich damit wohlfühlen.' } }
                        ]
                    })}
                </script>
            </Helmet>
            <PageWrapper maxWidth="lg">
                <Box component="article" sx={{ display: 'flex', flexDirection: 'column', gap: 4, backgroundColor: (t) => t.palette.background.default, p: { xs: 2, sm: 4 } }}>
                    <Typography variant="h4" component="h1">
                        Angst & innere Unruhe, wenn Ihr System nicht mehr abschaltet
                    </Typography>
                    <Typography variant="subtitle1" component="p" color="text.secondary">
                        Angst kann laut oder leise sein. Wir sortieren, was sie auslöst, was sie aufrechterhält und wie Sie Schritt für Schritt wieder Ruhe finden.
                    </Typography>


                    <Divider />


                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Typische Anzeichen, bei denen Unterstützung sinnvoll ist
                        </Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Ständiges Grübeln, Sorgen, Worst-Case-Denken.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Innere Unruhe, Schlafprobleme, Anspannung.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Panikgefühle oder starke körperliche Stressreaktionen.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Vermeidung bestimmter Orte, Situationen oder Gespräche.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Überforderung, Reizbarkeit, Erschöpfung.</Typography>
                    </Box>
                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            So kann ich Sie unterstützen
                        </Typography>
                        <Typography component="p" color="text.secondary" sx={{ mb: 1.5 }}>
                            Praktisch, stabilisierend und schrittweise: verstehen, entlasten, verändern, umsetzen. Sie erhalten Tools, die Sie im Alltag anwenden können.
                        </Typography>
                        <Typography component="p" color="text.secondary">
                            Wir kombinieren Psychoedukation, Atem- und Körperübungen, Umgang mit Grübeln, Grenzen setzen und das Auflösen von Vermeidungsverhalten.
                        </Typography>
                    </Box>


                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Ablauf
                        </Typography>
                        <Typography component="p" sx={{ mt: 1.5 }}>Erstgespräch & Stabilisierung: Situation sortieren und erste Entlastung schaffen.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Angst-Mechanismen verstehen: wie Körper, Gedanken und Verhalten zusammenwirken.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Konkrete Tools: Atem/Körper, Umgang mit Grübeln, Nervensystem beruhigen, Auslöser erkennen.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Muster verändern: Schrittweise raus aus Vermeidung, rein in Sicherheit und Selbstwirksamkeit.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Festigen: Strategien stabilisieren, damit Sie sich wieder sicherer fühlen.</Typography>
                    </Box>


                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Häufige Ziele
                        </Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Weniger Grübeln, mehr Ruhe.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Besser schlafen und abschalten.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Dinge wieder tun, die Sie vermeiden.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Mehr Selbstvertrauen und innere Stabilität.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Ein Alltag, der nicht von Angst bestimmt wird.</Typography>
                    </Box>
                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Kosten & Rahmen
                        </Typography>
                        <Typography component="p" color="text.secondary" sx={{ mb: 1.5 }}>
                            Die Begleitung ist eine Privat-/Selbstzahlerleistung. Den Überblick finden Sie in der <Button component={RouterLink} to="/pricing" size="small">Kostenübersicht</Button>.
                        </Typography>
                        <Typography component="p" color="text.secondary">
                            Wir stimmen Dauer und Frequenz auf Ihre Belastung und Ziele ab. Häufig starten wir mit Terminen alle ein bis zwei Wochen.
                        </Typography>
                    </Box>


                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            FAQ
                        </Typography>
                        <Box component="dl" sx={{ display: 'grid', gap: 1.5, m: 0 }}>
                            <Box component="div">
                                <Typography component="dt" fontWeight={600}>Was, wenn ich Angst habe, über die Angst zu sprechen?</Typography>
                                <Typography component="dd" color="text.secondary" sx={{ m: 0 }}>Sehr verständlich. Wir gehen Schritt für Schritt. Sie bestimmen Tempo und Tiefe.</Typography>
                            </Box>
                            <Box component="div">
                                <Typography component="dt" fontWeight={600}>Muss ich Medikamente nehmen?</Typography>
                                <Typography component="dd" color="text.secondary" sx={{ m: 0 }}>Das entscheiden Sie mit ärztlicher Begleitung. Hier geht es um psychotherapeutische Unterstützung und praktische Strategien.</Typography>
                            </Box>
                            <Box component="div">
                                <Typography component="dt" fontWeight={600}>Wie schnell wird es besser?</Typography>
                                <Typography component="dd" color="text.secondary" sx={{ m: 0 }}>Manche spüren früh Entlastung, wenn Dinge sortiert sind und Tools greifen. Für stabile Veränderungen braucht es meist mehrere Schritte.</Typography>
                            </Box>
                            <Box component="div">
                                <Typography component="dt" fontWeight={600}>Kann das auch online funktionieren?</Typography>
                                <Typography component="dd" color="text.secondary" sx={{ m: 0 }}>Online-Sitzungen sind nach Absprache möglich, wenn das zum Thema passt und Sie sich damit wohlfühlen.</Typography>
                            </Box>
                        </Box>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Standort Lübeck
                        </Typography>
                        <Typography component="p" color="text.secondary">
                            Die Sitzungen finden in Lübeck statt; Informationen zu Anfahrt und Parken erhalten Sie mit der Terminbestätigung. Online-Angebote sind je nach Thema möglich.
                        </Typography>
                    </Box>

                    <Box sx={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 1.5, mt: 4 }}>
                        <Typography variant="h6" component="h2">Erstgespräch anfragen</Typography>
                        <Typography component="p" color="text.secondary">Sie müssen nichts perfekt formulieren. Ein kurzer Hinweis, wie es Ihnen geht, reicht.</Typography>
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

export default AngstUnruhePage;
