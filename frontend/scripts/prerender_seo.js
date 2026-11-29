/**
 * ZENVORO Wellness - Static Pre-rendering & SEO Engine
 * Generates crawlable HTML snapshots with custom meta tags, canonical links,
 * Open Graph, Twitter cards, and Schema.org JSON-LD for every route.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SITE_URL = 'https://www.zenvoro.com';
const DIST_DIR = path.resolve(__dirname, '../dist');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');

// 3 Core ZENVORO Formulations
const FALLBACK_PRODUCTS = [
  {
    id: 'prod_1',
    name: 'ZENVORO Shilajit Gummies (Strength, Stamina & Vitality)',
    shortName: 'ZENVORO Shilajit Gummies',
    category: 'inner_power',
    price: 480,
    originalPrice: 599,
    size: '30 Gummies (Bottle)',
    image: '/images/products/shilazeetgummy.jpeg',
    description: 'Formulated with 250mg Purified Himalayan Shilajit Resin per chewable gummy in delicious tamarind flavour. Boosts stamina, male vitality, and cellular energy.'
  },
  {
    id: 'prod_2',
    name: 'ZENVORO Ashwagandha Gummies (Stress Relief & Vitality)',
    shortName: 'ZENVORO Ashwagandha Gummies',
    category: 'brain_focus',
    price: 424,
    originalPrice: 499,
    size: '30 Gummies (Bottle)',
    image: '/images/products/Aswgantha gummy.jpeg',
    description: '150mg Premium Ashwagandha Root Extract enhanced with BioPerine® and Vitamin B6. Relieves cortisol-induced stress, promotes tranquil mind, and restful sleep.'
  },
  {
    id: 'prod_3',
    name: 'ZENVORO Multivitamin Gummies (Complete Daily Nutrition)',
    shortName: 'ZENVORO Multivitamin Gummies',
    category: 'deep_recovery',
    price: 424,
    originalPrice: 499,
    size: '30 Gummies (Bottle)',
    image: '/images/products/Multivitamin gummy.jpeg',
    description: 'Comprehensive daily multivitamin supplement packed with essential Vitamins (A, B-Complex, C, D2) and minerals (Zinc, Iron, Magnesium, Selenium) for full-spectrum vitality.'
  }
];

const CATEGORIES = [
  {
    id: 'inner_power',
    name: 'Shilajit Gummies',
    desc: 'Pure Himalayan Shilajit Gummies for Strength, Stamina & Male Vitality'
  },
  {
    id: 'brain_focus',
    name: 'Ashwagandha Gummies',
    desc: 'Adaptogenic Ashwagandha Gummies for Stress Relief, Calm Mind & Rest'
  },
  {
    id: 'deep_recovery',
    name: 'Multivitamin Gummies',
    desc: 'Complete Daily Spectrum Multivitamin Gummies for Cellular Nutrition & Immunity'
  },
  {
    id: 'trio_ritual',
    name: 'The Gummy Trio',
    desc: 'The Complete Ayurvedic Wellness Ritual: Shilajit, Ashwagandha & Multivitamins'
  }
];

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function generateSnapshot(template, { title, description, canonical, ogImage, ogType = 'website', structuredData = null }) {
  let html = template;

  const fullCanonical = canonical.startsWith('http')
    ? canonical
    : `${SITE_URL}${canonical.startsWith('/') ? '' : '/'}${canonical}`;

  const fullImage = ogImage
    ? (ogImage.startsWith('http') ? ogImage : `${SITE_URL}${ogImage.startsWith('/') ? '' : '/'}${ogImage}`)
    : `${SITE_URL}/images/banners/zenvoro_banner_shilajit.jpg`;

  // Replace Title
  html = html.replace(/<title>.*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);

  // Replace or inject Meta Description
  if (html.includes('name="description"')) {
    html = html.replace(/<meta name="description" content=".*?"\s*\/?>/i, `<meta name="description" content="${escapeHtml(description)}" />`);
  } else {
    html = html.replace('</head>', `  <meta name="description" content="${escapeHtml(description)}" />\n  </head>`);
  }

  // Canonical Tag
  if (html.includes('rel="canonical"')) {
    html = html.replace(/<link rel="canonical" href=".*?"\s*\/?>/i, `<link rel="canonical" href="${escapeHtml(fullCanonical)}" />`);
  } else {
    html = html.replace('</head>', `  <link rel="canonical" href="${escapeHtml(fullCanonical)}" />\n  </head>`);
  }

  // Inject Open Graph and Twitter tags
  const ogTags = `
    <!-- Pre-rendered Open Graph Tags -->
    <meta property="og:site_name" content="ZENVORO Wellness" />
    <meta property="og:type" content="${escapeHtml(ogType)}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${escapeHtml(fullCanonical)}" />
    <meta property="og:image" content="${escapeHtml(fullImage)}" />
    <!-- Pre-rendered Twitter Cards -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${escapeHtml(fullImage)}" />
  `;
  html = html.replace('</head>', `${ogTags}\n  </head>`);

  // Inject Schema.org JSON-LD
  if (structuredData) {
    const jsonLd = `\n    <script type="application/ld+json">\n${JSON.stringify(structuredData, null, 2)}\n    </script>\n  `;
    html = html.replace('</head>', `${jsonLd}</head>`);
  }

  return html;
}

function writeSnapshot(relPath, content) {
  const targetPath = path.join(DIST_DIR, relPath);
  const targetDir = path.dirname(targetPath);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  fs.writeFileSync(targetPath, content, 'utf8');
}

async function runPrerender() {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    console.error('[Prerender SEO] dist/index.html not found.');
    return;
  }

  const template = fs.readFileSync(TEMPLATE_PATH, 'utf8');
  console.log('[Prerender SEO] Generating search-engine optimized static snapshots for ZENVORO...');

  // 1. Home Page Snapshot
  writeSnapshot('index.html', generateSnapshot(template, {
    title: 'ZENVORO — Luxury Ayurvedic Functional Wellness Gummies',
    description: 'Elevate your inner power with pure Himalayan Shilajit, Stress-Relief Ashwagandha, and Complete Daily Multivitamin Gummies. 100% Vegetarian functional nutrition.',
    canonical: '/',
    ogImage: '/images/banners/zenvoro_banner_shilajit.jpg'
  }));

  // 2. Products Catalog (/products)
  writeSnapshot('products/index.html', generateSnapshot(template, {
    title: 'All Functional Formulations — ZENVORO Wellness',
    description: 'Explore the complete ZENVORO functional gummy collection: Shilajit, Ashwagandha, and Multivitamins. Pure ingredients with zero artificial shortcuts.',
    canonical: '/products',
    ogImage: '/images/banners/zenvoro_banner_shilajit.jpg'
  }));

  // 3. Categories (/categories)
  writeSnapshot('categories/index.html', generateSnapshot(template, {
    title: 'Wellness Categories — ZENVORO Functional Gummies',
    description: 'Browse ZENVORO formulations by wellness intent: Inner Power & Stamina, Stress Relief & Sleep, and Daily Cellular Recovery.',
    canonical: '/categories'
  }));

  // 4. Per Category Pages
  CATEGORIES.forEach((cat) => {
    writeSnapshot(`categories/${cat.id}/index.html`, generateSnapshot(template, {
      title: `${cat.name} — ZENVORO Wellness`,
      description: cat.desc,
      canonical: `/categories/${cat.id}`
    }));
  });

  // 5. Product Detail Pages
  FALLBACK_PRODUCTS.forEach((prod) => {
    writeSnapshot(`product/${prod.id}/index.html`, generateSnapshot(template, {
      title: `${prod.name} — ZENVORO Wellness`,
      description: prod.description,
      canonical: `/product/${prod.id}`,
      ogImage: prod.image,
      ogType: 'product',
      structuredData: {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: prod.name,
        image: [`${SITE_URL}${prod.image}`],
        description: prod.description,
        brand: { '@type': 'Brand', name: 'ZENVORO' },
        offers: {
          '@type': 'Offer',
          url: `${SITE_URL}/product/${prod.id}`,
          priceCurrency: 'INR',
          price: prod.price,
          availability: 'https://schema.org/InStock'
        }
      }
    }));
  });

  // 6. About Page
  writeSnapshot('about-us/index.html', generateSnapshot(template, {
    title: 'About Our Philosophy — ZENVORO Wellness Maison',
    description: 'Where ancient Himalayan Ayurvedic wisdom meets modern bioavailability. Discover the story and scientific standards behind ZENVORO.',
    canonical: '/about-us'
  }));

  // 7. Contact Page
  writeSnapshot('contact/index.html', generateSnapshot(template, {
    title: 'Contact Concierge — ZENVORO Wellness Support',
    description: 'Contact ZENVORO customer advisory team for formulation assistance, order inquiries, and wellness guidance.',
    canonical: '/contact'
  }));

  // 8. Legal Policies
  writeSnapshot('terms-and-conditions/index.html', generateSnapshot(template, {
    title: 'Terms & Conditions — ZENVORO Wellness',
    description: 'Official Terms & Conditions governing ZENVORO Wellness purchases, deliveries, and platform usage.',
    canonical: '/terms-and-conditions'
  }));

  writeSnapshot('privacy-policy/index.html', generateSnapshot(template, {
    title: 'Privacy Policy — ZENVORO Wellness',
    description: 'Official Privacy Policy detailing data protection, user security, and confidentiality at ZENVORO Wellness.',
    canonical: '/privacy-policy'
  }));

  writeSnapshot('refund-policy/index.html', generateSnapshot(template, {
    title: 'Refund & Return Policy — ZENVORO Wellness',
    description: 'Official Return, Replacement and Refund guidelines for ZENVORO Wellness products.',
    canonical: '/refund-policy'
  }));

  console.log('[Prerender SEO] Successfully prerendered all 3 ZENVORO products, categories, and core storefront pages!');
}

runPrerender().catch(console.error);
