/**
 * Rameshwaram General Store — Interactive Storefront Script
 * Vanilla JavaScript: variables, arrays, objects, for-loops,
 * if/else conditionals, named functions, DOM manipulation, events & localStorage.
 */

'use strict';

/* ==========================================================================
   1. STORE CONFIG & PRODUCT CATALOG DATA
========================================================================== */
const STORE_WHATSAPP_NUMBER = '919829000000'; // Replace with real store WhatsApp number
const STORAGE_KEY = 'rameshwaram_inquiry_cart_v1';
const INITIAL_VISIBLE_COUNT = 9;

const PRODUCTS = [
  {
    id: 'washing-soap-brands',
    name: 'Clothes Washing Soap (Detergent Bars)',
    category: 'Daily Essentials',
    price: '₹10 – ₹60',
    packs: '140 g · 250 g · 1 kg',
    supply: 'Retail & Bulk',
    variantLabel: 'Select Soap Brand & Pack',
    variants: [
      { label: 'Rin Detergent Bar (140 g) — ₹10', price: '₹10', unitPrice: 10 },
      { label: 'Rin Detergent Bar (250 g) — ₹20', price: '₹20', unitPrice: 20 },
      { label: 'Nirma Super Bar (250 g) — ₹20', price: '₹20', unitPrice: 20 },
      { label: 'Chandraprakash Washing Soap (250 g) — ₹15', price: '₹15', unitPrice: 15 },
      { label: 'Chandraprakash Washing Soap (1 kg Pack) — ₹58', price: '₹58', unitPrice: 58 },
      { label: 'Saras Washing Soap (250 g) — ₹15', price: '₹15', unitPrice: 15 },
      { label: 'Saras Washing Soap (1 kg Pack) — ₹60', price: '₹60', unitPrice: 60 }
    ],
    keywords: 'clothes washing soap detergent bar kapde sabun rin nirma super chandraprakash saras',
    description:
      'Trusted laundry detergent bars including Rin, Nirma Super, Chandraprakash, and Saras for daily clothes washing.'
  },
  {
    id: 'basmati-rice',
    name: 'Basmati Rice (5 Varieties)',
    category: 'Grains & Pulses',
    price: '₹60 – ₹140 / kg',
    packs: '1 kg · 5 kg · 25 kg',
    supply: 'Retail & Bulk',
    variantLabel: 'Select Variety / Rate',
    variants: [
      { label: 'Classic Basmati (1 kg) — ₹60', price: '₹60 / kg', unitPrice: 60 },
      { label: 'Daily Choice Basmati (1 kg) — ₹70', price: '₹70 / kg', unitPrice: 70 },
      { label: 'Premium Basmati (1 kg) — ₹95', price: '₹95 / kg', unitPrice: 95 },
      { label: 'Aged Royal Basmati (1 kg) — ₹130', price: '₹130 / kg', unitPrice: 130 },
      { label: 'Extra-Long Special Basmati (1 kg) — ₹140', price: '₹140 / kg', unitPrice: 140 }
    ],
    description:
      'Five graded basmati rice options from everyday family meals to extra-long aged festive pulao.'
  },
  {
    id: 'broken-rice',
    name: 'Broken Rice (Tukda / Kinki)',
    category: 'Grains & Pulses',
    price: '₹45 – ₹60 / kg',
    packs: '1 kg · 5 kg · 25 kg',
    supply: 'Retail & Bulk',
    variantLabel: 'Select Grade / Rate',
    variants: [
      { label: 'Standard Grade (1 kg) — ₹45', price: '₹45 / kg', unitPrice: 45 },
      { label: 'Fine Aromatic Grade (1 kg) — ₹60', price: '₹60 / kg', unitPrice: 60 }
    ],
    description:
      'Cleanly sorted broken rice ideal for soft khichdi, kheer, idli batter, and daily home cooking.'
  },
  {
    id: 'chakki-atta',
    name: 'Chakki Fresh Wheat Atta',
    category: 'Grains & Pulses',
    price: '₹185 – ₹470',
    packs: '5 kg · 10 kg',
    supply: 'Retail & Bulk',
    variantLabel: 'Select Brand & Pack',
    variants: [
      { label: 'Narayan Gold (5 kg) — ₹185', price: '₹185', unitPrice: 185 },
      { label: 'Narayan Gold (10 kg) — ₹360', price: '₹360', unitPrice: 360 },
      { label: 'Bhakti Bhog (5 kg) — ₹220', price: '₹220', unitPrice: 220 },
      { label: 'Bhakti Bhog (10 kg) — ₹435', price: '₹435', unitPrice: 435 },
      { label: 'Aashirvaad (5 kg) — ₹250', price: '₹250', unitPrice: 250 },
      { label: 'Aashirvaad (10 kg) — ₹470', price: '₹470', unitPrice: 470 }
    ],
    keywords: 'narayan gold bhakti bhagti bhog aashirvaad wheat flour',
    description:
      'Trusted whole-wheat atta brands—Narayan Gold, Bhakti Bhog, and Aashirvaad—for soft rotis.'
  },
  {
    id: 'tuar-dal',
    name: 'Tuar Dal (Daily Grade)',
    category: 'Grains & Pulses',
    price: '₹36 – ₹138',
    packs: '250 g · 500 g · 1 kg',
    supply: 'Retail & Bulk',
    variantLabel: 'Select Pack Size',
    variants: [
      { label: '250 g Pack — ₹36', price: '₹36', unitPrice: 36 },
      { label: '500 g Pack — ₹70', price: '₹70', unitPrice: 70 },
      { label: '1 kg Pack — ₹138', price: '₹138', unitPrice: 138 }
    ],
    keywords: 'toor dal pulses',
    description:
      'Clean, fast-cooking everyday Tuar dal available in 250 g, 500 g, and 1 kg household packs.'
  },
  {
    id: 'arhar-dal',
    name: 'Arhar Dal (Unpolished Premium)',
    category: 'Grains & Pulses',
    price: '₹38 – ₹145',
    packs: '250 g · 500 g · 1 kg',
    supply: 'Retail & Bulk',
    variantLabel: 'Select Pack Size',
    variants: [
      { label: '250 g Pack — ₹38', price: '₹38', unitPrice: 38 },
      { label: '500 g Pack — ₹74', price: '₹74', unitPrice: 74 },
      { label: '1 kg Pack — ₹145', price: '₹145', unitPrice: 145 }
    ],
    keywords: 'arhar toor unpolished pulses',
    description:
      'Rich, aromatic unpolished Arhar dal ideal for flavorful daily tadka dal and sambar.'
  },
  {
    id: 'moong-dal-green',
    name: 'Moong Dal Green (Chhilka)',
    category: 'Grains & Pulses',
    price: '₹32 – ₹120',
    packs: '250 g · 500 g · 1 kg',
    supply: 'Retail & Bulk',
    variantLabel: 'Select Pack Size',
    variants: [
      { label: '250 g Pack — ₹32', price: '₹32', unitPrice: 32 },
      { label: '500 g Pack — ₹62', price: '₹62', unitPrice: 62 },
      { label: '1 kg Pack — ₹120', price: '₹120', unitPrice: 120 }
    ],
    keywords: 'green moong chhilka dal',
    description:
      'Nutritious green chhilka moong dal for light, protein-rich everyday dal, khichdi, and cheela.'
  },
  {
    id: 'moong-ka-mogar',
    name: 'Moong Ka Mogar (Yellow Split)',
    category: 'Grains & Pulses',
    price: '₹32 – ₹118',
    packs: '250 g · 500 g · 1 kg',
    supply: 'Retail & Bulk',
    variantLabel: 'Select Pack Size',
    variants: [
      { label: '250 g Pack — ₹32', price: '₹32', unitPrice: 32 },
      { label: '500 g Pack — ₹60', price: '₹60', unitPrice: 60 },
      { label: '1 kg Pack — ₹118', price: '₹118', unitPrice: 118 }
    ],
    keywords: 'moong mogar yellow dhuli dal',
    description:
      'Golden dehusked moong ka mogar for quick everyday cooking, namkeen, and moong dal halwa.'
  },
  {
    id: 'black-dal',
    name: 'Black Dal (Urad Sabut / Kali Dal)',
    category: 'Grains & Pulses',
    price: '₹33 – ₹125',
    packs: '250 g · 500 g · 1 kg',
    supply: 'Retail & Bulk',
    variantLabel: 'Select Pack Size',
    variants: [
      { label: '250 g Pack — ₹33', price: '₹33', unitPrice: 33 },
      { label: '500 g Pack — ₹64', price: '₹64', unitPrice: 64 },
      { label: '1 kg Pack — ₹125', price: '₹125', unitPrice: 125 }
    ],
    keywords: 'black dal kali urad sabut',
    description:
      'Whole black urad dal for rich dal makhani, traditional winter recipes, and homemade papad.'
  },
  {
    id: 'white-urad-mogar',
    name: 'White Urad Mogar (Dhuli Dal)',
    category: 'Grains & Pulses',
    price: '₹35 – ₹132',
    packs: '250 g · 500 g · 1 kg',
    supply: 'Retail & Bulk',
    variantLabel: 'Select Pack Size',
    variants: [
      { label: '250 g Pack — ₹35', price: '₹35', unitPrice: 35 },
      { label: '500 g Pack — ₹68', price: '₹68', unitPrice: 68 },
      { label: '1 kg Pack — ₹132', price: '₹132', unitPrice: 132 }
    ],
    keywords: 'white mogar dhuli urad vada idli dal',
    description:
      'Clean creamy white urad mogar ideal for crispy medu vada, soft idli batter, and festive snacks.'
  },
  {
    id: 'local-mirchi',
    name: 'Local Fresh Mirchi Powder',
    category: 'Spices & Masalas',
    price: '₹85 – ₹165',
    packs: '250 g · 500 g',
    supply: 'Local Fresh',
    variantLabel: 'Select Pack Size',
    variants: [
      { label: '250 g Pack — ₹85', price: '₹85', unitPrice: 85 },
      { label: '500 g Pack — ₹165', price: '₹165', unitPrice: 165 }
    ],
    keywords: 'lal mirch red chilli powder mathania',
    description:
      'Freshly ground local red chilli powder with natural vibrant color and authentic Rajasthani heat.'
  },
  {
    id: 'local-turmeric',
    name: 'Local Fresh Turmeric (Haldi) Powder',
    category: 'Spices & Masalas',
    price: '₹65 – ₹125',
    packs: '250 g · 500 g',
    supply: 'Local Fresh',
    variantLabel: 'Select Pack Size',
    variants: [
      { label: '250 g Pack — ₹65', price: '₹65', unitPrice: 65 },
      { label: '500 g Pack — ₹125', price: '₹125', unitPrice: 125 }
    ],
    keywords: 'haldi turmeric powder',
    description:
      'Pure, aromatic local fresh haldi powder milled cleanly with zero artificial fillers or dye.'
  },
  {
    id: 'local-dhaniya',
    name: 'Local Fresh Dhaniya Powder',
    category: 'Spices & Masalas',
    price: '₹70 – ₹135',
    packs: '250 g · 500 g',
    supply: 'Local Fresh',
    variantLabel: 'Select Pack Size',
    variants: [
      { label: '250 g Pack — ₹70', price: '₹70', unitPrice: 70 },
      { label: '500 g Pack — ₹135', price: '₹135', unitPrice: 135 }
    ],
    keywords: 'coriander dhaniya powder',
    description:
      'Fragrant stone-ground coriander powder packed fresh in 250 g and 500 g pouches for daily sabzis.'
  },
  {
    id: 'sabut-mirchi',
    name: 'Sabut Mirchi (Whole Red Chilli)',
    category: 'Spices & Masalas',
    price: '₹95 – ₹185',
    packs: '250 g · 500 g',
    supply: 'Whole Spices',
    variantLabel: 'Select Pack Size',
    variants: [
      { label: '250 g Pack — ₹95', price: '₹95', unitPrice: 95 },
      { label: '500 g Pack — ₹185', price: '₹185', unitPrice: 185 }
    ],
    keywords: 'whole red chilli sabut mirchi',
    description:
      'Sun-dried whole red chillies with bold color and natural heat for tadka, pickles, and home grinding.'
  },
  {
    id: 'sabut-dhaniya',
    name: 'Sabut Dhaniya (Whole Coriander)',
    category: 'Spices & Masalas',
    price: '₹55 – ₹105',
    packs: '250 g · 500 g',
    supply: 'Whole Spices',
    variantLabel: 'Select Pack Size',
    variants: [
      { label: '250 g Pack — ₹55', price: '₹55', unitPrice: 55 },
      { label: '500 g Pack — ₹105', price: '₹105', unitPrice: 105 }
    ],
    keywords: 'whole coriander seeds sabut dhaniya',
    description:
      'Aromatic whole coriander seeds cleaned and packed fresh in 250 g and 500 g packs.'
  },
  {
    id: 'iodized-salt',
    name: 'Iodized Salt (Tata, Patanjali, Nirma)',
    category: 'Spices & Masalas',
    price: '₹21 – ₹28 / kg',
    packs: '1 kg Pack',
    supply: 'Branded Packs',
    variantLabel: 'Select Brand',
    variants: [
      { label: 'Tata Salt (1 kg) — ₹28', price: '₹28 / kg', unitPrice: 28 },
      { label: 'Patanjali Salt (1 kg) — ₹22', price: '₹22 / kg', unitPrice: 22 },
      { label: 'Nirma Shuddh Salt (1 kg) — ₹21', price: '₹21 / kg', unitPrice: 21 }
    ],
    keywords: 'namak salt tata patanjali nirma',
    description:
      'Everyday free-flowing iodized table salt from Tata, Patanjali, and Nirma in sealed 1 kg packs.'
  },
  {
    id: 'desi-ghee',
    name: 'Pure Desi Ghee (Madhu & Saras)',
    category: 'Oils & Ghee',
    price: '₹55 – ₹575',
    packs: '100 g · 500 g · 1 kg',
    supply: 'Retail & Bulk',
    variantLabel: 'Select Brand & Size',
    variants: [
      { label: 'Madhu Ghee (100 g) — ₹55', price: '₹55', unitPrice: 55 },
      { label: 'Madhu Ghee (500 g) — ₹240', price: '₹240', unitPrice: 240 },
      { label: 'Madhu Ghee (1 kg) — ₹470', price: '₹470', unitPrice: 470 },
      { label: 'Saras Ghee (100 g) — ₹65', price: '₹65', unitPrice: 65 },
      { label: 'Saras Ghee (500 g) — ₹285', price: '₹285', unitPrice: 285 },
      { label: 'Saras Ghee (1 kg) — ₹575', price: '₹575', unitPrice: 575 }
    ],
    keywords: 'ghee saras madhu pure desi',
    description:
      'Trusted Rajasthan favorite Saras Ghee and Madhu Pure Ghee in 100 g, 500 g, and 1 kg packs.'
  },
  {
    id: 'sarso-oil',
    name: 'Sarso Ka Tail (Mustard Oil)',
    category: 'Oils & Ghee',
    price: '₹48 – ₹180',
    packs: '250 g · 500 g · 1 kg',
    supply: 'Retail & Bulk',
    variantLabel: 'Select Pack Size',
    variants: [
      { label: '250 g Bottle — ₹48', price: '₹48', unitPrice: 48 },
      { label: '500 g Bottle — ₹92', price: '₹92', unitPrice: 92 },
      { label: '1 kg Bottle — ₹180', price: '₹180', unitPrice: 180 }
    ],
    keywords: 'mustard oil sarson kachi ghani',
    description:
      'Rich, pungent sarso ka tail for traditional cooking, pickles, and winter kitchen staples.'
  },
  {
    id: 'parachute-coconut-oil',
    name: 'Parachute Pure Coconut Oil',
    category: 'Oils & Ghee',
    price: '₹125 – ₹445',
    packs: '250 g · 500 g · 1 kg',
    supply: 'Branded Packs',
    variantLabel: 'Select Pack Size',
    variants: [
      { label: '250 g Pack — ₹125', price: '₹125', unitPrice: 125 },
      { label: '500 g Pack — ₹225', price: '₹225', unitPrice: 225 },
      { label: '1 kg Pack — ₹445', price: '₹445', unitPrice: 445 }
    ],
    keywords: 'nariyal tel coconut oil parachute',
    description:
      '100% pure Parachute coconut oil available in 250 g, 500 g, and 1 kg jars and bottles.'
  },
  {
    id: 'california-almonds',
    name: 'Whole California Almonds (Badam)',
    category: 'Dry Fruits',
    price: '₹235 – ₹900',
    packs: '250 g · 500 g · 1 kg',
    supply: 'Retail & Bulk',
    variantLabel: 'Select Pack Size',
    variants: [
      { label: '250 g Pack — ₹235', price: '₹235', unitPrice: 235 },
      { label: '500 g Pack — ₹460', price: '₹460', unitPrice: 460 },
      { label: '1 kg Pack — ₹900', price: '₹900', unitPrice: 900 }
    ],
    keywords: 'badam almonds dry fruits',
    description:
      'Crunchy, uniform whole almonds sealed fresh for daily morning soaking, sweets, and gifting.'
  },
  {
    id: 'w240-cashews',
    name: 'Whole W240 Cashews (Kaju)',
    category: 'Dry Fruits',
    price: '₹255 – ₹970',
    packs: '250 g · 500 g · 1 kg',
    supply: 'Retail & Bulk',
    variantLabel: 'Select Pack Size',
    variants: [
      { label: '250 g Pack — ₹255', price: '₹255', unitPrice: 255 },
      { label: '500 g Pack — ₹495', price: '₹495', unitPrice: 495 },
      { label: '1 kg Pack — ₹970', price: '₹970', unitPrice: 970 }
    ],
    keywords: 'kaju cashews dry fruits',
    description:
      'Creamy W240 grade whole cashews cleanly sorted for kheer, sweets, snacks, and gifting.'
  },
  {
    id: 'golden-kishmish',
    name: 'Golden Raisins (Kishmish)',
    category: 'Dry Fruits',
    price: '₹105 – ₹390',
    packs: '250 g · 500 g · 1 kg',
    supply: 'Retail & Bulk',
    variantLabel: 'Select Pack Size',
    variants: [
      { label: '250 g Pack — ₹105', price: '₹105', unitPrice: 105 },
      { label: '500 g Pack — ₹200', price: '₹200', unitPrice: 200 },
      { label: '1 kg Pack — ₹390', price: '₹390', unitPrice: 390 }
    ],
    keywords: 'raisins kishmish dry fruits',
    description:
      'Plump, naturally sweet golden seedless raisins for daily snacking, halwa, and kheer.'
  },
  {
    id: 'vartaman-tea',
    name: 'Vartaman Tea (Small & Big Dana)',
    category: 'Daily Essentials',
    price: '₹150 – ₹300',
    packs: '250 g · 500 g',
    supply: 'Retail Pack',
    variantLabel: 'Select Dana & Pack',
    variants: [
      { label: 'Small Dana (250 g) — ₹150', price: '₹150', unitPrice: 150 },
      { label: 'Small Dana (500 g) — ₹290', price: '₹290', unitPrice: 290 },
      { label: 'Big Dana (250 g) — ₹155', price: '₹155', unitPrice: 155 },
      { label: 'Big Dana (500 g) — ₹300', price: '₹300', unitPrice: 300 }
    ],
    keywords: 'chai patti vartman tea',
    description:
      'Strong everyday Vartaman chai patti available in both Small Dana and Big Dana (250 g & 500 g).'
  },
  {
    id: 'wagh-bakri-tea',
    name: 'Wagh Bakri Premium Tea',
    category: 'Daily Essentials',
    price: '₹145 – ₹275',
    packs: '250 g · 500 g',
    supply: 'Branded Packs',
    variantLabel: 'Select Pack Size',
    variants: [
      { label: '250 g Pack — ₹145', price: '₹145', unitPrice: 145 },
      { label: '500 g Pack — ₹275', price: '₹275', unitPrice: 275 }
    ],
    keywords: 'wagh bakri chai patti tea',
    description:
      'Rich aroma and brisk kadak flavor from Wagh Bakri in sealed 250 g and 500 g household packs.'
  },
  {
    id: 'toothpaste-brands',
    name: 'Toothpaste & Oral Care',
    category: 'Daily Essentials',
    price: '₹55 – ₹165',
    packs: '80 g · 100 g',
    supply: 'Branded Packs',
    variantLabel: 'Select Paste Brand',
    variants: [
      { label: 'Colgate Strong Teeth (100 g) — ₹68', price: '₹68', unitPrice: 68 },
      { label: 'Pepsodent Germicheck (100 g) — ₹68', price: '₹68', unitPrice: 68 },
      { label: 'Dabur Red Paste (100 g) — ₹66', price: '₹66', unitPrice: 66 },
      { label: 'Patanjali Dant Kanti (100 g) — ₹55', price: '₹55', unitPrice: 55 },
      { label: 'Sensodyne Fresh (80 g) — ₹165', price: '₹165', unitPrice: 165 }
    ],
    keywords: 'paste toothpaste colgate pepsodent dabur red dant kanti sensodyne',
    description:
      'Everyday oral-care toothpaste brands including Colgate, Pepsodent, Dabur Red, Dant Kanti, and Sensodyne.'
  }
];

const CATEGORIES = [
  'All',
  'Grains & Pulses',
  'Spices & Masalas',
  'Oils & Ghee',
  'Dry Fruits',
  'Daily Essentials'
];

const SPOTLIGHTS = [
  { key: 'grains', label: 'Grains', productId: 'basmati-rice' },
  { key: 'spices', label: 'Spices', productId: 'local-mirchi' },
  { key: 'oils', label: 'Oils & Ghee', productId: 'desi-ghee' },
  { key: 'dry-fruits', label: 'Dry Fruits', productId: 'california-almonds' },
  { key: 'essentials', label: 'Tea & Daily', productId: 'washing-soap-brands' }
];

/* ==========================================================================
   2. APPLICATION STATE & DOM REFERENCES
========================================================================== */
const state = {
  selectedCategory: 'All',
  searchQuery: '',
  showAllProducts: false,
  activeSpotlightIndex: 0,
  inquiryItems: [],
  toastTimer: null
};

const dom = {
  header: document.getElementById('site-header'),
  menuToggle: document.getElementById('menu-toggle'),
  navMenu: document.getElementById('nav-menu'),
  navLinks: document.querySelectorAll('.nav-link'),
  navInquiryCount: document.getElementById('nav-inquiry-count'),
  heroSection: document.getElementById('home'),
  parallaxItems: document.querySelectorAll('[data-parallax-depth]'),
  basketSpotlightTag: document.getElementById('basket-spotlight-tag'),
  showcaseCategory: document.getElementById('showcase-category'),
  showcaseTitle: document.getElementById('showcase-title'),
  showcasePrice: document.getElementById('showcase-price'),
  showcaseAddBtn: document.getElementById('showcase-add-btn'),
  spotlightSwitcher: document.getElementById('spotlight-switcher'),
  quickDrawer: document.getElementById('quick-drawer'),
  quickDrawerTab: document.getElementById('quick-drawer-tab'),
  drawerCategoryList: document.getElementById('drawer-category-list'),
  drawerInquiryStatus: document.getElementById('drawer-inquiry-status'),
  drawerGoContact: document.getElementById('drawer-go-contact'),
  searchInput: document.getElementById('product-search'),
  categoryFilters: document.getElementById('category-filters'),
  resultsCount: document.getElementById('results-count'),
  productsGrid: document.getElementById('products-grid'),
  showMoreWrap: document.getElementById('show-more-wrap'),
  showMoreBtn: document.getElementById('show-more-btn'),
  productsEmpty: document.getElementById('products-empty'),
  resetFiltersBtn: document.getElementById('reset-filters-btn'),
  storeStatusBadge: document.getElementById('store-status-badge'),
  whatsappDirectBtn: document.getElementById('whatsapp-direct-btn'),
  cartSummaryBox: document.getElementById('cart-summary-box'),
  cartItemsList: document.getElementById('cart-items-list'),
  cartTotalAmount: document.getElementById('cart-total-amount'),
  clearInquiryBtn: document.getElementById('clear-inquiry-btn'),
  inquiryForm: document.getElementById('inquiry-form'),
  customerName: document.getElementById('customer-name'),
  customerPhone: document.getElementById('customer-phone'),
  customerEmail: document.getElementById('customer-email'),
  orderType: document.getElementById('order-type'),
  inquiryMessage: document.getElementById('inquiry-message'),
  notesRequiredStar: document.getElementById('notes-required-star'),
  nameError: document.getElementById('name-error'),
  phoneError: document.getElementById('phone-error'),
  emailError: document.getElementById('email-error'),
  messageError: document.getElementById('message-error'),
  formConfirmation: document.getElementById('form-confirmation'),
  mobileCartBar: document.getElementById('mobile-cart-bar'),
  mobileCartText: document.getElementById('mobile-cart-text'),
  mobileCartTotal: document.getElementById('mobile-cart-total'),
  toast: document.getElementById('toast'),
  toastMessage: document.getElementById('toast-message'),
  toastAction: document.getElementById('toast-action'),
  currentYear: document.getElementById('current-year')
};

function findProductById(productId) {
  for (let i = 0; i < PRODUCTS.length; i++) {
    if (PRODUCTS[i].id === productId) {
      return PRODUCTS[i];
    }
  }
  return PRODUCTS[0];
}

/* ==========================================================================
   3. LOCAL STORAGE HELPERS (Persist Cart Across Page Refresh)
========================================================================== */
function saveCartToStorage() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.inquiryItems));
  } catch (err) {
    // Ignore storage errors in restricted browsing modes
  }
}

function loadCartFromStorage() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      state.inquiryItems = parsed;
    }
  } catch (err) {
    state.inquiryItems = [];
  }
}

/* ==========================================================================
   4. LIVE STORE OPEN / CLOSED STATUS (Using JS Date Object)
========================================================================== */
function updateStoreStatus() {
  if (!dom.storeStatusBadge) return;

  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 1-6 = Mon-Sat
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  let openMinutes = 8 * 60;        // 8:00 AM
  let closeMinutes = 21 * 60 + 30; // 9:30 PM

  if (day === 0) {
    openMinutes = 9 * 60;          // Sunday: 9:00 AM
    closeMinutes = 20 * 60;        // Sunday: 8:00 PM
  }

  const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;

  dom.storeStatusBadge.classList.toggle('is-open', isOpen);
  dom.storeStatusBadge.classList.toggle('is-closed', !isOpen);
  dom.storeStatusBadge.textContent = isOpen ? 'Open Now' : 'Currently Closed';
}

/* ==========================================================================
   5. NAVBAR, MOBILE MENU & ACTIVE LINK HIGHLIGHT
========================================================================== */
function updateHeaderOnScroll() {
  if (!dom.header) return;
  dom.header.classList.toggle('scrolled', window.scrollY > 18);
}

function closeMobileMenu() {
  if (!dom.navMenu || !dom.menuToggle) return;
  dom.navMenu.classList.remove('is-open');
  dom.menuToggle.classList.remove('is-open');
  dom.menuToggle.setAttribute('aria-expanded', 'false');
}

function initNavigation() {
  window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
  updateHeaderOnScroll();

  if (dom.menuToggle && dom.navMenu) {
    dom.menuToggle.addEventListener('click', function () {
      const isOpen = dom.navMenu.classList.toggle('is-open');
      dom.menuToggle.classList.toggle('is-open', isOpen);
      dom.menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    const menuLinks = dom.navMenu.querySelectorAll('a');
    for (let i = 0; i < menuLinks.length; i++) {
      menuLinks[i].addEventListener('click', closeMobileMenu);
    }

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && dom.navMenu.classList.contains('is-open')) {
        closeMobileMenu();
        dom.menuToggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (
        dom.navMenu.classList.contains('is-open') &&
        !dom.navMenu.contains(event.target) &&
        !dom.menuToggle.contains(event.target)
      ) {
        closeMobileMenu();
      }
    });
  }

  const sections = document.querySelectorAll('main section[id]');
  if (sections.length > 0 && 'IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      function (entries) {
        for (let i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            const activeId = '#' + entries[i].target.getAttribute('id');
            for (let j = 0; j < dom.navLinks.length; j++) {
              const link = dom.navLinks[j];
              link.classList.toggle('active', link.getAttribute('href') === activeId);
            }
          }
        }
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    for (let i = 0; i < sections.length; i++) {
      navObserver.observe(sections[i]);
    }
  }
}

/* ==========================================================================
   6. HERO SPOTLIGHT & MOUSE PARALLAX
========================================================================== */
function setHeroSpotlight(index) {
  const spotlight = SPOTLIGHTS[index] || SPOTLIGHTS[0];
  const product = findProductById(spotlight.productId);
  state.activeSpotlightIndex = index;

  if (dom.heroSection) {
    dom.heroSection.setAttribute('data-spotlight', spotlight.key);
  }

  if (dom.showcaseCategory) dom.showcaseCategory.textContent = product.category;
  if (dom.showcaseTitle) dom.showcaseTitle.textContent = product.name;
  if (dom.showcasePrice) dom.showcasePrice.textContent = product.price + ' · ' + product.packs;

  if (dom.basketSpotlightTag) {
    dom.basketSpotlightTag.classList.remove('is-swapping');
    window.setTimeout(function () {
      dom.basketSpotlightTag.classList.add('is-swapping');
    }, 20);
  }

  if (dom.spotlightSwitcher) {
    const pills = dom.spotlightSwitcher.querySelectorAll('.spotlight-pill');
    for (let i = 0; i < pills.length; i++) {
      const isActive = i === index;
      pills[i].classList.toggle('is-active', isActive);
      pills[i].setAttribute('aria-pressed', String(isActive));
    }
  }
}

function initHeroSpotlight() {
  if (!dom.spotlightSwitcher) return;

  dom.spotlightSwitcher.innerHTML = '';
  for (let i = 0; i < SPOTLIGHTS.length; i++) {
    const pill = document.createElement('button');
    pill.type = 'button';
    pill.className = 'spotlight-pill';
    pill.textContent = SPOTLIGHTS[i].label;

    pill.addEventListener('click', function () {
      setHeroSpotlight(i);
    });

    dom.spotlightSwitcher.appendChild(pill);
  }

  if (dom.showcaseAddBtn) {
    dom.showcaseAddBtn.addEventListener('click', function () {
      const activeSpotlight = SPOTLIGHTS[state.activeSpotlightIndex] || SPOTLIGHTS[0];
      const product = findProductById(activeSpotlight.productId);
      const firstVariant = product.variants[0];
      addItemToCart(product, firstVariant, dom.showcaseAddBtn, 'Add Featured +');
    });
  }

  setHeroSpotlight(0);
}

function initHeroParallax() {
  if (!dom.heroSection || dom.parallaxItems.length === 0) return;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer =
    window.matchMedia && window.matchMedia('(pointer: fine)').matches;

  if (prefersReducedMotion || !hasFinePointer) return;

  dom.heroSection.addEventListener('mousemove', function (event) {
    if (window.innerWidth <= 1040) return;

    const rect = dom.heroSection.getBoundingClientRect();
    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;

    for (let i = 0; i < dom.parallaxItems.length; i++) {
      const item = dom.parallaxItems[i];
      const depth = Number(item.getAttribute('data-parallax-depth')) || 18;
      const moveX = (normX * depth).toFixed(1);
      const moveY = (normY * depth).toFixed(1);
      item.style.transform = 'translate(' + moveX + 'px, ' + moveY + 'px)';
    }
  });

  dom.heroSection.addEventListener('mouseleave', function () {
    for (let i = 0; i < dom.parallaxItems.length; i++) {
      dom.parallaxItems[i].style.transform = 'translate(0px, 0px)';
    }
  });
}

/* ==========================================================================
   7. PINNED RIGHT-EDGE CATEGORY DRAWER
========================================================================== */
function closeQuickDrawer() {
  if (!dom.quickDrawer || !dom.quickDrawerTab) return;
  dom.quickDrawer.classList.remove('is-open');
  dom.quickDrawerTab.setAttribute('aria-expanded', 'false');
}

function renderDrawerCategories() {
  if (!dom.drawerCategoryList) return;
  dom.drawerCategoryList.innerHTML = '';

  for (let i = 0; i < CATEGORIES.length; i++) {
    const category = CATEGORIES[i];
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'drawer-cat-btn';
    btn.textContent = category;

    if (state.selectedCategory === category) {
      btn.classList.add('is-active');
    }

    btn.addEventListener('click', function () {
      selectCategoryAndFilter(category);
      closeQuickDrawer();
      const productsSection = document.getElementById('products');
      if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
      }
    });

    li.appendChild(btn);
    dom.drawerCategoryList.appendChild(li);
  }
}

function initQuickDrawer() {
  if (!dom.quickDrawer || !dom.quickDrawerTab) return;

  renderDrawerCategories();

  dom.quickDrawerTab.addEventListener('click', function () {
    const isOpen = dom.quickDrawer.classList.toggle('is-open');
    dom.quickDrawerTab.setAttribute('aria-expanded', String(isOpen));
  });

  if (dom.drawerGoContact) {
    dom.drawerGoContact.addEventListener('click', closeQuickDrawer);
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && dom.quickDrawer.classList.contains('is-open')) {
      closeQuickDrawer();
    }
  });

  document.addEventListener('click', function (event) {
    if (dom.quickDrawer.classList.contains('is-open') && !dom.quickDrawer.contains(event.target)) {
      closeQuickDrawer();
    }
  });
}

/* ==========================================================================
   8. SCROLL-REVEAL ANIMATIONS
========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length === 0) return;

  if (!('IntersectionObserver' in window)) {
    for (let i = 0; i < revealElements.length; i++) {
      revealElements[i].classList.add('is-visible');
    }
    return;
  }

  const revealObserver = new IntersectionObserver(
    function (entries, observer) {
      for (let i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add('is-visible');
          observer.unobserve(entries[i].target);
        }
      }
    },
    { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
  );

  for (let i = 0; i < revealElements.length; i++) {
    revealObserver.observe(revealElements[i]);
  }
}

/* ==========================================================================
   9. PRODUCTS RENDERING, SEARCH, FILTERING & SHOW MORE
========================================================================== */
function selectCategoryAndFilter(category) {
  state.selectedCategory = category;
  renderCategoryButtons();
  renderDrawerCategories();
  renderProducts();
}

function renderCategoryButtons() {
  if (!dom.categoryFilters) return;
  dom.categoryFilters.innerHTML = '';

  for (let i = 0; i < CATEGORIES.length; i++) {
    const category = CATEGORIES[i];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter-btn';
    btn.textContent = category;

    const isActive = state.selectedCategory === category;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));

    btn.addEventListener('click', function () {
      selectCategoryAndFilter(category);
    });

    dom.categoryFilters.appendChild(btn);
  }
}

function getFilteredProducts() {
  const query = state.searchQuery.trim().toLowerCase();
  const matches = [];

  for (let i = 0; i < PRODUCTS.length; i++) {
    const product = PRODUCTS[i];
    const categoryMatches =
      state.selectedCategory === 'All' || product.category === state.selectedCategory;

    if (!categoryMatches) continue;

    if (query === '') {
      matches.push(product);
      continue;
    }

    let variantText = '';
    for (let j = 0; j < product.variants.length; j++) {
      variantText += ' ' + product.variants[j].label;
    }

    const combinedText = (
      product.name +
      ' ' +
      product.category +
      ' ' +
      product.description +
      ' ' +
      product.packs +
      ' ' +
      product.supply +
      ' ' +
      (product.keywords || '') +
      variantText
    ).toLowerCase();

    if (combinedText.indexOf(query) !== -1) {
      matches.push(product);
    }
  }

  return matches;
}

function createProductCard(product, index) {
  const card = document.createElement('article');
  card.className = 'product-card';

  let delayMs = index * 35;
  if (delayMs > 240) delayMs = 240;
  card.style.animationDelay = delayMs + 'ms';

  const top = document.createElement('div');
  top.className = 'product-top';

  const categoryBadge = document.createElement('span');
  categoryBadge.className = 'product-category';
  categoryBadge.textContent = product.category;

  const supplyTag = document.createElement('span');
  supplyTag.className = 'product-supply';
  supplyTag.textContent = product.supply;

  top.appendChild(categoryBadge);
  top.appendChild(supplyTag);

  const body = document.createElement('div');

  const title = document.createElement('h3');
  title.className = 'product-title';
  title.textContent = product.name;

  const desc = document.createElement('p');
  desc.className = 'product-desc';
  desc.textContent = product.description;

  body.appendChild(title);
  body.appendChild(desc);

  const footer = document.createElement('div');

  const meta = document.createElement('div');
  meta.className = 'product-meta';

  const price = document.createElement('span');
  price.className = 'product-price';
  price.textContent = product.variants[0].price;

  const packs = document.createElement('span');
  packs.className = 'product-packs';
  packs.textContent = product.packs;

  meta.appendChild(price);
  meta.appendChild(packs);
  footer.appendChild(meta);

  const variantGroup = document.createElement('div');
  variantGroup.className = 'variant-group';

  const selectId = 'variant-' + product.id;
  const variantLabel = document.createElement('label');
  variantLabel.className = 'variant-label';
  variantLabel.setAttribute('for', selectId);
  variantLabel.textContent = product.variantLabel || 'Select Option';

  const variantSelect = document.createElement('select');
  variantSelect.className = 'variant-select';
  variantSelect.id = selectId;

  for (let i = 0; i < product.variants.length; i++) {
    const optionEl = document.createElement('option');
    optionEl.value = String(i);
    optionEl.textContent = product.variants[i].label;
    variantSelect.appendChild(optionEl);
  }

  variantSelect.addEventListener('change', function () {
    const chosenVariant = product.variants[Number(variantSelect.value)];
    if (chosenVariant) {
      price.textContent = chosenVariant.price;
      price.classList.remove('is-updated');
      window.setTimeout(function () {
        price.classList.add('is-updated');
      }, 15);
    }
  });

  variantGroup.appendChild(variantLabel);
  variantGroup.appendChild(variantSelect);
  footer.appendChild(variantGroup);

  const addButton = document.createElement('button');
  addButton.type = 'button';
  addButton.className = 'add-inquiry-btn';
  addButton.textContent = 'Add to Inquiry';

  addButton.addEventListener('click', function () {
    const chosenVariant = product.variants[Number(variantSelect.value)] || product.variants[0];
    addItemToCart(product, chosenVariant, addButton, 'Add to Inquiry');
  });

  footer.appendChild(addButton);

  card.appendChild(top);
  card.appendChild(body);
  card.appendChild(footer);

  return card;
}

function renderProducts() {
  if (!dom.productsGrid) return;

  const filtered = getFilteredProducts();
  dom.productsGrid.innerHTML = '';

  if (filtered.length === 0) {
    dom.productsGrid.hidden = true;
    if (dom.showMoreWrap) dom.showMoreWrap.hidden = true;
    if (dom.productsEmpty) dom.productsEmpty.hidden = false;
    if (dom.resultsCount) {
      dom.resultsCount.textContent = 'Showing 0 of ' + PRODUCTS.length + ' store items';
    }
    return;
  }

  dom.productsGrid.hidden = false;
  if (dom.productsEmpty) dom.productsEmpty.hidden = true;

  const shouldLimit =
    state.selectedCategory === 'All' &&
    state.searchQuery.trim() === '' &&
    !state.showAllProducts &&
    filtered.length > INITIAL_VISIBLE_COUNT;

  const displayCount = shouldLimit ? INITIAL_VISIBLE_COUNT : filtered.length;

  for (let i = 0; i < displayCount; i++) {
    dom.productsGrid.appendChild(createProductCard(filtered[i], i));
  }

  if (dom.resultsCount) {
    const word = filtered.length === 1 ? 'item' : 'items';
    if (shouldLimit) {
      dom.resultsCount.textContent =
        'Showing ' + displayCount + ' featured essentials (' + filtered.length + ' total in store)';
    } else {
      dom.resultsCount.textContent =
        'Showing ' + filtered.length + ' of ' + PRODUCTS.length + ' store ' + word;
    }
  }

  if (dom.showMoreWrap && dom.showMoreBtn) {
    const showToggle = state.selectedCategory === 'All' && state.searchQuery.trim() === '';
    dom.showMoreWrap.hidden = !showToggle;
    dom.showMoreBtn.textContent = state.showAllProducts
      ? 'Show Fewer Essentials'
      : 'Show All ' + PRODUCTS.length + ' Essentials';
  }
}

function initProductControls() {
  renderCategoryButtons();
  renderProducts();

  if (dom.searchInput) {
    dom.searchInput.addEventListener('input', function (event) {
      state.searchQuery = event.target.value;
      renderProducts();
    });
  }

  if (dom.showMoreBtn) {
    dom.showMoreBtn.addEventListener('click', function () {
      state.showAllProducts = !state.showAllProducts;
      renderProducts();
    });
  }

  if (dom.resetFiltersBtn) {
    dom.resetFiltersBtn.addEventListener('click', function () {
      state.searchQuery = '';
      if (dom.searchInput) dom.searchInput.value = '';
      selectCategoryAndFilter('All');
    });
  }
}

/* ==========================================================================
   10. STRUCTURED INQUIRY CART, LIVE SUBTOTAL & WHATSAPP SYNC
========================================================================== */
function getCartTotals() {
  let totalQty = 0;
  let totalAmount = 0;

  for (let i = 0; i < state.inquiryItems.length; i++) {
    totalQty += state.inquiryItems[i].qty;
    totalAmount += state.inquiryItems[i].unitPrice * state.inquiryItems[i].qty;
  }

  return { totalQty: totalQty, totalAmount: totalAmount };
}

function buildCartTextLines() {
  const lines = [];
  for (let i = 0; i < state.inquiryItems.length; i++) {
    const item = state.inquiryItems[i];
    const subtotal = item.unitPrice * item.qty;
    lines.push(
      '- ' + item.productName + ' (' + item.variantLabel + ') x ' + item.qty + ' = ₹' + subtotal
    );
  }
  return lines;
}

function buildWhatsAppOrderUrl(customerDetails) {
  const totals = getCartTotals();
  const lines = [];

  lines.push('Namaste Rameshwaram General Store,');

  if (customerDetails) {
    lines.push('Name: ' + customerDetails.name);
    lines.push('Phone: ' + customerDetails.phone);
    lines.push('Order Type: ' + customerDetails.orderType);
  }

  if (state.inquiryItems.length > 0) {
    lines.push('');
    lines.push('Selected Items:');
    const itemLines = buildCartTextLines();
    for (let i = 0; i < itemLines.length; i++) {
      lines.push(itemLines[i]);
    }
    lines.push('Estimated Total: ₹' + totals.totalAmount);
  }

  const notes = dom.inquiryMessage ? dom.inquiryMessage.value.trim() : '';
  if (notes !== '') {
    lines.push('');
    lines.push('Additional Notes: ' + notes);
  } else if (state.inquiryItems.length === 0) {
    lines.push('I would like to inquire about daily groceries.');
  }

  return 'https://wa.me/' + STORE_WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
}

function updateItemQty(itemKey, change) {
  for (let i = 0; i < state.inquiryItems.length; i++) {
    if (state.inquiryItems[i].key === itemKey) {
      state.inquiryItems[i].qty += change;
      if (state.inquiryItems[i].qty <= 0) {
        state.inquiryItems.splice(i, 1);
      }
      break;
    }
  }
  saveCartToStorage();
  renderCartUI();
}

function removeCartItem(itemKey) {
  for (let i = 0; i < state.inquiryItems.length; i++) {
    if (state.inquiryItems[i].key === itemKey) {
      state.inquiryItems.splice(i, 1);
      break;
    }
  }
  saveCartToStorage();
  renderCartUI();
}

function renderCartUI() {
  const totals = getCartTotals();
  const itemWord = totals.totalQty === 1 ? 'item' : 'items';

  if (dom.navInquiryCount) {
    dom.navInquiryCount.hidden = totals.totalQty === 0;
    dom.navInquiryCount.textContent = String(totals.totalQty);
  }

  if (dom.drawerInquiryStatus) {
    if (totals.totalQty > 0) {
      dom.drawerInquiryStatus.innerHTML =
        'Inquiry List: <strong>' + totals.totalQty + ' ' + itemWord + ' (₹' + totals.totalAmount + ')</strong>';
    } else {
      dom.drawerInquiryStatus.innerHTML = 'Inquiry List: <strong>0 items</strong>';
    }
  }

  if (dom.mobileCartBar) {
    const hasItems = totals.totalQty > 0;
    dom.mobileCartBar.classList.toggle('is-active', hasItems);
    document.body.classList.toggle('has-mobile-cart', hasItems);
    if (dom.mobileCartText) {
      dom.mobileCartText.textContent = totals.totalQty + ' ' + itemWord + ' selected';
    }
    if (dom.mobileCartTotal) {
      dom.mobileCartTotal.textContent = 'Est. ₹' + totals.totalAmount;
    }
  }

  if (dom.notesRequiredStar) {
    dom.notesRequiredStar.hidden = totals.totalQty > 0;
  }

  if (dom.cartSummaryBox && dom.cartItemsList && dom.cartTotalAmount) {
    dom.cartSummaryBox.hidden = state.inquiryItems.length === 0;
    dom.cartItemsList.innerHTML = '';

    for (let i = 0; i < state.inquiryItems.length; i++) {
      const item = state.inquiryItems[i];
      const li = document.createElement('li');
      li.className = 'cart-item-row';

      const info = document.createElement('div');
      info.className = 'cart-item-info';

      const nameEl = document.createElement('span');
      nameEl.className = 'cart-item-name';
      nameEl.textContent = item.productName;

      const metaEl = document.createElement('span');
      metaEl.className = 'cart-item-meta';
      metaEl.textContent = item.variantLabel + ' · Subtotal: ₹' + item.unitPrice * item.qty;

      info.appendChild(nameEl);
      info.appendChild(metaEl);

      const controls = document.createElement('div');
      controls.className = 'cart-item-controls';

      const minusBtn = document.createElement('button');
      minusBtn.type = 'button';
      minusBtn.className = 'qty-btn';
      minusBtn.setAttribute('aria-label', 'Decrease quantity of ' + item.productName);
      minusBtn.textContent = '−';
      minusBtn.addEventListener('click', function () {
        updateItemQty(item.key, -1);
      });

      const qtySpan = document.createElement('span');
      qtySpan.className = 'qty-value';
      qtySpan.textContent = String(item.qty);

      const plusBtn = document.createElement('button');
      plusBtn.type = 'button';
      plusBtn.className = 'qty-btn';
      plusBtn.setAttribute('aria-label', 'Increase quantity of ' + item.productName);
      plusBtn.textContent = '+';
      plusBtn.addEventListener('click', function () {
        updateItemQty(item.key, 1);
      });

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'remove-item-btn';
      removeBtn.setAttribute('aria-label', 'Remove ' + item.productName);
      removeBtn.textContent = '×';
      removeBtn.addEventListener('click', function () {
        removeCartItem(item.key);
      });

      controls.appendChild(minusBtn);
      controls.appendChild(qtySpan);
      controls.appendChild(plusBtn);
      controls.appendChild(removeBtn);

      li.appendChild(info);
      li.appendChild(controls);
      dom.cartItemsList.appendChild(li);
    }

    dom.cartTotalAmount.textContent = '₹' + totals.totalAmount;
  }

  if (dom.whatsappDirectBtn) {
    dom.whatsappDirectBtn.href = buildWhatsAppOrderUrl(null);
  }
}

function addItemToCart(product, variant, triggerButton, defaultLabel) {
  const itemKey = product.id + '::' + variant.label;
  let found = false;

  for (let i = 0; i < state.inquiryItems.length; i++) {
    if (state.inquiryItems[i].key === itemKey) {
      state.inquiryItems[i].qty += 1;
      found = true;
      break;
    }
  }

  if (!found) {
    state.inquiryItems.push({
      key: itemKey,
      productName: product.name,
      variantLabel: variant.label,
      unitPrice: variant.unitPrice,
      qty: 1
    });
  }

  saveCartToStorage();
  renderCartUI();
  clearFieldError(dom.inquiryMessage, dom.messageError);

  if (triggerButton) {
    triggerButton.textContent = 'Added ✓';
    triggerButton.classList.add('is-added');
    window.setTimeout(function () {
      triggerButton.textContent = defaultLabel || 'Add to Inquiry';
      triggerButton.classList.remove('is-added');
    }, 1100);
  }

  showToast('Added "' + product.name + ' (' + variant.label + ')" to your inquiry.');
}

function showToast(message) {
  if (!dom.toast || !dom.toastMessage) return;

  dom.toastMessage.textContent = message;
  dom.toast.classList.add('is-visible');

  if (state.toastTimer) {
    window.clearTimeout(state.toastTimer);
  }

  state.toastTimer = window.setTimeout(function () {
    dom.toast.classList.remove('is-visible');
  }, 3500);
}

function initToast() {
  if (!dom.toast || !dom.toastAction) return;
  dom.toastAction.addEventListener('click', function () {
    dom.toast.classList.remove('is-visible');
    if (state.toastTimer) {
      window.clearTimeout(state.toastTimer);
    }
  });
}

/* ==========================================================================
   11. INQUIRY FORM VALIDATION & WHATSAPP ORDER HANDOFF
========================================================================== */
function setFieldError(inputEl, errorEl, message) {
  if (inputEl) inputEl.setAttribute('aria-invalid', 'true');
  if (errorEl) errorEl.textContent = message;
}

function clearFieldError(inputEl, errorEl) {
  if (inputEl) inputEl.removeAttribute('aria-invalid');
  if (errorEl) errorEl.textContent = '';
}

function extractDigits(rawValue) {
  let digits = '';
  for (let i = 0; i < rawValue.length; i++) {
    const ch = rawValue.charAt(i);
    if (ch >= '0' && ch <= '9') {
      digits += ch;
    }
  }
  return digits;
}

function validatePhone(rawValue) {
  const digitsOnly = extractDigits(rawValue);
  if (digitsOnly.length === 10) return true;
  if (digitsOnly.length === 12 && digitsOnly.indexOf('91') === 0) return true;
  if (digitsOnly.length === 11 && digitsOnly.indexOf('0') === 0) return true;
  return false;
}

function isValidEmail(emailValue) {
  if (emailValue.indexOf(' ') !== -1) return false;
  const atIndex = emailValue.indexOf('@');
  const dotIndex = emailValue.lastIndexOf('.');
  return atIndex > 0 && dotIndex > atIndex + 1 && dotIndex < emailValue.length - 1;
}

function initInquiryForm() {
  if (!dom.inquiryForm) return;

  if (dom.customerName) {
    dom.customerName.addEventListener('input', function () {
      clearFieldError(dom.customerName, dom.nameError);
    });
  }

  if (dom.customerPhone) {
    dom.customerPhone.addEventListener('input', function () {
      clearFieldError(dom.customerPhone, dom.phoneError);
    });
  }

  if (dom.customerEmail) {
    dom.customerEmail.addEventListener('input', function () {
      clearFieldError(dom.customerEmail, dom.emailError);
    });
  }

  if (dom.inquiryMessage) {
    dom.inquiryMessage.addEventListener('input', function () {
      clearFieldError(dom.inquiryMessage, dom.messageError);
      if (dom.whatsappDirectBtn) {
        dom.whatsappDirectBtn.href = buildWhatsAppOrderUrl(null);
      }
    });
  }

  if (dom.clearInquiryBtn) {
    dom.clearInquiryBtn.addEventListener('click', function () {
      state.inquiryItems = [];
      saveCartToStorage();
      renderCartUI();
      showToast('Cleared all selected items.');
    });
  }

  dom.inquiryForm.addEventListener('submit', function (event) {
    event.preventDefault();
    if (dom.formConfirmation) dom.formConfirmation.hidden = true;

    const nameVal = dom.customerName ? dom.customerName.value.trim() : '';
    const phoneVal = dom.customerPhone ? dom.customerPhone.value.trim() : '';
    const emailVal = dom.customerEmail ? dom.customerEmail.value.trim() : '';
    const messageVal = dom.inquiryMessage ? dom.inquiryMessage.value.trim() : '';
    const orderTypeVal = dom.orderType ? dom.orderType.value : 'Retail Pickup';

    let isValid = true;

    if (nameVal.length < 2) {
      setFieldError(dom.customerName, dom.nameError, 'Please enter your full name.');
      isValid = false;
    } else {
      clearFieldError(dom.customerName, dom.nameError);
    }

    if (!validatePhone(phoneVal)) {
      setFieldError(
        dom.customerPhone,
        dom.phoneError,
        'Please enter a valid 10-digit mobile or WhatsApp number.'
      );
      isValid = false;
    } else {
      clearFieldError(dom.customerPhone, dom.phoneError);
    }

    if (emailVal.length > 0 && !isValidEmail(emailVal)) {
      setFieldError(dom.customerEmail, dom.emailError, 'Please enter a valid email address.');
      isValid = false;
    } else {
      clearFieldError(dom.customerEmail, dom.emailError);
    }

    if (state.inquiryItems.length === 0 && messageVal.length < 5) {
      setFieldError(
        dom.inquiryMessage,
        dom.messageError,
        'Please select at least one product above or write your grocery list here.'
      );
      isValid = false;
    } else {
      clearFieldError(dom.inquiryMessage, dom.messageError);
    }

    if (!isValid) {
      const firstInvalid = dom.inquiryForm.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const totals = getCartTotals();
    const whatsappHref = buildWhatsAppOrderUrl({
      name: nameVal,
      phone: phoneVal,
      orderType: orderTypeVal
    });

    if (dom.formConfirmation) {
      dom.formConfirmation.innerHTML = '';

      const title = document.createElement('strong');
      title.textContent =
        'Thank you, ' + nameVal + '! Your ' + orderTypeVal.toLowerCase() + ' inquiry is ready.';

      const details = document.createElement('p');
      if (totals.totalQty > 0) {
        details.textContent =
          'Prepared ' +
          totals.totalQty +
          ' selected item(s) (Est. ₹' +
          totals.totalAmount +
          ') for ' +
          phoneVal +
          '. Tap below to send this formatted list straight to our WhatsApp counter.';
      } else {
        details.textContent =
          'Your inquiry message for ' +
          phoneVal +
          ' is ready. Tap below to send it directly to our WhatsApp counter for quick confirmation.';
      }

      const actions = document.createElement('div');
      actions.className = 'confirmation-actions';

      const waLink = document.createElement('a');
      waLink.href = whatsappHref;
      waLink.target = '_blank';
      waLink.rel = 'noopener noreferrer';
      waLink.className = 'btn btn-primary';
      waLink.textContent = 'Send Order on WhatsApp →';

      actions.appendChild(waLink);
      dom.formConfirmation.appendChild(title);
      dom.formConfirmation.appendChild(details);
      dom.formConfirmation.appendChild(actions);
      dom.formConfirmation.hidden = false;
    }

    showToast('Order summary ready! Tap WhatsApp to send to the store.');
  });
}

/* ==========================================================================
   12. INITIALIZE STOREFRONT
========================================================================== */
document.addEventListener('DOMContentLoaded', function () {
  if (dom.currentYear) {
    dom.currentYear.textContent = String(new Date().getFullYear());
  }

  loadCartFromStorage();
  updateStoreStatus();
  initNavigation();
  initHeroSpotlight();
  initHeroParallax();
  initQuickDrawer();
  initScrollReveal();
  initProductControls();
  initInquiryForm();
  initToast();
  renderCartUI();
});