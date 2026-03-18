import { Helmet } from 'react-helmet-async';
import { Box, Button, Divider, Stack, Typography } from '@mui/material';
import PageWrapper from '../layout/PageWrapper';
import { Link as RouterLink } from 'react-router-dom';

const SystemischeTherapiePage = () => {
    return (
        <>
            <Helmet>
                <title>Systemische Therapie in Lübeck | Privat & Selbstzahler | Therapie Tolk</title>
                <meta
                    name="description"
                    content="Systemische Therapie in Lübeck: strukturierter Ablauf, transparente Kosten, Begleitung bei Konflikten, Belastung und Veränderung. Erstgespräch anfragen."
                />
                <meta name="robots" content="index,follow" />
                <meta name="keywords" content="Systemische Therapie Lübeck, Psychotherapie Lübeck, Beratung Lübeck" />
                <meta property="og:title" content="Systemische Therapie in Lübeck | Therapie Tolk" />
                <meta property="og:description" content="Systemische Therapie für Klarheit, Entlastung und neue Schritte. Transparente Kosten und strukturierter Ablauf." />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.therapie-tolk.de/systemische-therapie-luebeck" />
                <meta property="og:image" content="https://www.therapie-tolk.de/psychotherapie.jpg" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Systemische Therapie in Lübeck" />
                <meta name="twitter:description" content="Begleitung bei Konflikten, Belastung und Veränderung. Erstgespräch anfragen." />
                <meta name="twitter:image" content="https://www.therapie-tolk.de/psychotherapie.jpg" />
                <link rel="canonical" href="https://www.therapie-tolk.de/systemische-therapie-luebeck" />
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'BreadcrumbList',
                        itemListElement: [
                            { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://www.therapie-tolk.de/' },
                            { '@type': 'ListItem', position: 2, name: 'Systemische Therapie', item: 'https://www.therapie-tolk.de/systemische-therapie-luebeck' }
                        ]
                    })}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Service',
                        name: 'Systemische Therapie Lübeck',
                        description: 'Systemische Therapie in Lübeck für Einzelpersonen. Muster verstehen, Beziehungen entlasten, Handlungsspielraum gewinnen.',
                        provider: { '@type': 'Person', name: 'Paulina Tolk', url: 'https://www.therapie-tolk.de/uebermich' },
                        areaServed: ['Lübeck', 'Schleswig-Holstein'],
                        url: 'https://www.therapie-tolk.de/systemische-therapie-luebeck'
                    })}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'FAQPage',
                        mainEntity: [
                            { '@type': 'Question', name: 'Ist systemische Therapie auch sinnvoll, wenn eigentlich alles okay ist?', acceptedAnswer: { '@type': 'Answer', text: 'Ja. Viele wünschen sich mehr Klarheit, Selbstsicherheit oder eine bessere Kommunikation – nicht nur in Krisen.' } },
                            { '@type': 'Question', name: 'Muss ich über alles sprechen?', acceptedAnswer: { '@type': 'Answer', text: 'Nein. Sie bestimmen Tempo und Tiefe. Wir arbeiten so, wie es hilfreich und stimmig für Sie ist.' } },
                            { '@type': 'Question', name: 'Arbeiten wir nur im Gespräch?', acceptedAnswer: { '@type': 'Answer', text: 'Hauptsächlich ja, ergänzt durch Methoden oder Übungen, wenn sie passen und Sie sie möchten.' } },
                            { '@type': 'Question', name: 'Kann ich auch online Termine machen?', acceptedAnswer: { '@type': 'Answer', text: 'Online-Termine sind nach Absprache möglich, wenn es zu Thema und Situation passt.' } },
                            { '@type': 'Question', name: 'Wie schnell merke ich etwas?', acceptedAnswer: { '@type': 'Answer', text: 'Oft entsteht Entlastung, wenn Dinge sortiert sind und ein Plan steht. Für stabile Veränderungen braucht es meist mehrere Schritte.' } },
                            { '@type': 'Question', name: 'Ist das Psychotherapie im Sinne der gesetzlichen Krankenkasse?', acceptedAnswer: { '@type': 'Answer', text: 'Ich arbeite als Heilpraktikerin für Psychotherapie im Rahmen von Privat- bzw. Selbstzahlerleistungen.' } }
                        ]
                    })}
                </script>
            </Helmet>
            <PageWrapper maxWidth="lg">
                <Box component="article" sx={{ display: 'flex', flexDirection: 'column', gap: 4, backgroundColor: (t) => t.palette.background.default, p: { xs: 2, sm: 4 } }}>
                    <Typography variant="h4" component="h1">
                        Systemische Therapie - in Lübeck, wenn Sie Klarheit und neue Schritte suchen
                    </Typography>
                    <Typography variant="subtitle1" component="p" color="text.secondary">
                        Muster verstehen, Beziehungen entlasten, Handlungsspielraum gewinnen, respektvoll, strukturiert und auf Ihre Lebenssituation abgestimmt.
                    </Typography>

                    <Divider />


                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Sie sind hier richtig, wenn Sie …
                        </Typography>
                        <Typography component="p" sx={{ mt: 2 }}>sich überfordert, innerlich unruhig oder dauerhaft angespannt fühlen.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>immer wieder in ähnliche Konflikte geraten (Partnerschaft, Familie, Arbeit).</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>sich neu sortieren möchten bei Trennung, Veränderung oder Neubeginn.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>sich nach mehr Selbstvertrauen, Grenzen und Klarheit sehnen.</Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Was „systemisch“ bedeutet – kurz und verständlich
                        </Typography>
                        <Typography component="p" color="text.secondary" sx={{ mb: 1.5 }}>
                            Systemische Therapie schaut nicht nur auf Symptome, sondern auf Zusammenhänge: Rollen, Erwartungen, Beziehungen, Stress und Lebensumstände.
                        </Typography>
                        <Typography component="p" color="text.secondary">
                            Es geht nicht darum, die Vergangenheit endlos zu wälzen, sondern nutzbare Erkenntnisse zu gewinnen und konkrete Schritte zu entwickeln, die in Ihren Alltag passen.
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Ablauf
                        </Typography>
                        <Typography component="p" sx={{ mt: 1.5 }}>Erstgespräch & Orientierung: wir klären, worum es geht und ob die Begleitung passt.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Ziel & Fokus: wir formulieren, woran wir arbeiten klar oder zunächst stabilisierend.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Muster erkennen: mit systemischen Fragen sichtbar machen, was festhält und was stärken kann.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Umsetzung im Alltag: kleine, machbare Schritte zu Kommunikation, Grenzen, Entscheidungen.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Rückblick & Festigung: prüfen, was wirkt, anpassen und stabilisieren.</Typography>
                    </Box>


                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Typische Themen
                        </Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Stress, innere Unruhe, Überforderung.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Selbstwert, Grenzen, Nein sagen.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Konflikte in Partnerschaft, Familie oder Arbeit.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Entscheidungsdruck, Orientierung, Neubeginn.</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Wiederkehrende Muster und Rollen (z. B. immer Verantwortung tragen).</Typography>
                        <Typography component="p" sx={{ mt: 2 }}>Kommunikation und Bedürfnisse ausdrücken.</Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Dauer, Häufigkeit, Kosten
                        </Typography>
                        <Typography component="p" color="text.secondary" sx={{ mb: 1.5 }}>
                            Der Rhythmus ist individuell; oft starten wir alle ein bis zwei Wochen und passen später an. Manche Themen brauchen wenige Termine, andere mehr Zeit.
                        </Typography>
                        <Typography component="p" color="text.secondary">
                            Die Sitzungen sind Privat-/Selbstzahlerleistungen. Eine transparente Übersicht finden Sie in der <Button component={RouterLink} to="/pricing" size="small">Kostenübersicht</Button>.
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            FAQ – häufige Fragen
                        </Typography>

                        <Box component="div" marginTop={3}>
                            <Typography fontWeight={600}>Ist systemische Therapie auch sinnvoll, wenn eigentlich alles okay ist?</Typography>
                            <Typography component="p" color="text.secondary" sx={{ m: 0 }}>Ja. Viele wünschen sich mehr Klarheit, Selbstsicherheit oder eine bessere Kommunikation – nicht nur in Krisen.</Typography>
                        </Box>
                        <Box component="div" marginTop={3}>
                            <Typography fontWeight={600}>Muss ich über alles sprechen?</Typography>
                            <Typography component="p" color="text.secondary" sx={{ m: 0 }}>Nein. Sie bestimmen Tempo und Tiefe. Wir arbeiten so, wie es hilfreich und stimmig für Sie ist.</Typography>
                        </Box>
                        <Box component="div" marginTop={3}>
                            <Typography fontWeight={600}>Arbeiten wir nur im Gespräch?</Typography>
                            <Typography component="p" color="text.secondary" sx={{ m: 0 }}>Hauptsächlich ja, ergänzt durch Methoden oder Übungen, wenn sie passen und Sie sie möchten.</Typography>
                        </Box>
                        <Box component="div" marginTop={3}>
                            <Typography fontWeight={600}>Kann ich auch online Termine machen?</Typography>
                            <Typography component="p" color="text.secondary" sx={{ m: 0 }}>Online-Termine sind nach Absprache möglich, wenn es zu Thema und Situation passt.</Typography>
                        </Box>
                        <Box component="div" marginTop={3}>
                            <Typography fontWeight={600}>Wie schnell merke ich etwas?</Typography>
                            <Typography component="p" color="text.secondary" sx={{ m: 0 }}>Oft entsteht Entlastung, wenn Dinge sortiert sind und ein Plan steht. Für stabile Veränderungen braucht es meist mehrere Schritte.</Typography>
                        </Box>
                        <Box component="div" marginTop={3}>
                            <Typography fontWeight={600}>Ist das Psychotherapie im Sinne der gesetzlichen Krankenkasse?</Typography>
                            <Typography component="p" color="text.secondary" sx={{ m: 0 }}>Ich arbeite als Heilpraktikerin für Psychotherapie im Rahmen von Privat- bzw. Selbstzahlerleistungen.</Typography>
                        </Box>
                    </Box>

                    <Box>
                        <Typography variant="h6" component="h2" gutterBottom>
                            Standort Lübeck
                        </Typography>
                        <Typography component="p" color="text.secondary">
                            Die Praxis befindet sich in Lübeck und ist gut erreichbar. Genauere Hinweise zu Anfahrt und Parkmöglichkeiten erhalten Sie bei Terminvereinbarung.
                        </Typography>
                    </Box>

                    <Box sx={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 1.5, marginTop: 4 }}>
                        <Typography variant="h6" component="h2">Bereit für das Erstgespräch?</Typography>
                        <Typography component="p" color="text.secondary">Schreiben Sie kurz, worum es geht und welche Tageszeiten für Sie passen. Ein paar Stichworte genügen.</Typography>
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

export default SystemischeTherapiePage;
