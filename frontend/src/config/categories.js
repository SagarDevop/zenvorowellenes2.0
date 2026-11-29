/**
 * ZENVORO Wellness - Centralized Category Configuration (Frontend)
 */

export const OFFICIAL_CATEGORIES = [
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

export const FRONTEND_FILTER_CATEGORIES = [
  {
    id: 'all-products',
    name: 'All Formulations',
    icon: 'Sparkles',
    desc: 'Complete ZENVORO Functional Gummy Collection',
    image: '/images/products/shilazeetgummy.jpeg'
  },
  ...OFFICIAL_CATEGORIES
];

export const LEGACY_CATEGORY_MAP = {
  toilet_care: 'inner_power',
  bathroom_care: 'inner_power',
  glass_care: 'brain_focus',
  floor_care: 'deep_recovery',
  dishwash: 'deep_recovery',
  kitchen_care: 'inner_power',
  laundry_care: 'deep_recovery',
  hand_hygiene: 'deep_recovery'
};

export const isLegacyCategory = (category) => {
  return Boolean(LEGACY_CATEGORY_MAP[category]);
};

export const getCategoryDisplayName = (id) => {
  const targetId = LEGACY_CATEGORY_MAP[id] || id;
  const found = FRONTEND_FILTER_CATEGORIES.find((c) => c.id === targetId);
  return found ? found.name : 'All Formulations';
};
