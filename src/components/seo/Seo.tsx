import { Helmet } from 'react-helmet-async';
import { PRACTICE_ID, SITE_URL, absoluteUrl } from '../../site';

export interface Crumb {
  name: string;
  path: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface SeoService {
  name: string;
  description: string;
  areaServed?: string[];
}

export interface SeoProps {
  title: string;
  description: string;
  path: string;
  /** Bildpfad ab Domainwurzel, z. B. "/couple.jpg" */
  image?: string;
  ogType?: 'website' | 'profile';
  /** Brotkrumen ohne Startseite; die Startseite wird automatisch vorangestellt. */
  crumbs?: Crumb[];
  service?: SeoService;
  faq?: FaqItem[];
  jsonLd?: object[];
  noindex?: boolean;
}

const HOME: Crumb = { name: 'Startseite', path: '/' };

export default function Seo({
  title,
  description,
  path,
  image = '/titelbild.jpg',
  ogType = 'website',
  crumbs,
  service,
  faq,
  jsonLd = [],
  noindex = false,
}: SeoProps) {
  const url = absoluteUrl(path);
  // encodeURI, weil einzelne Bilddateien Umlaute im Namen tragen.
  const imageUrl = encodeURI(`${SITE_URL}${image}`);
  const trail = path === '/' ? [HOME] : [HOME, ...(crumbs ?? [])];

  const schemas: object[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: trail.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: absoluteUrl(c.path),
      })),
    },
  ];

  if (service) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.name,
      description: service.description,
      url,
      // "Deutschland" steht für Online-Angebote und wird als Land ausgezeichnet.
      areaServed: (service.areaServed ?? ['Lübeck', 'Schleswig-Holstein']).map((area) =>
        area === 'Deutschland' ? { '@type': 'Country', name: 'Deutschland' } : area,
      ),
      provider: { '@id': PRACTICE_ID },
      availableChannel: {
        '@type': 'ServiceChannel',
        ...(service.areaServed?.includes('Deutschland') ? { name: 'Online per Video' } : {}),
        serviceUrl: absoluteUrl('/kontakt'),
      },
    });
  }

  if (faq && faq.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  schemas.push(...jsonLd);

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? 'noindex,follow' : 'index,follow'} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(s)}
        </script>
      ))}
    </Helmet>
  );
}
