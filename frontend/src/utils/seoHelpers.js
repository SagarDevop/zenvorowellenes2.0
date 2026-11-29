/**
 * ZENVORO Wellness - Production SEO & Structured Data (Schema.org) Helpers
 */

export const SITE_URL = 'https://www.zenvoro.com';

/**
 * Generates an absolute HTTPS URL for any image or asset path
 */
export function getAbsoluteImageUrl(imagePath) {
  if (!imagePath) return `${SITE_URL}/images/banners/zenvoro_banner_shilajit.jpg`;
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }
  return `${SITE_URL}${imagePath.startsWith('/') ? '' : '/'}${imagePath}`;
}

/**
 * Builds Schema.org Organization structured data
 */
export function buildOrganizationSchema(customSettings = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'OnlineStore',
    '@id': `${SITE_URL}/#organization`,
    name: 'ZENVORO Wellness',
    legalName: 'ZENVORO Wellness Maison',
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.png`,
    image: `${SITE_URL}/images/banners/zenvoro_banner_shilajit.jpg`,
    description: "Pure Himalayan Shilajit, Stress-Relief Ashwagandha, and Complete Daily Multivitamin Gummies. 100% Vegetarian functional nutrition.",
    telephone: customSettings.supportPhone || '+91 90566 06053',
    email: customSettings.supportEmail || 'support@zenvoro.com',
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: customSettings.businessAddress?.street || 'Connaught Place',
      addressLocality: customSettings.businessAddress?.city || 'New Delhi',
      addressRegion: customSettings.businessAddress?.state || 'Delhi',
      postalCode: customSettings.businessAddress?.pincode || '110001',
      addressCountry: 'IN'
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: customSettings.supportPhone || '+91 90566 06053',
      contactType: 'customer support',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi']
    }
  };
}

/**
 * Builds Schema.org BreadcrumbList structured data
 */
export function buildBreadcrumbSchema(items = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url.startsWith('/') ? '' : '/'}${item.url}`
    }))
  };
}

/**
 * Builds Schema.org Product structured data
 */
export function buildProductSchema(product) {
  if (!product) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: [getAbsoluteImageUrl(product.image)],
    description: product.description,
    brand: {
      '@type': 'Brand',
      name: 'ZENVORO'
    },
    offers: {
      '@type': 'Offer',
      url: `${SITE_URL}/product/${product.id}`,
      priceCurrency: 'INR',
      price: product.price,
      priceValidUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      itemCondition: 'https://schema.org/NewCondition',
      availability: product.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      seller: {
        '@type': 'Organization',
        name: 'ZENVORO Wellness'
      }
    },
    aggregateRating: product.rating ? {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: parseInt(String(product.reviewCount || '100').replace(/[^0-9]/g, ''), 10) || 100
    } : undefined
  };
}
