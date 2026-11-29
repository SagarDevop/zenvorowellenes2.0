const mongoose = require('mongoose');

const DEFAULT_PILLARS = [
  {
    step: 1,
    title: 'Standardized 75%+ Fulvic Acid',
    description:
      'Purified grade Himalayan Shilajit harvested above 18,000 feet, laboratory standardized to deliver deep cellular energy and natural stamina.',
    icon: 'ShieldCheck',
    isEnabled: true
  },
  {
    step: 2,
    title: 'Clinically Proven KSM-66',
    description:
      'Full-spectrum Ashwagandha root extract proven to regulate cortisol, reduce mental fatigue, and promote serene, restorative sleep cycles.',
    icon: 'Sparkles',
    isEnabled: true
  },
  {
    step: 3,
    title: '100% Pectin Vegan Gummies',
    description:
      'Zero gelatin, zero corn syrup, and non-GMO. Enriched with natural fruit extracts and bio-available vitamins for daily vitality.',
    icon: 'ShieldCheck',
    isEnabled: true
  }
];

const DEFAULT_COMPARISON_ITEMS = [
  {
    feature: 'Active Ayurvedic Concentration',
    asmShine: 'Standardized Bio-Actives',
    ordinaryCleaners: 'Unstandardized Crude Powders'
  },
  {
    feature: 'Gummy Formulation Base',
    asmShine: '100% Fruit Pectin (Vegan)',
    ordinaryCleaners: 'Animal Gelatin & High Sugar'
  },
  {
    feature: 'Bioavailability & Absorption',
    asmShine: 'Maximized Fulvic Complex',
    ordinaryCleaners: 'Poor Gut Absorption'
  },
  {
    feature: 'Lab Testing & Safety',
    asmShine: 'Heavy Metal & Microbial Certified',
    ordinaryCleaners: 'Untested Local Batches'
  }
];

const pillarSchema = new mongoose.Schema({
  step: { type: Number, default: 1 },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  icon: { type: String, default: 'ShieldCheck' },
  isEnabled: { type: Boolean, default: true }
}, { _id: false });

const comparisonItemSchema = new mongoose.Schema({
  feature: { type: String, required: true },
  asmShine: { type: String, default: '' },
  ordinaryCleaners: { type: String, default: '' }
}, { _id: false });

const aboutContentSchema = new mongoose.Schema(
  {
    status: {
      type: String,
      enum: ['DRAFT', 'PUBLISHED'],
      default: 'PUBLISHED',
      index: true
    },
    version: {
      type: Number,
      default: 1
    },

    // 1. Hero Section
    hero: {
      brandName: { type: String, default: 'ZENVORO Wellness' },
      heading: { type: String, default: 'The ZENVORO Wellness Standard' },
      tagline: { type: String, default: 'ANCIENT AYURVEDA • MODERN VITALITY' },
      badge: { type: String, default: '100% PURE AYURVEDIC WELLNESS' },
      image: {
        type: String,
        default: '/images/products/the_gummy_trio_hero.png'
      },
      imageAlt: { type: String, default: 'ZENVORO Wellness Ayurvedic Formulations' },
      metaChips: {
        type: [String],
        default: ['Standardized 75% Fulvic Acid', 'KSM-66 Certified Ashwagandha', '100% Vegan Pectin Gummies']
      },
      isVisible: { type: Boolean, default: true }
    },

    // 2. The Genesis Story / Manifesto
    story: {
      tag: { type: String, default: 'OUR HERITAGE & SCIENCE' },
      title: { type: String, default: 'Bridging Ancient Vedic Wisdom With Modern Longevity' },
      description: {
        type: String,
        default:
          'ZENVORO Wellness was born to revolutionize daily health. We unite high-altitude Himalayan botanicals, clinically researched KSM-66 Ashwagandha, and pure Gold Grade Shilajit into delicious, gelatin-free wellness gummies designed for modern lifestyles.'
      },
      isVisible: { type: Boolean, default: true }
    },

    // 3. Mission & Vision
    mission: {
      title: { type: String, default: 'Our Mission: Pure, Potent Daily Wellness' },
      description: {
        type: String,
        default:
          'To provide authentic, certified Ayurvedic daily supplements that empower peak physical endurance, stress resilience, and lifelong vitality without synthetic shortcuts.'
      },
      image: {
        type: String,
        default: '/images/products/the_gummy_trio_hero.png'
      },
      isVisible: { type: Boolean, default: true }
    },
    vision: {
      title: { type: String, default: 'Our Vision: Global Benchmark in Natural Living' },
      description: {
        type: String,
        default:
          'Pioneering plant-powered wellness rituals that make authentic Ayurvedic wisdom accessible, enjoyable, and proven effective for every household.'
      },
      image: { type: String, default: '' },
      isVisible: { type: Boolean, default: true }
    },

    // 4. 3 Pillars (Why Choose ZENVORO Wellness)
    pillars: {
      type: [pillarSchema],
      default: () => DEFAULT_PILLARS
    },
    pillarsVisible: { type: Boolean, default: true },

    // 5. Comparison Table (The Verdict)
    comparison: {
      tag: { type: String, default: 'THE VERDICT' },
      title: { type: String, default: 'ZENVORO Wellness vs Ordinary Supplements' },
      items: {
        type: [comparisonItemSchema],
        default: () => DEFAULT_COMPARISON_ITEMS
      },
      isVisible: { type: Boolean, default: true }
    },

    // 6. Product Showcase Section
    productShowcase: {
      heading: { type: String, default: 'Targeted Ayurvedic Formulations' },
      description: {
        type: String,
        default:
          'Engineered for maximum bio-absorption. Discover our flagship Shilajit, Ashwagandha, and Multivitamin daily gummies.'
      },
      isVisible: { type: Boolean, default: true }
    },

    // 7. Direct Manufacturer Support / Contact
    contact: {
      tag: { type: String, default: 'CUSTOMER CARE' },
      title: { type: String, default: 'Direct Wellness Support' },
      helpline: { type: String, default: '+91 8901 271 271' },
      email: { type: String, default: 'support@zenvoro.com' },
      address: { type: String, default: 'ZENVORO Wellness Labs, Kurukshetra, Haryana, PIN: 136118' },
      operatingHours: { type: String, default: 'Monday – Saturday, 9:00 AM – 6:00 PM IST' },
      isVisible: { type: Boolean, default: true }
    },

    // 8. SEO Metadata
    seo: {
      metaTitle: {
        type: String,
        default: 'About Us — The ZENVORO Wellness Standard of Authentic Ayurveda'
      },
      metaDescription: {
        type: String,
        default:
          'Discover how ZENVORO Wellness harnesses pure Himalayan Shilajit, KSM-66 Ashwagandha, and vital nutrients in premium 100% vegan gummies.'
      },
      canonicalUrl: {
        type: String,
        default: 'https://www.zenvoro.com/about'
      },
      ogTitle: {
        type: String,
        default: 'About ZENVORO Wellness — Luxury Ayurvedic Maison'
      },
      ogDescription: {
        type: String,
        default:
          'Ancient Ayurvedic botanicals formulated into premium daily wellness gummies. 100% vegan, gelatin-free, and lab tested.'
      },
      ogImage: {
        type: String,
        default: '/images/products/the_gummy_trio_hero.png'
      },
      keywords: {
        type: [String],
        default: [
          'ZENVORO Wellness',
          'Shilajit gummies',
          'Ashwagandha gummies',
          'Ayurvedic supplements',
          'vegan gummies India',
          'multivitamin gummies'
        ]
      }
    },

    publishedAt: { type: Date, default: Date.now },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  },
  {
    timestamps: true
  }
);

/**
 * Singleton getter for Published content.
 * Automatically seeds the existing About Us content if no record exists,
 * and auto-heals any legacy or placeholder contact details.
 */
aboutContentSchema.statics.getPublishedContent = async function () {
  let content = await this.findOne({ status: 'PUBLISHED' }).sort({ updatedAt: -1 });
  if (!content) {
    content = await this.create({ status: 'PUBLISHED' });
    console.log('[AboutContent] Seeded initial published About Us content.');
    return content;
  }

  let dirty = false;

  if (!content.pillars || content.pillars.length === 0) {
    content.pillars = DEFAULT_PILLARS;
    dirty = true;
  }
  if (!content.comparison || !content.comparison.items || content.comparison.items.length === 0) {
    content.comparison = content.comparison || {};
    content.comparison.items = DEFAULT_COMPARISON_ITEMS;
    dirty = true;
  }

  // Ensure hero image uses fast Zenvoro banner
  if (!content.hero?.image || content.hero.image.includes('asm-shine')) {
    content.hero = content.hero || {};
    content.hero.image = '/images/banners/hero_banner.jpeg';
    dirty = true;
  }

  // Auto-migrate legacy/dummy contact details to real manufacturer details
  const contact = content.contact || {};
  if (
    !contact.helpline ||
    contact.helpline.includes('1800') ||
    contact.email === 'care@zenvoro.com'
  ) {
    content.contact = {
      tag: 'CUSTOMER CARE',
      title: 'ZENVORO Wellness Support',
      helpline: '+91 90566 06053',
      email: 'support@zenvoro.com',
      address: 'ZENVORO Wellness Maison, Connaught Place, New Delhi 110001',
      operatingHours: 'Monday – Saturday, 9:00 AM – 6:00 PM IST',
      isVisible: true
    };
    dirty = true;
    console.log('[AboutContent] Auto-migrated published contact info to ZENVORO details.');
  }

  if (dirty) {
    await content.save();
  }

  return content;
};

/**
 * Singleton getter for Draft content.
 * Returns existing draft or creates one cloned from published content.
 */
aboutContentSchema.statics.getDraftContent = async function () {
  let draft = await this.findOne({ status: 'DRAFT' });
  if (!draft) {
    const published = await this.getPublishedContent();
    const publishedObj = published.toObject();
    delete publishedObj._id;
    delete publishedObj.createdAt;
    delete publishedObj.updatedAt;
    delete publishedObj.__v;

    draft = await this.create({
      ...publishedObj,
      status: 'DRAFT'
    });
    console.log('[AboutContent] Created draft clone from published About Us content.');
  } else {
    const contact = draft.contact || {};
    if (
      !contact.helpline ||
      contact.helpline.includes('1800') ||
      contact.email === 'care@zenvoro.com'
    ) {
      draft.contact = {
        tag: 'CUSTOMER CARE',
        title: 'ZENVORO Wellness Support',
        helpline: '+91 90566 06053',
        email: 'support@zenvoro.com',
        address: 'ZENVORO Wellness Maison, Connaught Place, New Delhi 110001',
        operatingHours: 'Monday – Saturday, 9:00 AM – 6:00 PM IST',
        isVisible: true
      };
      await draft.save();
      console.log('[AboutContent] Auto-migrated draft contact info to ZENVORO details.');
    }

    if (!draft.hero?.image || draft.hero.image.includes('asm-shine')) {
      draft.hero = draft.hero || {};
      draft.hero.image = '/images/banners/hero_banner.jpeg';
      await draft.save();
    }
  }
  return draft;
};

module.exports = mongoose.model('AboutContent', aboutContentSchema);

