import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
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

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Helmet>
        <meta name="theme-color" content="#85ab7f" />
        <meta property="og:site_name" content="Therapie Paulina Tolk" />
        <meta property="og:locale" content="de_DE" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Paulina Tolk – Systemische Therapie",
            url: "https://www.therapie-tolk.de",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Beckergrube 2",
              addressLocality: "Lübeck",
              postalCode: "23552",
              addressCountry: "DE"
            },
            telephone: "+49 157 55504410",
            email: "therapie.tolk@gmail.com",
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "customer service",
              telephone: "+49 157 55504410",
              areaServed: "Schleswig-Holstein"
            }
          })}
        </script>
      </Helmet>
      <Navbar />
      <Routes>
        <Route path="/" element={<Content />} />
        <Route path="/preise" element={<Pricing />} />
        <Route path="/uebermich" element={<Vita />} />
        <Route path="/impressum" element={<Impressum />} />
        <Route path="/startseite" element={<Content />} />
        <Route path="/kontakt" element={<Contact />} />
        <Route path="/policy" element={<Policy />} />
        <Route path="/leistungen" element={<Service />} />
        <Route path="/systemische-therapie-luebeck" element={<SystemischeTherapiePage />} />
        <Route path="/paartherapie-luebeck" element={<PaartherapiePage />} />
        <Route path="/hypnose-luebeck" element={<HypnosePage />} />
        <Route path="/angst-innere-unruhe-luebeck" element={<AngstUnruhePage />} />
        <Route path="/sexualtherapie-luebeck" element={<SexualtherapiePage />} />
        <Route path="/persoenlichkeitsentwicklung-luebeck" element={<PersoenlichkeitsentwicklungPage />} />
        <Route path="/familientherapie-luebeck" element={<FamilientherapiePage />} />
        <Route path="/mutterschaft-luebeck" element={<MutterschaftPage />} />
        <Route path="/elternschaft-luebeck" element={<ElternschaftPage />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;