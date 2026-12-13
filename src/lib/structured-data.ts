import { serviceLines, site } from '../data/site';

/**
 * Preferred site name for Google Search. Emit this on the homepage only.
 */
export function websiteJsonLd(homepage: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    alternateName: 'Mechaiah Software Studio',
    url: homepage,
  };
}

/**
 * Organization + ProfessionalService for the studio.
 * Location is country only: the site says Sri Lanka and nothing more specific.
 * No street, phone, or profile URL is invented. The Google Business Profile
 * slot is `site.googleBusinessProfile`, included in sameAs only when set.
 */
export function organizationJsonLd(homepage: string) {
  const organizationId = new URL('/#organization', homepage).href;
  const sameAs = [site.googleBusinessProfile, ...site.socials.map((item) => item.href)]
    .map((href) => href.trim())
    .filter((href) => /^https?:\/\//i.test(href));

  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': organizationId,
    name: site.name,
    description: site.description,
    url: homepage,
    email: site.email,
    logo: new URL('/brand/logo-on-light.png', homepage).href,
    image: new URL('/mechaiah-websites-custom-software.png', homepage).href,
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'LK',
    },
    areaServed: {
      '@type': 'Country',
      name: 'Sri Lanka',
    },
    sameAs,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Web development and custom software',
      itemListElement: serviceLines.flatMap((line) =>
        line.offerings.map((offering) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: offering.title,
            description: offering.body,
            serviceType: line.title,
            provider: { '@id': organizationId },
          },
        })),
      ),
    },
  };
}
