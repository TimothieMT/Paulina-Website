// Zentrale Angaben zur Praxis. Preise, Adresse und Navigation stehen nur hier,
// damit sie auf allen Seiten und in den strukturierten Daten übereinstimmen.

export const SITE_URL = 'https://www.therapie-tolk.de';
export const SITE_NAME = 'Therapie Paulina Tolk';
export const PRACTICE_ID = `${SITE_URL}/#praxis`;
export const PERSON_ID = `${SITE_URL}/#paulina-tolk`;

export const PRACTICE = {
  name: 'Systemische Therapie Paulina Tolk',
  street: 'Beckergrube 2',
  postalCode: '23552',
  city: 'Lübeck',
  phoneDisplay: '0157 55504410',
  phoneHref: 'tel:+4915755504410',
  phoneSchema: '+49 157 55504410',
  email: 'therapie.tolk@gmail.com',
  latitude: 53.8697364,
  longitude: 10.6873729,
  mapUrl: 'https://www.google.de/maps/place/Beckergrube+2,+23552+L%C3%BCbeck/',
};

export const PRICES = {
  single: '139 €',
  singleMinutes: 50,
  multi: '196 €',
  multiMinutes: 90,
  // Einstiegspreis pro Zeitstunde, wenn ein Arbeitgeber das Coaching beauftragt und bezahlt.
  businessFrom: '180 €',
};

export interface NavLink {
  name: string;
  path: string;
}

// Eigene Seite für Online-Termine, damit das Angebot auch ohne Ortsbezug gefunden wird.
export const ONLINE_THERAPY: NavLink = { name: 'Online-Therapie', path: '/online-therapie' };

export const THERAPY_PAGES: NavLink[] = [
  { name: 'Systemische Therapie', path: '/systemische-therapie-luebeck' },
  { name: 'Angst & innere Unruhe', path: '/angst-innere-unruhe-luebeck' },
  { name: 'Paartherapie', path: '/paartherapie-luebeck' },
  { name: 'Sexualtherapie', path: '/sexualtherapie-luebeck' },
  { name: 'Familientherapie', path: '/familientherapie-luebeck' },
  { name: 'Mutterschaft', path: '/mutterschaft-luebeck' },
  { name: 'Elternschaft', path: '/elternschaft-luebeck' },
  { name: 'Hypnose', path: '/hypnose-luebeck' },
  ONLINE_THERAPY,
];

export const COACHING_HUB: NavLink = {
  name: 'Persönlichkeitsentwicklung & Coaching',
  path: '/coaching-luebeck',
};

// Angebot für Unternehmen: Workshops für Teams, im Coaching-Bereich eingehängt.
export const WORKSHOPS: NavLink = { name: 'Workshops für Unternehmen', path: '/workshops-fuer-unternehmen' };

export const COACHING_PAGES: NavLink[] = [
  { name: 'Persönlichkeitsentwicklung', path: '/persoenlichkeitsentwicklung-luebeck' },
  { name: 'Coaching für Beruf & Führung', path: '/business-coaching-luebeck' },
  { name: 'Stress & Burnout-Prävention', path: '/stress-burnout-coaching-luebeck' },
  { name: 'Online-Coaching', path: '/online-coaching' },
  WORKSHOPS,
];

export const absoluteUrl = (path: string) => `${SITE_URL}${path === '/' ? '/' : path}`;
