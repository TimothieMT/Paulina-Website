import { Helmet } from 'react-helmet-async';
import { Box, Button, Divider, Stack, Typography } from '@mui/material';
import PageWrapper from '../layout/PageWrapper';
import { Link as RouterLink } from 'react-router-dom';

const FamilientherapiePage = () => {
    return (
        <>
            <Helmet>
                <title>Familientherapie in Lübeck | Familienberatung | Therapie Tolk</title>
                <meta
                    name="description"
                    content="Familientherapie und Familienberatung in Lübeck: Konflikte klären, Kommunikation stärken, tragfähige Vereinbarungen treffen. Erstgespräch anfragen."
                />
                <meta name="robots" content="index,follow" />
                <meta name="keywords" content="Familientherapie Lübeck, Familienberatung Lübeck, Familienkonflikte lösen" />
                <meta property="og:title" content="Familientherapie in Lübeck | Therapie Tolk" />
                <meta property="og:description" content="Familienkonflikte klären, Rollen sortieren, Kommunikation stärken. Strukturierter Prozess in Lübeck." />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.therapie-tolk.de/familientherapie-luebeck" />
                <meta property="og:image" content="https://www.therapie-tolk.de/familientherapie.jpg" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Familientherapie in Lübeck" />
                <meta name="twitter:description" content="Familienberatung: Konflikte offen ansprechen, Lösungen entwickeln, Miteinander stärken." />
                <meta name="twitter:image" content="https://www.therapie-tolk.de/familientherapie.jpg" />
                <link rel="canonical" href="https://www.therapie-tolk.de/familientherapie-luebeck" />
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'BreadcrumbList',
                        itemListElement: [
                            { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://www.therapie-tolk.de/' },
                            { '@type': 'ListItem', position: 2, name: 'Familientherapie', item: 'https://www.therapie-tolk.de/familientherapie-luebeck' }
                        ]
                    })}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Service',
                        name: 'Familientherapie Lübeck',
                        description: 'Familientherapie und Familienberatung in Lübeck: Konflikte klären, Kommunikation stärken, tragfähige Vereinbarungen treffen.',
                        provider: { '@type': 'Person', name: 'Paulina Tolk', url: 'https://www.therapie-tolk.de/uebermich' },
                        areaServed: ['Lübeck', 'Schleswig-Holstein'],
                        url: 'https://www.therapie-tolk.de/familientherapie-luebeck'
                    })}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'FAQPage',
                        mainEntity: [
                            { '@type': 'Question', name: 'Müssen immer alle Familienmitglieder dabei sein?', acceptedAnswer: { '@type': 'Answer', text: 'Nicht unbedingt. Manchmal sind Teilgruppen sinnvoll; das besprechen wir im Erstgespräch.' } },
                            { '@type': 'Question', name: 'Wie beziehen wir Kinder oder Jugendliche ein?', acceptedAnswer: { '@type': 'Answer', text: 'Altersgerecht, transparent und mit klaren Absprachen, damit sich alle sicher fühlen.' } },
                            { '@type': 'Question', name: 'Was, wenn jemand nicht mitkommen möchte?', acceptedAnswer: { '@type': 'Answer', text: 'Wir suchen nach geeigneten Formaten (Einzel, Teilgruppe) und arbeiten mit dem, was möglich ist.' } },
                            { '@type': 'Question', name: 'Gibt es Hausaufgaben?', acceptedAnswer: { '@type': 'Answer', text: 'Oft kleine Vereinbarungen oder Übungen für den Alltag, damit Veränderungen wirken.' } }
                        ]
                    })}
                </script>
            </Helmet>
            <PageWrapper maxWidth="lg">
                <Box component="article" sx={{ display: 'flex', flexDirection: 'column', gap: 4, backgroundColor: (t) => t.palette.background.default, p: { xs: 2, sm: 4 } }}>
                    <Typography variant="h4" component="h1">
                        Familientherapie & Familienberatung in Lübeck - gemeinsam Lösungen finden
                    </Typography>
                    <Typography variant="subtitle1" component="p" color="text.secondary">
                        Rollen klären, Grenzen respektieren, Verständigung ermöglichen für ein entlastetes Miteinander.
                    </Typography>


                    <Divider />

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Wann Familientherapie hilft
                        </Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Konflikte sich wiederholen oder eskalieren.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Rollen, Grenzen oder Allianzen unklar sind.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Geschwisterrivalität, Patchwork-Themen oder Loyalitätskonflikte belasten.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Kommunikation vor allem aus Vorwürfen oder Rückzug besteht.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Veränderungen (Trennung, Umzug, neue Partnerschaft) Druck erzeugen.</Typography>
                    </Box>
                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Wie ich arbeite
                        </Typography>
                        <Typography component="p" color="text.secondary" sx={{ mb: 1.5 }}>
                            Allparteilich, transparent und strukturiert. Wir machen Dynamiken sichtbar, entschleunigen Gespräche und vereinbaren neue Kommunikationsregeln.
                        </Typography>
                        <Typography component="p" color="text.secondary">
                            Kinder und Jugendliche werden altersgerecht einbezogen; Eltern erhalten Orientierung und umsetzbare Impulse für den Alltag.
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Ablauf
                        </Typography>
                        <Typography component="p" sx={{ mt: 1.5 }}>Erstgespräch: Anliegen, Beteiligte und Rahmen klären.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Landkarte der Dynamiken: Rollen, Grenzen, Erwartungen sichtbar machen.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Kommunikation aufbauen: Regeln, die Sicherheit und Respekt fördern.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Konkrete Vereinbarungen: Alltag strukturieren, Zuständigkeiten regeln.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Überprüfung & Festigung: Was wirkt, was braucht Anpassung?</Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Typische Themen
                        </Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Grenzen, Regeln und Konsequenzen.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Geschwisterrivalität, Patchwork-Fragen.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Umgang mit Stress, Krankheit oder Krisen.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Kommunikation zwischen Eltern und Jugendlichen.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Kooperation mit Schule/Umfeld, ohne Überlastung.</Typography>
                    </Box>
                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Kosten & Rahmen
                        </Typography>
                        <Typography component="p" color="text.secondary" sx={{ mb: 1.5 }}>
                            Familien-Settings sind Privat-/Selbstzahlerleistungen. Häufig starten wir alle zwei bis drei Wochen, je nach Belastung und Thema.
                        </Typography>
                        <Typography component="p" color="text.secondary">
                            Preise finden Sie in der <Button component={RouterLink} to="/pricing" size="small">Kostenübersicht</Button>.
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            FAQ
                        </Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Müssen immer alle Familienmitglieder dabei sein?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Nicht unbedingt. Manchmal sind Teilgruppen sinnvoll; das besprechen wir im Erstgespräch.</Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Wie beziehen wir Kinder oder Jugendliche ein?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Altersgerecht, transparent und mit klaren Absprachen, damit sich alle sicher fühlen.</Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Was, wenn jemand nicht mitkommen möchte?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Wir suchen nach geeigneten Formaten (Einzel, Teilgruppe) und arbeiten mit dem, was möglich ist.</Typography>
                        <Typography component="p" fontWeight={600} sx={{ mt: 1.5 }}>Gibt es Hausaufgaben?</Typography>
                        <Typography component="p" color="text.secondary" sx={{ mt: 0.5 }}>Oft kleine Vereinbarungen oder Übungen für den Alltag, damit Veränderungen wirken.</Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Standort Lübeck
                        </Typography>
                        <Typography component="p" color="text.secondary">
                            Die Sitzungen finden in Lübeck statt. Hinweise zu Anfahrt, Parken und Raumgröße erhalten Sie bei der Terminbestätigung. Online-Termine sind nach Absprache möglich, wenn sie zum Anliegen passen.
                        </Typography>
                    </Box>

                    <Box sx={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                        <Typography variant="h6" component="h2">Erstgespräch anfragen</Typography>
                        <Typography component="p" color="text.secondary">Beschreiben Sie kurz das Anliegen und wer teilnehmen soll. Wir finden einen passenden Rahmen.</Typography>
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

export default FamilientherapiePage;
