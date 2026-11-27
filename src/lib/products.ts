export type ProductSize = { id: string; label: string; price: number; mrp: number };
export type ProductSpec = { value: string; label: string; color: string };
export type ProductUsage = { title: string; text: string };
export type ProductCategoryContent = {
  description: string;
  tags: string[];
  specs: ProductSpec[];
};

export type ShopProduct = {
  id: string;
  slug: string;
  name: string;
  tag: string;
  meta: string;
  price: number;
  mrp: number;
  rating: string;
  img: string;
  images?: string[];
  categoryId?: string;
  description?: string;
  highlights?: string[];
  specs?: ProductSpec[];
  usage?: ProductUsage[];
  flavors?: string[];
  sizes?: ProductSize[];
};

export type CartLine = ShopProduct & { qty: number };

export const PRODUCT_IMAGES: Record<string, string> = {
  whey: "https://lh3.googleusercontent.com/aida-public/AB6AXuDSoNiZ7UItSyZXAbFFVA7wttFAWvUbk3U2f9bE1w2wZpbk4W7EJX6R6HqjaBax6IP6zkqcmzQRUosoa9aUDLiFZtuPE0rsyVGu7Rxl155HujsUfvnw3wqwNz5l6NMmrl6T9qp8yiQlVmw8Q_TWDj0E6LD924K88J73lG9vvIJXFcS8YSox2u6-ihcpKnJZPG0R-SWFsThu4VDnEo32v6jkLRjFAizEcZig70Fxn5I",
  label: "https://lh3.googleusercontent.com/aida-public/AB6AXuAFdWr_3nUNFgU2ndz2mNL9NlQyYn5BQCQZIHWIfUJ--BPLaXETKlN6AlJnqpbWzynVXUGaBw9Nz6Wi1qsGmcUnjOLCQ-tuIpegfILRzYFCGfs3jIgNcmROboP8CrOPkqBewQLL0x2e-hNuy_gN4bo6q-aVhBQPYuI9k-_dP6xQHCknpmpYsBX1qEiyrBiUYR04wJFSd0l31N5zkLTrADWak1FKl2bWmXU_QfUcn38",
  shaker: "https://lh3.googleusercontent.com/aida-public/AB6AXuCJLPSSisGg0n93XqlySHoa010HzU-96W2jJdefEvryF4fCJxNf3tcB7PVUg8MXDl4IlBLXRAutTFMCsEFPyRAvaMIs10s9MyaR1Xubov_VB38WF4A97BHhobA6k-wXUVCRmoBdiLH3o7HI-bRZneRlaP7brfMAA2VmbgHdXWCzh95wqzVNuM8iCrcZ9u5obi7R_twfq7LU3o-IWFq8HFnOl2AMkU8yf5LgWMkjVBM",
  oats: "https://lh3.googleusercontent.com/aida-public/AB6AXuDGwhsWA3_mHttjMr1a6QQh8hI29TpnPFn-4VavybrIA8P1Slt7P1E4GoBo0puYERNCjbW4OZVAWd9lsutWfvxhGNn2HtuNu1HCQ9yX8DrHbSfBkytYQQF2IyEbR93vxG1q0vdv9D3cdesIVbdz9AJ3ic8vzfPz3gxwxvxgbhacHWAnm8yD7lxq--FtvxG6G93WgYsEjMYBEguvZFCJoVU2oqNjklXc5uJ2QJomoog",
  multi: "https://lh3.googleusercontent.com/aida-public/AB6AXuC7TQzKVZKiOIMi9RYqNFNn8g5Jt0vrcHLcFj-xvh5DxmJABE1TTi01XkiClh88PoRvA3TbY9XsIYsNV5dglG6RjS5qS7M8EC1ZhXLBGQqV7HCoYyz--I5NEjhWgtLXDVfYWthZqrMJYVQaNLor5GS5OPfnTj8-0Ry0veCVz0O5PGMl2EbcuJw015tkyZRbOA8Ve0qtAif_YM9skqWiCAiGTwY4OG1ROJl6Rh7k_Lk",
  omega: "https://lh3.googleusercontent.com/aida-public/AB6AXuBU5N4olbxYYIin8Z93wKwE7uXba0tkBbjTXH429_xj70vWArLK7vfh2ikK_1WHzOd6ip12BadGMxpaXx39oCszURjfcWzqgU2TBvakutY4zslyDoZ_-QWqFE8QPfs9wuN7HtW-zoi1SPu7brPZE3IKCMaul0rNxKUQZNs5i3JcuZzCJHgbhxPNHV44qz1zvXyAW4_cuk4iWLsRa-9TA9nHy0K5IXpiTEZfiiqOq7c",
  rtd: "https://lh3.googleusercontent.com/aida-public/AB6AXuAjln6_um2fL00YWQlSdKTwpH3JVdCMcyThy8zCH5APdeeRKodcHXOZ4JNIi4aOX2rPugAxcVGgN8igHpgCjCDcDSSHqDItT7zPh_HHrqXQtxIuGBtknGYo3vsFkddffqfh34tSvirc5jdnAnm93wx24shEZ4DVUrLtne5zEdXPTxvU86UXoAegBdmDBOKpLSTlMmZKKYrgi1H73yr26DXZWrBmK0FTOE1Eftk-N5M",
  fiber: "https://lh3.googleusercontent.com/aida-public/AB6AXuC8Hz64FsFvYfr4iKykyk-igaMzzrtkDpu0WPh5uVU1SVCRyKHiW8frd9hE-uJxLWWSK3wqeKK_iCFM8h3FTYcn0C9nbJgcfr-vpR03kPItdFbyUcdwsWPape_8lmUUyGTwVPnnU3sC3NsPP5vk_9vSvDf0NCzZ4imR8O-0U3pAdFHjLx3sdVCCB6UdjN_khyqBQSfYDntAjvqDS3qVPO4uDLQIWjM_KN7WYry8AT4",
};

export const CATEGORY_CONTENT: Record<string, ProductCategoryContent> = {
  protein: {
    description:
      "Ultra-cold cross-flow microfiltration isolates the purest protein fractions, optimizing rapid muscular protein synthesis and zero digestive friction.",
    tags: ["Hydrolyzed Isolate", "Cold Whey Blend", "Fermented Pea & Brown Rice", "Clean Mass Anabolic"],
    specs: [
      { value: "5.8G", label: "BCAAs", color: "text-on-surface" },
      { value: "0.2G", label: "Lactose", color: "text-primary-fixed" },
      { value: "118", label: "Cals/Scoop", color: "text-secondary-fixed" },
    ],
  },
  oats: {
    description:
      "High-altitude whole oat groats fortified with raw organic chia, micronized dark cacao, and cold-pressed peanut meal for slow-release athletic endurance.",
    tags: ["Rolled Steel Cut Oats", "Instant Chia Blend", "Cacao Peanut Fuel Pouch"],
    specs: [
      { value: "12G", label: "Dietary Fiber", color: "text-on-surface" },
      { value: "LOW GI", label: "Insulin Load", color: "text-secondary-fixed" },
      { value: "20G", label: "Net Protein", color: "text-primary-fixed" },
    ],
  },
  rtd: {
    description:
      "Hydro-chilled ready-to-consume milk isolate shakes and triple-layered crisp wafer bars for immediate post-training catabolic interruption.",
    tags: ["RTD 30g Shake", "Salted Caramel Crisp Bar", "Electrolyte Gel Sachet"],
    specs: [
      { value: "0G", label: "Added Sugars", color: "text-on-surface" },
      { value: "550MG", label: "Electrolytes", color: "text-primary-fixed" },
      { value: "12-PK", label: "Crate Size", color: "text-on-surface" },
    ],
  },
  vitamins: {
    description:
      "Pharmaceutical-grade micronutrient complexes tailored for heightened metabolic throughput, cardiovascular elasticity, and endocrine support.",
    tags: ["Elite Multi-Vitamin", "Triple-Strength Omega-3", "D3+K2 5000IU", "Zinc Magnesium Bisglycinate"],
    specs: [
      { value: "32", label: "Active Bioactives", color: "text-on-surface" },
      { value: "1200MG", label: "EPA / DHA", color: "text-secondary-fixed" },
      { value: "99.8%", label: "Bioavailability", color: "text-primary-fixed" },
    ],
  },
  digestive: {
    description:
      "Prebiotic botanical matrix combined with broad-spectrum digestive enzymes to ensure total nutrient assimilation and unyielding gut integrity during intense caloric loads.",
    tags: ["Prebiotic Dietary Fiber", "Gut Shield Daily Powder", "Full-Spectrum Enzyme Matrix"],
    specs: [
      { value: "14", label: "Strains", color: "text-on-surface" },
      { value: "ZERO", label: "Bloat Factor", color: "text-primary-fixed" },
      { value: "9G", label: "Soluble Fiber", color: "text-secondary-fixed" },
    ],
  },
};

export const PRODUCTS: ShopProduct[] = [
  {
    id: "whey",
    slug: "iso-burst-100-whey-isolate",
    categoryId: "protein",
    name: "ISO-BURST 100% Whey Isolate",
    tag: "PROTEIN",
    meta: "Double Dutch Chocolate • 2.2 kg",
    price: 4899,
    mrp: 5999,
    rating: "4.9",
    img: PRODUCT_IMAGES.whey,
    images: [PRODUCT_IMAGES.whey, PRODUCT_IMAGES.label, PRODUCT_IMAGES.shaker],
    description: CATEGORY_CONTENT.protein.description,
    highlights: CATEGORY_CONTENT.protein.tags,
    specs: CATEGORY_CONTENT.protein.specs,
    usage: [
      {
        title: "POST-WORKOUT",
        text: "Consume 1 scoop with 250ml ice-cold water within 30 minutes post-session to initiate instantaneous mTOR muscle synthesis.",
      },
      {
        title: "MORNING / FASTED",
        text: "1 scoop immediately upon waking to cease nocturnal muscle catabolism and spike bloodstream amino pools.",
      },
    ],
    flavors: ["Double Dutch Chocolate", "Vanilla Blast", "Café Mocha", "Peanut Butter Crunch"],
    sizes: [
      { id: "2.2kg", label: "2.2 kg (4.85 lbs)", price: 4899, mrp: 5999 },
      { id: "1kg", label: "1 kg (2.2 lbs)", price: 2499, mrp: 2999 },
      { id: "4kg", label: "4 kg Giant Athlete Tub", price: 8499, mrp: 10499 },
    ],
  },
  {
    id: "oats",
    slug: "apex-organic-fuel-oats",
    categoryId: "oats",
    name: "Apex Organic Fuel Oats",
    tag: "SUPERFOODS",
    meta: "Cacao Peanut • 1 kg",
    price: 849,
    mrp: 1099,
    rating: "4.8",
    img: PRODUCT_IMAGES.oats,
    description: CATEGORY_CONTENT.oats.description,
    highlights: CATEGORY_CONTENT.oats.tags,
    specs: CATEGORY_CONTENT.oats.specs,
  },
  {
    id: "multi",
    slug: "ultra-multivitamin-omega-3",
    categoryId: "vitamins",
    name: "Ultra Multivitamin & Omega-3",
    tag: "MICRONUTRITION",
    meta: "180 Softgels • Daily Stack",
    price: 1699,
    mrp: 2199,
    rating: "4.8",
    img: PRODUCT_IMAGES.multi,
    description: CATEGORY_CONTENT.vitamins.description,
    highlights: CATEGORY_CONTENT.vitamins.tags,
    specs: CATEGORY_CONTENT.vitamins.specs,
  },
  {
    id: "omega",
    slug: "omega-elite-fish-oil",
    categoryId: "vitamins",
    name: "Omega Elite Fish Oil",
    tag: "LAB VERIFIED",
    meta: "90 Softgels • Triple Strength",
    price: 1699,
    mrp: 2199,
    rating: "4.8",
    img: PRODUCT_IMAGES.omega,
    description: CATEGORY_CONTENT.vitamins.description,
    highlights: CATEGORY_CONTENT.vitamins.tags,
    specs: CATEGORY_CONTENT.vitamins.specs,
  },
  {
    id: "rtd",
    slug: "ready-to-drink-isolate-12x-pack",
    categoryId: "rtd",
    name: "Ready-To-Drink Isolate 12x Pack",
    tag: "RTD & BARS",
    meta: "330 ml • 12 pack",
    price: 1999,
    mrp: 2499,
    rating: "4.7",
    img: PRODUCT_IMAGES.rtd,
    description: CATEGORY_CONTENT.rtd.description,
    highlights: CATEGORY_CONTENT.rtd.tags,
    specs: CATEGORY_CONTENT.rtd.specs,
  },
  {
    id: "fiber",
    slug: "prebiotic-gut-matrix",
    categoryId: "digestive",
    name: "Prebiotic Gut Matrix",
    tag: "FIBER",
    meta: "50B CFU • Daily Formula",
    price: 1299,
    mrp: 1699,
    rating: "4.6",
    img: PRODUCT_IMAGES.fiber,
    description: CATEGORY_CONTENT.digestive.description,
    highlights: CATEGORY_CONTENT.digestive.tags,
    specs: CATEGORY_CONTENT.digestive.specs,
  },
];

export const productHref = (product: ShopProduct) => `/products/${product.slug}`;

export const findProductBySlug = (slug: string) => PRODUCTS.find((product) => product.slug === slug);

export const relatedProducts = (product: ShopProduct) => {
  const sameCategory = PRODUCTS.filter((item) => item.id !== product.id && item.categoryId === product.categoryId);
  const otherCategories = PRODUCTS.filter((item) => item.id !== product.id && item.categoryId !== product.categoryId);
  return [...sameCategory, ...otherCategories].slice(0, 4);
};
