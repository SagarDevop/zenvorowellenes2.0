import { useEffect } from 'react';

const SITE_URL = 'https://www.zenvoro.com';
const DEFAULT_IMAGE = `${SITE_URL}/images/banners/zenvoro_banner_shilajit.jpg`;

/**
 * Helper to update or create a <meta> tag
 */
function setMetaTag(attrName, attrValue, content) {
  if (!content) return;
  let element = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attrName, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

/**
 * Helper to update or create a <link> tag
 */
function setLinkTag(rel, href) {
  if (!href) return;
  let element = document.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement('link');
    element.setAttribute(rel, rel);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

/**
 * SEOHead: Dynamic Client-Side Document Head Manager for ZENVORO Wellness
 */
export function SEOHead({
  title,
  description,
  canonical,
  ogImage,
  ogType = 'website',
  noindex = false,
  structuredData = null
}) {
  useEffect(() => {
    // 1. Update Document Title
    const formattedTitle = title
      ? (title.includes('ZENVORO') ? title : `${title} | ZENVORO Wellness`)
      : 'ZENVORO — Luxury Ayurvedic Functional Wellness Gummies';
    document.title = formattedTitle;

    // 2. Meta Description
    const formattedDesc = description ||
      "ZENVORO: Elevate your vitality with pure Himalayan Shilajit, Stress-Relief Ashwagandha, and Complete Daily Multivitamin Gummies. 100% Vegetarian, Gelatin-Free functional wellness.";
    setMetaTag('name', 'description', formattedDesc);

    // 3. Robots
    setMetaTag('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');

    // 4. Canonical URL
    const canonicalHref = canonical
      ? (canonical.startsWith('http') ? canonical : `${SITE_URL}${canonical.startsWith('/') ? '' : '/'}${canonical}`)
      : window.location.href.split('?')[0];
    setLinkTag('canonical', canonicalHref);

    // 5. Open Graph Meta Tags
    setMetaTag('property', 'og:site_name', 'ZENVORO Wellness');
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:title', formattedTitle);
    setMetaTag('property', 'og:description', formattedDesc);
    setMetaTag('property', 'og:url', canonicalHref);

    const resolvedOgImage = ogImage
      ? (ogImage.startsWith('http') ? ogImage : `${SITE_URL}${ogImage.startsWith('/') ? '' : '/'}${ogImage}`)
      : DEFAULT_IMAGE;
    setMetaTag('property', 'og:image', resolvedOgImage);

    // 6. Twitter Card Tags
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', formattedTitle);
    setMetaTag('name', 'twitter:description', formattedDesc);
    setMetaTag('name', 'twitter:image', resolvedOgImage);

    // 7. Schema.org JSON-LD Structured Data
    const scriptId = 'zenvoro-seo-json-ld';
    let scriptElement = document.getElementById(scriptId);

    if (structuredData) {
      if (!scriptElement) {
        scriptElement = document.createElement('script');
        scriptElement.id = scriptId;
        scriptElement.type = 'application/ld+json';
        document.head.appendChild(scriptElement);
      }
      scriptElement.textContent = JSON.stringify(structuredData);
    } else if (scriptElement) {
      scriptElement.remove();
    }
  }, [title, description, canonical, ogImage, ogType, noindex, structuredData]);

  return null;
}

export default SEOHead;
