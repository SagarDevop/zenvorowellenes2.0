/**
 * ZENVORO Wellness - Centralized Category Configuration (Backend)
 */

const OFFICIAL_CATEGORIES = [
  {
    id: 'inner_power',
    name: 'Shilajit Gummies',
    icon: 'Flame',
    desc: 'Strength, Stamina & Male Vitality',
    image: '/images/products/shilazeetgummy.jpeg'
  },
  {
    id: 'brain_focus',
    name: 'Ashwagandha',
    icon: 'Brain',
    desc: 'Stress Relief, Calm Mind & Nootropic Focus',
    image: '/images/products/Aswgantha gummy.jpeg'
  },
  {
    id: 'deep_recovery',
    name: 'Multivitamins',
    icon: 'Moon',
    desc: 'Complete Daily Nutrition & Cellular Recovery',
    image: '/images/products/Multivitamin gummy.jpeg'
  },
  {
    id: 'trio_ritual',
    name: 'The Gummy Trio',
    icon: 'Sparkles',
    desc: 'The Complete Ayurvedic Wellness Ritual',
    image: '/images/banners/zenvoro_banner_shilajit.jpg'
  }
];

const OFFICIAL_CATEGORY_IDS = OFFICIAL_CATEGORIES.map((c) => c.id);

const FILTER_ONLY_SLUGS = ['all', 'all-products'];

const isFilterOnlyCategory = (category) => {
  return FILTER_ONLY_SLUGS.includes(category);
};

module.exports = {
  OFFICIAL_CATEGORIES,
  OFFICIAL_CATEGORY_IDS,
  FILTER_ONLY_SLUGS,
  isFilterOnlyCategory
};
