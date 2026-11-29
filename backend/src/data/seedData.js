const seedProducts = [
  {
    id: 'prod_1',
    name: 'ZENVORO Shilajit Gummies (Strength, Stamina & Vitality)',
    shortName: 'ZENVORO Shilajit Gummies',
    slug: 'zenvoro-shilajit-gummies',
    brand: 'ZENVORO',
    category: 'inner_power',
    section: 'best_sellers',
    size: '30 Gummies',
    price: 480,
    originalPrice: 599,
    discountPercent: 20,
    stockQuantity: 150,
    inStock: true,
    status: 'active',
    isActive: true,
    rating: 4.9,
    reviewCount: '1,840',
    ratingsCount: '4,920',
    image: '/images/products/shilazeetgummy.jpeg',
    backImage: '/images/products/shelazeetgumy back.jpeg',
    images: [
      '/images/products/shilazeetgummy.jpeg',
      '/images/products/shelazeetgumy back.jpeg'
    ],
    badge: '20% OFF',
    assured: true,
    companionId: 'prod_2',
    comboDiscount: 480,
    comboSavingsPercent: 25,
    description: 'Made with pure Himalayan Shilajit for peak performance. Enriched with 250mg purified Shilajit resin per chewable gummy in delicious tamarind flavour. Boosts overall well-being, male health, and stamina.',
    availableSizes: [
      { size: '30 Gummies (1 Bottle)', price: 480, originalPrice: 599, discount: '20% off', stockQuantity: 50, inStock: true },
      { size: '60 Gummies (Pack of 2)', price: 939, originalPrice: 1198, discount: '22% off', stockQuantity: 50, inStock: true },
      { size: '90 Gummies (Pack of 3)', price: 1379, originalPrice: 1797, discount: '23% off', stockQuantity: 50, inStock: true }
    ],
    highlights: [
      '250mg Purified Himalayan Shilajit Resin per chewable gummy',
      'Rich in natural Fulvic Acid & 84+ essential ionic trace minerals',
      'Boosts physical stamina, energy, male health & vitality',
      'Delicious Natural Tamarind Flavour with zero bitter aftertaste',
      'Ayurvedic Proprietary Medicine, 100% Vegetarian & Lab Certified'
    ],
    specifications: {
      'Form': 'Chewable Herbal Gummies',
      'Quantity': '30 Gummies (Bottle)',
      'Key Ingredient': 'Shilajit Resin (Asphaltum punjabianum) 250mg',
      'Flavour': 'Tamarind Flavour',
      'Dosage': 'Two gummies daily or as directed by the physician',
      'Diet Type': '100% Vegetarian (Green Dot)',
      'Country of Origin': 'India',
      'Shelf Life': '24 Months'
    },
    marketplaceLinks: {
      amazon: 'https://www.amazon.in/s?k=Zenvoro+Shilajit+Gummies',
      flipkart: 'https://www.flipkart.com/search?q=Zenvoro+Shilajit+Gummies',
      meesho: 'https://www.meesho.com/search?q=Zenvoro+Gummies'
    },
    reviews: [
      {
        id: 'rev_1',
        author: 'Vikramaditya Rathore',
        location: 'Mumbai, Maharashtra',
        rating: 5,
        date: '2 days ago',
        title: 'Delicious taste and great energy boost!',
        comment: 'I hated the bitter taste of Shilajit resin, but these gummies taste amazing with tamarind flavor. Within 4 days my afternoon fatigue was completely gone. 10/10 product!'
      },
      {
        id: 'rev_2',
        author: 'Arjun Singhania',
        location: 'Bengaluru, Karnataka',
        rating: 5,
        date: '1 week ago',
        title: 'Authentic Shilajit benefits in gummy form',
        comment: 'Very convenient to take daily. The packaging is premium and the gummies are soft and fresh. Highly recommended.'
      }
    ]
  },
  {
    id: 'prod_2',
    name: 'ZENVORO Ashwagandha Gummies (Stress Relief & Vitality)',
    shortName: 'ZENVORO Ashwagandha Gummies',
    slug: 'zenvoro-ashwagandha-gummies',
    brand: 'ZENVORO',
    category: 'brain_focus',
    section: 'best_sellers',
    size: '30 Gummies',
    price: 424,
    originalPrice: 499,
    discountPercent: 15,
    stockQuantity: 120,
    inStock: true,
    status: 'active',
    isActive: true,
    rating: 4.8,
    reviewCount: '1,210',
    ratingsCount: '3,450',
    image: '/images/products/Aswgantha gummy.jpeg',
    backImage: '/images/products/Aswagantha gummy back.jpeg',
    images: [
      '/images/products/Aswgantha gummy.jpeg',
      '/images/products/Aswagantha gummy back.jpeg'
    ],
    badge: '15% OFF',
    assured: true,
    companionId: 'prod_3',
    comboDiscount: 299,
    comboSavingsPercent: 22,
    description: 'Formulated with premium Ashwagandha extract (150mg) enhanced with BioPerine® (5mg) and Vitamin B6 (1.2mg) for maximum absorption. Relieves everyday stress, calms the mind, and fuels sustained energy.',
    availableSizes: [
      { size: '30 Gummies (1 Bottle)', price: 424, originalPrice: 499, discount: '15% off', stockQuantity: 60, inStock: true },
      { size: '60 Gummies (Pack of 2)', price: 829, originalPrice: 998, discount: '17% off', stockQuantity: 60, inStock: true }
    ],
    highlights: [
      '150mg Premium Ashwagandha Extract per chewable gummy',
      'Infused with 5mg BioPerine® (Piperine) for accelerated bio-absorption',
      'Enriched with Vitamin B6 (63.16% RDA) for nerve health & relaxation',
      'Clinically proven adaptogen to lower cortisol & anxiety levels',
      'Natural Mixed Fruit Flavour, 100% Vegetarian, Gelatin-Free'
    ],
    specifications: {
      'Form': 'Chewable Nutraceutical Gummies',
      'Quantity': '30 Gummies (Bottle)',
      'Key Ingredients': 'Ashwagandha 150mg, BioPerine® 5mg, Vitamin B6 1.2mg',
      'Flavour': 'Natural Mixed Fruit Flavour',
      'Dosage': 'Take 1 Gummy daily or as directed by Healthcare Professional',
      'Diet Type': '100% Vegetarian',
      'Country of Origin': 'India',
      'Shelf Life': '24 Months'
    },
    reviews: [
      {
        id: 'rev_3',
        author: 'Rohan Mehta',
        location: 'Gurugram, Haryana',
        rating: 5,
        date: '3 days ago',
        title: 'Calms stress and helps sleep peacefully',
        comment: 'Taking one gummy after work has made a huge difference. Stress dissolves easily and I wake up fresh without feeling groggy.'
      },
      {
        id: 'rev_4',
        author: 'Ananya Deshmukh',
        location: 'Pune, Maharashtra',
        rating: 5,
        date: '5 days ago',
        title: 'Great fruit taste, effective results',
        comment: 'Love the mixed fruit flavor. Helped immensely with work stress.'
      }
    ]
  },
  {
    id: 'prod_3',
    name: 'ZENVORO Multivitamin Gummies (Complete Daily Nutrition)',
    shortName: 'ZENVORO Multivitamin Gummies',
    slug: 'zenvoro-multivitamin-gummies',
    brand: 'ZENVORO',
    category: 'deep_recovery',
    section: 'best_sellers',
    size: '30 Gummies',
    price: 424,
    originalPrice: 499,
    discountPercent: 15,
    stockQuantity: 140,
    inStock: true,
    status: 'active',
    isActive: true,
    rating: 4.9,
    reviewCount: '980',
    ratingsCount: '2,860',
    image: '/images/products/Multivitamin gummy.jpeg',
    backImage: '/images/products/multivitamin gummy back.jpeg',
    images: [
      '/images/products/Multivitamin gummy.jpeg',
      '/images/products/multivitamin gummy back.jpeg'
    ],
    badge: '15% OFF',
    assured: true,
    companionId: 'prod_1',
    comboDiscount: 299,
    comboSavingsPercent: 20,
    description: 'Comprehensive daily health supplement packed with essential Vitamins (A, B-Complex, C, D2) and vital Minerals (Iron, Magnesium, Zinc, Selenium). Boosts immune defense, vision health, and all-day vitality.',
    availableSizes: [
      { size: '30 Gummies (1 Bottle)', price: 424, originalPrice: 499, discount: '15% off', stockQuantity: 70, inStock: true },
      { size: '60 Gummies (Pack of 2)', price: 829, originalPrice: 998, discount: '17% off', stockQuantity: 70, inStock: true }
    ],
    highlights: [
      'Complete spectrum of essential multivitamins & trace minerals',
      'Fortified with Vitamin A, B-Complex (B1, B2, B6, Biotin), C & D2',
      'Loaded with Zinc, Magnesium, Iron & Selenium for immune barrier',
      'Promotes healthy vision, hair, skin, and muscular wellness',
      'Delicious Mix Fruit Flavour that makes daily nutrition fun & effortless'
    ],
    specifications: {
      'Form': 'Chewable Health Supplement Gummies',
      'Quantity': '30 Gummies (Bottle)',
      'Vitamins': 'Vitamin A, B1, B2, B3, B6, Biotin, Vitamin C, Vitamin D2',
      'Minerals': 'Iron, Magnesium, Manganese, Iodine, Zinc, Selenium',
      'Flavour': 'Delicious Mix Fruit Flavour',
      'Dosage': 'Children (4-6 yr): 1 Gummy / Adults: 2 Gummies daily',
      'Diet Type': '100% Vegetarian',
      'Country of Origin': 'India',
      'Shelf Life': '24 Months'
    },
    reviews: [
      {
        id: 'rev_5',
        author: 'Kavita Chawla',
        location: 'New Delhi, Delhi',
        rating: 5,
        date: '4 days ago',
        title: 'Best tasting daily multivitamin!',
        comment: 'My whole family loves these gummies. It covers all daily essentials from Vitamin A to Zinc, and taking vitamins has never been this tasty and enjoyable.'
      },
      {
        id: 'rev_6',
        author: 'Siddharth Nair',
        location: 'Hyderabad, Telangana',
        rating: 5,
        date: '1 week ago',
        title: 'Energy and immunity boost in a gummy',
        comment: 'Noticed a clear improvement in my daily energy and immunity. 100% vegetarian and gentle on the stomach.'
      }
    ]
  }
];

const seedCategories = [
  { id: 'inner_power', name: 'Shilajit Gummies', icon: 'Flame', description: 'Strength, Stamina & Male Vitality' },
  { id: 'brain_focus', name: 'Ashwagandha', icon: 'Brain', description: 'Stress Relief, Calm Mind & Nootropic Focus' },
  { id: 'deep_recovery', name: 'Multivitamins', icon: 'Moon', description: 'Complete Daily Nutrition & Cellular Recovery' },
  { id: 'trio_ritual', name: 'The Gummy Trio', icon: 'Sparkles', description: 'The Complete Ayurvedic Wellness Ritual' }
];

const seedCoupons = [
  {
    code: 'GAURAV5',
    description: 'Diwali Festive Special: Extra 5% OFF',
    discountType: 'percentage',
    discountValue: 5,
    minOrderValue: 200,
    isActive: true
  },
  {
    code: 'ZEN5',
    description: 'Maison Welcome: Extra 5% OFF',
    discountType: 'percentage',
    discountValue: 5,
    minOrderValue: 200,
    isActive: true
  },
  {
    code: 'SPECIAL5',
    description: 'Exclusive 5% OFF on Ayurvedic Gummies',
    discountType: 'percentage',
    discountValue: 5,
    minOrderValue: 200,
    isActive: true
  }
];

const staticBanners = {
  announcement: {
    text: 'Diwali Festive Special: Extra 5% OFF with code Gaurav5 • Free Express Shipping across India',
    code: 'Gaurav5',
    discount: '5% OFF'
  },
  heroSlides: [
    {
      id: 'banner_shilajit',
      title: 'ZENVORO Shilajit Gummies',
      productId: 'prod_1',
      image: '/images/banners/Zenvoro Shilajit Gummy Premium Ad.png'
    },
    {
      id: 'banner_ashwagandha',
      title: 'ZENVORO Ashwagandha Gummies',
      productId: 'prod_2',
      image: '/images/banners/Zenvoro Ashwagandha Gummies Wellness Ad.png'
    },
    {
      id: 'banner_multivitamin',
      title: 'ZENVORO Multivitamin Gummies',
      productId: 'prod_3',
      image: '/images/banners/Zenvoro Multivitamin Gummies Wellness Ad.jpg'
    }
  ],
  hero: {
    badge: '100% VEGETARIAN AYURVEDIC GUMMIES',
    title: 'Elevate Your Inner Power',
    subtitle: 'Pure Himalayan Shilajit, Stress-Relief Ashwagandha & Complete Daily Multivitamins',
    ctaText: 'EXPLORE THE TRIO',
    image: '/images/products/shilazeetgummy.jpeg'
  }
};

module.exports = {
  seedProducts,
  seedCategories,
  seedCoupons,
  staticBanners,
  initialProducts: seedProducts,
  initialCategories: seedCategories,
  initialCoupons: seedCoupons,
  initialBanners: staticBanners
};
