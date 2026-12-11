import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useEffect, useLayoutEffect } from 'react';
import Impressum from './components/Content/Impressum';
import Content from './components/Content/Content';
import Vita from './components/Content/Vita.tsx';
import Contact from './components/Content/Contact.tsx';
import Footer from './components/Footer/Footer.tsx';
import Navbar from './components/Navbar/Navbar';
import Policy from './components/Content/Policy.tsx';
import Pricing from './components/Content/pricing.tsx';
import Service from './components/Content/Service.tsx';
import SystemischeTherapiePage from './components/Content/SystemischeTherapie';
import PaartherapiePage from './components/Content/Paartherapie';
import HypnosePage from './components/Content/Hypnose';
import AngstUnruhePage from './components/Content/AngstUnruhe';
import SexualtherapiePage from './components/Content/Sexualtherapie';
import PersoenlichkeitsentwicklungPage from './components/Content/Persoenlichkeitsentwicklung';
import FamilientherapiePage from './components/Content/Familientherapie';
import MutterschaftPage from './components/Content/Mutterschaft';
import ElternschaftPage from './components/Content/Elternschaft';
import CoachingPage from './components/Content/Coaching';
import BusinessCoachingPage from './components/Content/BusinessCoaching';
import StressBurnoutPage from './components/Content/StressBurnout';
import OnlineCoachingPage from './components/Content/OnlineCoaching';
import WorkshopsPage from './components/Content/Workshops';
import OnlineTherapiePage from './components/Content/OnlineTherapie';
import NotFound from './components/Content/NotFound';
import { PERSON_ID, PRACTICE, PRACTICE_ID, SITE_NAME, SITE_URL } from './site';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  // Ensure the browser does not restore scroll on history navigation
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      const { scrollRestoration } = window.history;
      window.history.scrollRestoration = 'manual';
      return () => {
        window.history.scrollRestoration = scrollRestoration;
      };
    }
    return undefined;
  }, []);

  // Jump to top immediately on every route change
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    // Fallbacks, falls ein anderes Scroll-Element greift
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);

  return null;
};

// Die Praxis als ein einziger Eintrag für alle Seiten. Einzelne Seiten verweisen per @id darauf.
// Montag und Donnerstag 11–12 Uhr ist die telefonische Sprechzeit, keine Öffnungszeit der Praxis;
// Termine finden nach Vereinbarung statt.
const practiceSchema = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'ProfessionalService'],
  '@id': PRACTICE_ID,
  name: PRACTICE.name,
  description:
    'Privatpraxis für systemische Therapie, Paar- und Familientherapie sowie Persönlichkeitsentwicklung und Coaching in Lübeck und deutschlandweit online per Video.',
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/titelbild.jpg`,
  logo: `${SITE_URL}/Logo.png`,
  telephone: PRACTICE.phoneSchema,
  email: PRACTICE.email,
  priceRange: '€€',
  address: {
    '@type': 'PostalAddress',
    streetAddress: PRACTICE.street,
    addressLocality: PRACTICE.city,
    postalCode: PRACTICE.postalCode,
    addressRegion: 'Schleswig-Holstein',
    addressCountry: 'DE',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: PRACTICE.latitude,
    longitude: PRACTICE.longitude,
  },
  hasMap: PRACTICE.mapUrl,
  // Vor Ort in Lübeck, per Video in ganz Deutschland.
  areaServed: [
    { '@type': 'City', name: 'Lübeck' },
    { '@type': 'State', name: 'Schleswig-Holstein' },
    { '@type': 'Country', name: 'Deutschland' },
  ],
  founder: {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Paulina Tolk',
    jobTitle: 'Systemische Therapeutin und Beraterin',
    url: `${SITE_URL}/uebermich`,
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'Terminvereinbarung',
    telephone: PRACTICE.phoneSchema,
    email: PRACTICE.email,
    availableLanguage: 'de',
    hoursAvailable: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Monday', opens: '11:00', closes: '12:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Thursday', opens: '11:00', closes: '12:00' },
    ],
  },
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Helmet>
        <meta name="theme-color" content="#85ab7f" />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:locale" content="de_DE" />
        <script type="application/ld+json">{JSON.stringify(practiceSchema)}</script>
      </Helmet>
      <Navbar />
      <Routes>
        <Route path="/" element={<Content />} />
        <Route path="/preise" element={<Pricing />} />
        <Route path="/uebermich" element={<Vita />} />
        <Route path="/impressum" element={<Impressum />} />
        <Route path="/kontakt" element={<Contact />} />
        <Route path="/policy" element={<Policy />} />
        <Route path="/leistungen" element={<Service />} />
        <Route path="/systemische-therapie-luebeck" element={<SystemischeTherapiePage />} />
        <Route path="/paartherapie-luebeck" element={<PaartherapiePage />} />
        <Route path="/hypnose-luebeck" element={<HypnosePage />} />
        <Route path="/angst-innere-unruhe-luebeck" element={<AngstUnruhePage />} />
        <Route path="/sexualtherapie-luebeck" element={<SexualtherapiePage />} />
        <Route path="/familientherapie-luebeck" element={<FamilientherapiePage />} />
        <Route path="/mutterschaft-luebeck" element={<MutterschaftPage />} />
        <Route path="/elternschaft-luebeck" element={<ElternschaftPage />} />
        <Route path="/coaching-luebeck" element={<CoachingPage />} />
        <Route path="/persoenlichkeitsentwicklung-luebeck" element={<PersoenlichkeitsentwicklungPage />} />
        <Route path="/business-coaching-luebeck" element={<BusinessCoachingPage />} />
        <Route path="/stress-burnout-coaching-luebeck" element={<StressBurnoutPage />} />
        <Route path="/online-coaching" element={<OnlineCoachingPage />} />
        <Route path="/workshops-fuer-unternehmen" element={<WorkshopsPage />} />
        <Route path="/online-therapie" element={<OnlineTherapiePage />} />
        {/* Alte Adressen: /startseite war ein Duplikat der Startseite, /pricing ein toter Link. */}
        <Route path="/startseite" element={<Navigate to="/" replace />} />
        <Route path="/pricing" element={<Navigate to="/preise" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
