import { useEffect } from 'react';
import { SITE_URL, DEFAULT_OG_IMAGE, PHONE_NUMBER, WHATSAPP_NUMBER } from '../config/siteConfig';

function upsertMeta(selector, attrName, attrValue, content) {
  if (!content || typeof document === 'undefined') return;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href) {
  if (!href || typeof document === 'undefined') return;
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export default function SeoHead({
  title,
  description,
  path = '/',
  image = DEFAULT_OG_IMAGE,
  type = 'website',
}) {
  useEffect(() => {
    if (typeof document === 'undefined') return;

    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${SITE_URL}${normalizedPath === '/' ? '' : normalizedPath}`;
    const absoluteImage = image.startsWith('http')
      ? image
      : `${SITE_URL}${image.startsWith('/') ? image : `/${image}`}`;

    if (title) {
      document.title = title;
      upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
      upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    }

    if (description) {
      upsertMeta('meta[name="description"]', 'name', 'description', description);
      upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
      upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    }

    upsertMeta('meta[property="og:type"]', 'property', 'og:type', type);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', absoluteImage);
    upsertMeta('meta[property="og:image:width"]', 'property', 'og:image:width', '1200');
    upsertMeta('meta[property="og:image:height"]', 'property', 'og:image:height', '630');
    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', absoluteImage);

    upsertCanonical(canonicalUrl);

    // Inject / update ProfessionalService JSON-LD structured data
    const schemaData = {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'Vantage Point Digital',
      description:
        'Web design, Google SEO, and WhatsApp-ready business websites in Kenya.',
      url: SITE_URL,
      telephone: PHONE_NUMBER,
      areaServed: {
        '@type': 'Country',
        name: 'Kenya',
      },
      sameAs: [`https://wa.me/${WHATSAPP_NUMBER}`],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: PHONE_NUMBER,
        contactType: 'customer service',
        availableLanguage: ['English', 'Swahili'],
        url: `https://wa.me/${WHATSAPP_NUMBER}`,
      },
    };

    let ldScript = document.head.querySelector('script[data-vp-jsonld="true"]');
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.type = 'application/ld+json';
      ldScript.setAttribute('data-vp-jsonld', 'true');
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(schemaData);
  }, [title, description, path, image, type]);

  return null;
}
