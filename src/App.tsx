import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Impressum from './components/Content/Impressum';
import Content from './components/Content/Content';
import Vita from './components/Content/Vita.tsx';
import Contact from './components/Content/Contact.tsx';
import Footer from './components/Footer/Footer.tsx';
import Navbar from './components/Navbar/Navbar';
import Policy from './components/Content/Policy.tsx';
import Pricing from './components/Content/pricing.tsx';
import Service from './components/Content/Service.tsx';
import { Divider } from '@mui/material';

function App() {
  return (
    <Router>
      <Helmet>
        <meta name="theme-color" content="#85ab7f" />
        <meta property="og:site_name" content="Therapie Paulina Tolk" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      <Navbar />
      <Routes>
        <Route path="/" element={<Content />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/aboutme" element={<Vita />} />
        <Route path="/impressum" element={<Impressum />} />
        <Route path="/content" element={<Content />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/policy" element={<Policy />} />
        <Route path="/services" element={<Service />} />
      </Routes>
      <Divider sx={{ borderColor: '#85ab7f', marginTop: 3 }} />
      <Footer />
    </Router>
  );
}

export default App;