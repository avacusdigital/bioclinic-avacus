import { CLINIC_CONFIG, FAQ_ITEMS, SERVICES } from '../config/clinic';

/**
 * Dados estruturados JSON-LD oficiais da Clínica Dra. Mariana Harkbart (MH Clinic).
 * Sem avaliações fictícias, sem AggregateRating inventado e sem horários contraditórios.
 */
export function buildStructuredDataJson(): string {
  const siteUrl = CLINIC_CONFIG.siteUrl.replace(/\/$/, '');

  const sameAs = [
    CLINIC_CONFIG.social.instagram.url,
    CLINIC_CONFIG.social.tiktok.url,
  ].filter(Boolean);

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: CLINIC_CONFIG.name,
        legalName: CLINIC_CONFIG.legalName,
        taxID: CLINIC_CONFIG.cnpj,
        url: siteUrl,
        logo: {
          '@type': 'ImageObject',
          url: `${siteUrl}${CLINIC_CONFIG.logo.src}`,
        },
        email: CLINIC_CONFIG.contact.emailCommercial,
        telephone: `+${CLINIC_CONFIG.contact.whatsappInternational}`,
        sameAs,
      },
      {
        '@type': 'HealthAndBeautyBusiness',
        '@id': `${siteUrl}/#localbusiness`,
        name: CLINIC_CONFIG.name,
        alternateName: CLINIC_CONFIG.shortBrand,
        legalName: CLINIC_CONFIG.legalName,
        taxID: CLINIC_CONFIG.cnpj,
        description: CLINIC_CONFIG.seo.description,
        url: siteUrl,
        image: `${siteUrl}/og-image.jpg`,
        logo: `${siteUrl}${CLINIC_CONFIG.logo.src}`,
        telephone: `+${CLINIC_CONFIG.contact.whatsappInternational}`,
        email: CLINIC_CONFIG.contact.emailCommercial,
        address: {
          '@type': 'PostalAddress',
          streetAddress: `${CLINIC_CONFIG.contact.address.building}, ${CLINIC_CONFIG.contact.address.street}, ${CLINIC_CONFIG.contact.address.complement} - ${CLINIC_CONFIG.contact.address.neighborhood}`,
          addressLocality: CLINIC_CONFIG.contact.address.city,
          addressRegion: CLINIC_CONFIG.contact.address.state,
          addressCountry: CLINIC_CONFIG.contact.address.country,
        },
        areaServed: {
          '@type': 'City',
          name: `${CLINIC_CONFIG.contact.address.city} - ${CLINIC_CONFIG.contact.address.state}`,
        },
        hasMap: CLINIC_CONFIG.contact.mapsShareUrl,
        sameAs,
        founder: {
          '@type': 'Person',
          name: CLINIC_CONFIG.professional.name,
          jobTitle: CLINIC_CONFIG.professional.role,
          identifier: CLINIC_CONFIG.professional.registration,
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Procedimentos — Clínica Dra. Mariana Harkbart',
          itemListElement: SERVICES.map((service) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: service.name,
              description: service.shortDescription,
              serviceType: service.categoryLabel,
              provider: {
                '@id': `${siteUrl}/#localbusiness`,
              },
            },
          })),
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteUrl}/#faq`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${siteUrl}/#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Início',
            item: `${siteUrl}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Procedimentos',
            item: `${siteUrl}/#procedimentos`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Agendamento',
            item: `${siteUrl}/#agendamento`,
          },
        ],
      },
    ],
  };

  return JSON.stringify(graph);
}
