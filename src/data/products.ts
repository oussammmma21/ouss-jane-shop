export type Category = "Beauty Tools" | "Supplements" | "Pets" | "Gulf";

export interface Product {
  id: string;
  brand: string;
  title: string;
  /** Plain product type only. No claims, ratings, prices or reviews. */
  description: string;
  category: Category;
  /** Set to the real affiliate URL when available. Empty means "coming soon". */
  affiliateLink: string;
  editorsPick?: boolean;
  /** Optional group, e.g. "AliExpress picks". */
  group?: string;
  /** Optional product photo path under /public. */
  image?: string;
  /** Extra gallery photos shown on the product page. */
  images?: string[];
  /** Optional plain price text, only when provided by the owner. */
  price?: string;
  /** Optional plain shipping note. */
  shipping?: string;
  /** Coupon offer line, e.g. "5% cashback with code NMS63". Tracking is by code, not a link. */
  offer?: string;
  /** Coupon code the visitor types at the seller's own checkout. */
  code?: string;
  /** Countries where the coupon works. */
  countries?: string[];
  /** Shown in the homepage feature section. */
  featured?: boolean;
}

export const ALIEXPRESS_GROUP = 'AliExpress picks';

export const CATEGORIES: ('All' | Category)[] = ['All', "Beauty Tools", "Supplements", "Pets", "Gulf"];

// Real, existing products. Links stay empty until affiliate links are provided.
export const PRODUCTS: Product[] = [
{
 "id": "catkin-mascara",
 "brand": "AliExpress",
 "title": "CATKIN Volumizing Mascara",
 "description": "Waterproof volumizing and lengthening mascara.",
 "category": "Beauty Tools",
 "affiliateLink": "https://s.click.aliexpress.com/e/_c3NyF8zX",
 "image": "/products/catkin-mascara.jpg",
 "price": "From $28.74",
 "shipping": "Ships from AliExpress, usually 1 to 3 weeks.",
 "group": "AliExpress picks"
},
{
 "id": "electric-scalp-massage-comb",
 "brand": "AliExpress",
 "title": "Electric Scalp Massage Comb with Oil Applicator",
 "description": "Electric scalp massage comb with an oil applicator.",
 "category": "Beauty Tools",
 "affiliateLink": "https://s.click.aliexpress.com/e/_c3eZV28N",
 "image": "/products/electric-scalp-massage-comb.jpg",
 "price": "From $23.48",
 "shipping": "Ships from AliExpress, usually 1 to 3 weeks.",
 "group": "AliExpress picks"
},
{
 "id": "salmon-dna-serum",
 "brand": "AliExpress",
 "title": "Salmon DNA Serum",
 "description": "Face serum.",
 "category": "Beauty Tools",
 "affiliateLink": "https://s.click.aliexpress.com/e/_c4P3IR3P",
 "image": "/products/salmon-dna-serum.jpg",
 "price": "From $21.03",
 "shipping": "Ships from AliExpress, usually 1 to 3 weeks.",
 "group": "AliExpress picks"
},
{
 "id": "led-face-mask",
 "brand": "AliExpress",
 "title": "7-Colour LED Face Mask",
 "description": "Silicone LED face mask with seven light colours, USB rechargeable.",
 "category": "Beauty Tools",
 "affiliateLink": "https://s.click.aliexpress.com/deep_link.htm?aff_short_key=_c3PowYm1&dl_target_url=https%3A%2F%2Fwww.aliexpress.com%2Fitem%2F3256808040642970.html",
 "image": "/products/led-face-mask.jpg",
 "price": "From $25.25",
 "shipping": "Ships from AliExpress, usually 1 to 3 weeks.",
 "group": "AliExpress picks"
},
{
 "id": "wispy-lash-clusters",
 "brand": "AliExpress",
 "title": "Wispy Lash Clusters with Spikes",
 "description": "DIY D-curve lash clusters.",
 "category": "Beauty Tools",
 "affiliateLink": "https://s.click.aliexpress.com/e/_c4nh1s4d",
 "image": "/products/wispy-lash-clusters.jpg",
 "price": "From $7.43",
 "shipping": "Ships from AliExpress, usually 1 to 3 weeks.",
 "group": "AliExpress picks"
},
{
 "id": "lash-clusters-15-row",
 "brand": "AliExpress",
 "title": "15-Row Lash Clusters",
 "description": "Spiky individual lash clusters.",
 "category": "Beauty Tools",
 "affiliateLink": "https://s.click.aliexpress.com/e/_c4lPOk1r",
 "image": "/products/lash-clusters-15-row.jpg",
 "price": "From $6.72",
 "shipping": "Ships from AliExpress, usually 1 to 3 weeks.",
 "group": "AliExpress picks"
},
{
 "id": "lash-kit-720",
 "brand": "AliExpress",
 "title": "Eyelash Extension Kit, 720/200 pcs",
 "description": "DIY eyelash extension kit with lash bond, sealant and tweezers.",
 "category": "Beauty Tools",
 "affiliateLink": "https://s.click.aliexpress.com/e/_c3c2Ftyh",
 "image": "/products/lash-kit-720.jpg",
 "price": "From $6.26",
 "shipping": "Ships from AliExpress, usually 1 to 3 weeks.",
 "group": "AliExpress picks"
},
{
 "id": "lip-plumping-oil-essential",
 "brand": "AliExpress",
 "title": "Instant Lip Plumping Essential Oil",
 "description": "Lip plumping oil.",
 "category": "Beauty Tools",
 "affiliateLink": "https://s.click.aliexpress.com/e/_c3uNK4pJ",
 "image": "/products/lip-plumping-oil-essential.jpg",
 "price": "From $5.95",
 "shipping": "Ships from AliExpress, usually 1 to 3 weeks.",
 "group": "AliExpress picks"
},
{
 "id": "spicy-plumping-lip-gloss",
 "brand": "AliExpress",
 "title": "Spicy Tingle Plumping Lip Gloss",
 "description": "Plumping lip gloss.",
 "category": "Beauty Tools",
 "affiliateLink": "https://s.click.aliexpress.com/e/_c37gOG37",
 "image": "/products/spicy-plumping-lip-gloss.jpg",
 "price": "From $5.79",
 "shipping": "Ships from AliExpress, usually 1 to 3 weeks.",
 "group": "AliExpress picks"
},
{
 "id": "clear-plumping-lip-oil",
 "brand": "AliExpress",
 "title": "Clear Plumping Lip Oil Gloss",
 "description": "Clear lip oil gloss.",
 "category": "Beauty Tools",
 "affiliateLink": "https://s.click.aliexpress.com/e/_c3ZgY58Z",
 "image": "/products/clear-plumping-lip-oil.jpg",
 "price": "From $3.23",
 "shipping": "Ships from AliExpress, usually 1 to 3 weeks.",
 "group": "AliExpress picks"
},
{
 "id": "facial-ice-roller-gua-sha-set",
 "brand": "AliExpress",
 "title": "Facial Ice Roller and Gua Sha Set",
 "description": "Facial ice roller and gua sha tool set.",
 "category": "Beauty Tools",
 "affiliateLink": "https://s.click.aliexpress.com/e/_c3PowYm1",
 "image": "/products/facial-ice-roller-gua-sha-set.jpg",
 "price": "From $2.75",
 "shipping": "Ships from AliExpress, usually 1 to 3 weeks.",
 "group": "AliExpress picks"
},
{
 "id": "rosemary-hair-oil",
 "brand": "AliExpress",
 "title": "Rosemary Hair Oil",
 "description": "Rosemary oil blend for scalp massage, 100 ml.",
 "category": "Beauty Tools",
 "affiliateLink": "https://s.click.aliexpress.com/deep_link.htm?aff_short_key=_c3PowYm1&dl_target_url=https%3A%2F%2Fwww.aliexpress.com%2Fitem%2F3256809016443441.html",
 "image": "/products/rosemary-hair-oil.jpg",
 "price": "From $5.33",
 "shipping": "Ships from AliExpress, usually 1 to 3 weeks.",
 "group": "AliExpress picks"
},
{
 "id": "derma-roller",
 "brand": "AliExpress",
 "title": "Titanium Derma Roller, 540 Needles",
 "description": "0.2 to 0.3 mm titanium microneedle roller for face and scalp.",
 "category": "Beauty Tools",
 "affiliateLink": "https://s.click.aliexpress.com/deep_link.htm?aff_short_key=_c3PowYm1&dl_target_url=https%3A%2F%2Fwww.aliexpress.com%2Fitem%2F3256813390984133.html",
 "image": "/products/derma-roller.jpg",
 "price": "From $3.38",
 "shipping": "Ships from AliExpress, usually 1 to 3 weeks.",
 "group": "AliExpress picks"
},
{
 "id": "heatless-curler",
 "brand": "AliExpress",
 "title": "Heatless Satin Curling Rod Set",
 "description": "Satin curling rod and scrunchies for overnight curls without heat.",
 "category": "Beauty Tools",
 "affiliateLink": "https://s.click.aliexpress.com/deep_link.htm?aff_short_key=_c3PowYm1&dl_target_url=https%3A%2F%2Fwww.aliexpress.com%2Fitem%2F3256812246492814.html",
 "image": "/products/heatless-curler.jpg",
 "price": "From $2.68",
 "shipping": "Ships from AliExpress, usually 1 to 3 weeks.",
 "group": "AliExpress picks"
},
{
 "id": "press-on-nails",
 "brand": "AliExpress",
 "title": "Press-On Nails Set, 24 pcs",
 "description": "24 press-on nails with glue tabs, almond shape.",
 "category": "Beauty Tools",
 "affiliateLink": "https://s.click.aliexpress.com/deep_link.htm?aff_short_key=_c3PowYm1&dl_target_url=https%3A%2F%2Fwww.aliexpress.com%2Fitem%2F3256812814905546.html",
 "image": "/products/press-on-nails.jpg",
 "price": "From $3.26",
 "shipping": "Ships from AliExpress, usually 1 to 3 weeks.",
 "group": "AliExpress picks"
},
{
 "id": "cb-prodentim",
 "brand": "ProDentim",
 "title": "ProDentim",
 "description": "Oral health probiotic candy.",
 "category": "Supplements",
 "affiliateLink": "https://hop.clickbank.net/?affiliate=crislos411&vendor=PRODENTIM",
 "image": "/products/cb-prodentim.jpg",
 "price": "From $55"
},
{
 "id": "cb-java-burn",
 "brand": "Java Burn",
 "title": "Java Burn 2.0",
 "description": "Supplement taken with coffee.",
 "category": "Supplements",
 "affiliateLink": "https://hop.clickbank.net/?affiliate=crislos411&vendor=JAVABURN",
 "image": "/products/cb-java-burn.jpg",
 "price": "From $79"
},
{
 "id": "cat-water-fountain",
 "brand": "AliExpress",
 "title": "Stainless Steel Cat Water Fountain, 3 L",
 "description": "Wireless water fountain with a rechargeable pump and sensor.",
 "category": "Pets",
 "affiliateLink": "https://s.click.aliexpress.com/deep_link.htm?aff_short_key=_c3PowYm1&dl_target_url=https%3A%2F%2Fwww.aliexpress.com%2Fitem%2F3256809786870849.html",
 "image": "/products/cat-water-fountain.jpg",
 "price": "From $30.18",
 "shipping": "Ships from AliExpress, usually 1 to 3 weeks.",
 "group": "AliExpress picks"
},
{
 "id": "cat-tree",
 "brand": "AliExpress",
 "title": "Cat Tree with Three Condos, 61 in",
 "description": "Tall cat tower with three condos, scratching posts and perches.",
 "category": "Pets",
 "affiliateLink": "https://s.click.aliexpress.com/deep_link.htm?aff_short_key=_c3PowYm1&dl_target_url=https%3A%2F%2Fwww.aliexpress.com%2Fitem%2F3256813610070499.html",
 "image": "/products/cat-tree.jpg",
 "price": "From $81.11",
 "shipping": "Ships from AliExpress, usually 1 to 3 weeks.",
 "group": "AliExpress picks"
},
{
 "id": "automatic-pet-feeder",
 "brand": "AliExpress",
 "title": "Automatic Pet Feeder with Timer",
 "description": "Timed dry-food feeder with portion control.",
 "category": "Pets",
 "affiliateLink": "https://s.click.aliexpress.com/deep_link.htm?aff_short_key=_c3PowYm1&dl_target_url=https%3A%2F%2Fwww.aliexpress.com%2Fitem%2F3256807120538206.html",
 "image": "/products/automatic-pet-feeder.jpg",
 "price": "From $43.38",
 "shipping": "Ships from AliExpress, usually 1 to 3 weeks.",
 "group": "AliExpress picks"
},
{
 "id": "calming-dog-bed",
 "brand": "AliExpress",
 "title": "Round Calming Pet Bed",
 "description": "Soft plush round bed with a washable cover.",
 "category": "Pets",
 "affiliateLink": "https://s.click.aliexpress.com/deep_link.htm?aff_short_key=_c3PowYm1&dl_target_url=https%3A%2F%2Fwww.aliexpress.com%2Fitem%2F3256813549600068.html",
 "image": "/products/calming-dog-bed.jpg",
 "price": "From $7.25",
 "shipping": "Ships from AliExpress, usually 1 to 3 weeks.",
 "group": "AliExpress picks"
},
{
 "id": "cat-window-hammock",
 "brand": "AliExpress",
 "title": "Cat Window Hammock",
 "description": "Window-mounted hammock with a plush cushion and suction cups.",
 "category": "Pets",
 "affiliateLink": "https://s.click.aliexpress.com/deep_link.htm?aff_short_key=_c3PowYm1&dl_target_url=https%3A%2F%2Fwww.aliexpress.com%2Fitem%2F3256812991823994.html",
 "image": "/products/cat-window-hammock.jpg",
 "price": "From $11.82",
 "shipping": "Ships from AliExpress, usually 1 to 3 weeks.",
 "group": "AliExpress picks"
},
{
 "id": "deshedding-brush",
 "brand": "AliExpress",
 "title": "Deshedding Brush for Dogs and Cats",
 "description": "Grooming brush that collects loose hair, with a self-cleaning button.",
 "category": "Pets",
 "affiliateLink": "https://s.click.aliexpress.com/deep_link.htm?aff_short_key=_c3PowYm1&dl_target_url=https%3A%2F%2Fwww.aliexpress.com%2Fitem%2F3256811455895278.html",
 "image": "/products/deshedding-brush.jpg",
 "price": "From $8.99",
 "shipping": "Ships from AliExpress, usually 1 to 3 weeks.",
 "group": "AliExpress picks"
},
{
 "id": "slow-feeder-bowl",
 "brand": "AliExpress",
 "title": "Slow Feeder Dog Bowl",
 "description": "Non-slip bowl with ridges that slow eating.",
 "category": "Pets",
 "affiliateLink": "https://s.click.aliexpress.com/deep_link.htm?aff_short_key=_c3PowYm1&dl_target_url=https%3A%2F%2Fwww.aliexpress.com%2Fitem%2F3256808635859820.html",
 "image": "/products/slow-feeder-bowl.jpg",
 "price": "From $5.10",
 "shipping": "Ships from AliExpress, usually 1 to 3 weeks.",
 "group": "AliExpress picks"
},
{
 "id": "lint-roller",
 "brand": "AliExpress",
 "title": "Reusable Pet Hair Lint Roller",
 "description": "Sticky roller for pet hair on clothes and furniture.",
 "category": "Pets",
 "affiliateLink": "https://s.click.aliexpress.com/deep_link.htm?aff_short_key=_c3PowYm1&dl_target_url=https%3A%2F%2Fwww.aliexpress.com%2Fitem%2F3256813286772061.html",
 "image": "/products/lint-roller.jpg",
 "price": "From $4.44",
 "shipping": "Ships from AliExpress, usually 1 to 3 weeks.",
 "group": "AliExpress picks"
},
{
 "id": "gulf-namshi",
 "brand": "Namshi",
 "title": "Namshi",
 "description": "Online store for fashion, shoes and beauty.",
 "category": "Gulf",
 "affiliateLink": "https://www.namshi.com/",
 "image": "/brands/namshi.svg",
 "offer": "5% cashback with code NMS63",
 "code": "NMS63",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-the-body-shop",
 "brand": "The Body Shop",
 "title": "The Body Shop",
 "description": "Beauty and skincare store.",
 "category": "Gulf",
 "affiliateLink": "https://www.thebodyshop.ae/",
 "image": "/brands/thebodyshop.svg",
 "offer": "10% off sitewide with code AB143",
 "code": "AB143",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-bs-vitamin-c-serum",
 "brand": "The Body Shop",
 "title": "Vitamin C Glow Revealing Serum",
 "description": "Vitamin C face serum.",
 "category": "Gulf",
 "affiliateLink": "https://thebodyshop.ae/products/vitamin-c-glow-revealing-serum",
 "image": "/products/bs-vitamin-c-serum.jpg",
 "price": "AED 149",
 "offer": "10% off with code AB143",
 "code": "AB143",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-bs-white-musk-shower-gel",
 "brand": "The Body Shop",
 "title": "White Musk® Shower Gel",
 "description": "Shower gel.",
 "category": "Gulf",
 "affiliateLink": "https://thebodyshop.ae/products/white-musk-shower-gel",
 "image": "/products/bs-white-musk-shower-gel.jpg",
 "price": "AED 69",
 "offer": "10% off with code AB143",
 "code": "AB143",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-bs-white-musk-deodorant",
 "brand": "The Body Shop",
 "title": "White Musk® Deodorant",
 "description": "Roll-on deodorant.",
 "category": "Gulf",
 "affiliateLink": "https://thebodyshop.ae/products/white-musk-deodorant",
 "image": "/products/bs-white-musk-deodorant.jpg",
 "price": "AED 59",
 "offer": "10% off with code AB143",
 "code": "AB143",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-bs-ginger-shampoo",
 "brand": "The Body Shop",
 "title": "Ginger Anti-dandruff Shampoo",
 "description": "Anti-dandruff shampoo.",
 "category": "Gulf",
 "affiliateLink": "https://thebodyshop.ae/products/ginger-anti-dandruff-shampoo",
 "image": "/products/bs-ginger-shampoo.jpg",
 "price": "From AED 55",
 "offer": "10% off with code AB143",
 "code": "AB143",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-bs-tea-tree-wash",
 "brand": "The Body Shop",
 "title": "Tea Tree Skin Clearing Facial Wash",
 "description": "Facial wash.",
 "category": "Gulf",
 "affiliateLink": "https://thebodyshop.ae/products/tea-tree-skin-clearing-facial-wash",
 "image": "/products/bs-tea-tree-wash.jpg",
 "price": "AED 59",
 "offer": "10% off with code AB143",
 "code": "AB143",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-bs-aloe-roll-on",
 "brand": "The Body Shop",
 "title": "Aloe Caring Roll-on Deodorant",
 "description": "Roll-on deodorant.",
 "category": "Gulf",
 "affiliateLink": "https://thebodyshop.ae/products/aloe-caring-roll-on-deodorant-p170000",
 "image": "/products/bs-aloe-roll-on.jpg",
 "price": "AED 59",
 "offer": "10% off with code AB143",
 "code": "AB143",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-bs-vitamin-c-glow-boosting-moisturiser",
 "brand": "The Body Shop",
 "title": "Vitamin C Glow Boosting Moisturiser",
 "description": "Face moisturiser.",
 "category": "Gulf",
 "affiliateLink": "https://thebodyshop.ae/products/vitamin-c-glow-boosting-moisturiser",
 "image": "/products/bs20-vitamin-c-glow-boosting-moisturiser.jpg",
 "price": "AED 139",
 "offer": "10% off with code AB143",
 "code": "AB143",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-bs-vitamin-e-moisture-day-cream",
 "brand": "The Body Shop",
 "title": "Vitamin E Moisture Day Cream",
 "description": "Face moisturiser.",
 "category": "Gulf",
 "affiliateLink": "https://thebodyshop.ae/products/vitamin-e-moisture-day-cream",
 "image": "/products/bs20-vitamin-e-moisture-day-cream.jpg",
 "price": "AED 85",
 "offer": "10% off with code AB143",
 "code": "AB143",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-bs-vitamin-c-glow-cleansing-polish",
 "brand": "The Body Shop",
 "title": "Vitamin C Glow Cleansing Polish",
 "description": "Facial cleanser.",
 "category": "Gulf",
 "affiliateLink": "https://thebodyshop.ae/products/vitamin-c-glow-cleansing-polish",
 "image": "/products/bs20-vitamin-c-glow-cleansing-polish.jpg",
 "price": "AED 95",
 "offer": "10% off with code AB143",
 "code": "AB143",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-bs-tea-tree-skin-clearing-toner",
 "brand": "The Body Shop",
 "title": "Tea Tree Skin Clearing Toner",
 "description": "Face toner.",
 "category": "Gulf",
 "affiliateLink": "https://thebodyshop.ae/products/tea-tree-skin-clearing-toner",
 "image": "/products/bs20-tea-tree-skin-clearing-toner.jpg",
 "price": "AED 59",
 "offer": "10% off with code AB143",
 "code": "AB143",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-bs-edelweiss-daily-serum-concentrate",
 "brand": "The Body Shop",
 "title": "Edelweiss Daily Serum Concentrate",
 "description": "Face serum.",
 "category": "Gulf",
 "affiliateLink": "https://thebodyshop.ae/products/edelweiss-daily-serum-concentrate",
 "image": "/products/bs20-edelweiss-daily-serum-concentrate.jpg",
 "price": "AED 145",
 "offer": "10% off with code AB143",
 "code": "AB143",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-bs-camomile-sumptuous-cleansing-butter",
 "brand": "The Body Shop",
 "title": "Camomile Sumptuous Cleansing Butter",
 "description": "Make-up removing cleansing butter.",
 "category": "Gulf",
 "affiliateLink": "https://thebodyshop.ae/products/camomile-sumptuous-cleansing-butter",
 "image": "/products/bs20-camomile-sumptuous-cleansing-butter.jpg",
 "price": "From AED 32",
 "offer": "10% off with code AB143",
 "code": "AB143",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-bs-shea-body-butter",
 "brand": "The Body Shop",
 "title": "Shea Body Butter",
 "description": "Body butter.",
 "category": "Gulf",
 "affiliateLink": "https://thebodyshop.ae/products/shea-body-butter",
 "image": "/products/bs20-shea-body-butter.jpg",
 "price": "AED 159",
 "offer": "10% off with code AB143",
 "code": "AB143",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-bs-british-rose-shower-gel",
 "brand": "The Body Shop",
 "title": "British Rose Shower Gel",
 "description": "Shower gel.",
 "category": "Gulf",
 "affiliateLink": "https://thebodyshop.ae/products/british-rose-shower-gel",
 "image": "/products/bs20-british-rose-shower-gel.jpg",
 "price": "AED 125",
 "offer": "10% off with code AB143",
 "code": "AB143",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-bs-moringa-shower-gel",
 "brand": "The Body Shop",
 "title": "Moringa Shower Gel",
 "description": "Shower gel.",
 "category": "Gulf",
 "affiliateLink": "https://thebodyshop.ae/products/moringa-shower-gel",
 "image": "/products/bs20-moringa-shower-gel.jpg",
 "price": "AED 59",
 "offer": "10% off with code AB143",
 "code": "AB143",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-bs-almond-milk-body-yogurt",
 "brand": "The Body Shop",
 "title": "Almond Milk Body Yogurt",
 "description": "Body yogurt.",
 "category": "Gulf",
 "affiliateLink": "https://thebodyshop.ae/products/almond-milk-body-yogurt",
 "image": "/products/bs20-almond-milk-body-yogurt.jpg",
 "price": "AED 79",
 "offer": "10% off with code AB143",
 "code": "AB143",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-bs-strawberry-body-butter",
 "brand": "The Body Shop",
 "title": "Strawberry Body Butter",
 "description": "Body butter.",
 "category": "Gulf",
 "affiliateLink": "https://thebodyshop.ae/products/strawberry-body-butter",
 "image": "/products/bs20-strawberry-body-butter.jpg",
 "price": "AED 99",
 "offer": "10% off with code AB143",
 "code": "AB143",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-bs-british-rose-hand-cream",
 "brand": "The Body Shop",
 "title": "British Rose Hand Cream",
 "description": "Hand cream.",
 "category": "Gulf",
 "affiliateLink": "https://thebodyshop.ae/products/british-rose-hand-cream",
 "image": "/products/bs20-british-rose-hand-cream.jpg",
 "price": "AED 39",
 "offer": "10% off with code AB143",
 "code": "AB143",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-bs-ginger-scalp-care-conditioner",
 "brand": "The Body Shop",
 "title": "Ginger Scalp Care Conditioner",
 "description": "Hair conditioner.",
 "category": "Gulf",
 "affiliateLink": "https://thebodyshop.ae/products/ginger-scalp-care-conditioner",
 "image": "/products/bs20-ginger-scalp-care-conditioner.jpg",
 "price": "From AED 52",
 "offer": "10% off with code AB143",
 "code": "AB143",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-bs-tea-tree-purifying-balancing-hair-scalp-scrub",
 "brand": "The Body Shop",
 "title": "Tea Tree Purifying & Balancing Hair & Scalp Scrub",
 "description": "Hair and scalp scrub.",
 "category": "Gulf",
 "affiliateLink": "https://thebodyshop.ae/products/tea-tree-purifying-balancing-hair-scalp-scrub",
 "image": "/products/bs20-tea-tree-purifying-balancing-hair-scalp-.jpg",
 "price": "AED 119",
 "offer": "10% off with code AB143",
 "code": "AB143",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-bs-ginger-scalp-serum",
 "brand": "The Body Shop",
 "title": "Ginger Scalp Serum",
 "description": "Scalp serum.",
 "category": "Gulf",
 "affiliateLink": "https://thebodyshop.ae/products/ginger-scalp-serum",
 "image": "/products/bs20-ginger-scalp-serum.jpg",
 "price": "AED 99",
 "offer": "10% off with code AB143",
 "code": "AB143",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-bs-white-musk-eau-de-toilette",
 "brand": "The Body Shop",
 "title": "White Musk® Eau De Toilette",
 "description": "Eau de toilette.",
 "category": "Gulf",
 "affiliateLink": "https://thebodyshop.ae/products/white-musk-eau-de-toilette",
 "image": "/products/bs20-white-musk-eau-de-toilette.jpg",
 "price": "From AED 112",
 "offer": "10% off with code AB143",
 "code": "AB143",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-bs-black-musk-fragrance-mist",
 "brand": "The Body Shop",
 "title": "Black Musk Fragrance Mist",
 "description": "Body fragrance mist.",
 "category": "Gulf",
 "affiliateLink": "https://thebodyshop.ae/products/black-musk-fragrance-mist",
 "image": "/products/bs20-black-musk-fragrance-mist.jpg",
 "price": "AED 89",
 "offer": "10% off with code AB143",
 "code": "AB143",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-bs-oriental-bloom-eau-de-parfum",
 "brand": "The Body Shop",
 "title": "Oriental Bloom Eau De Parfum",
 "description": "Eau de parfum.",
 "category": "Gulf",
 "affiliateLink": "https://thebodyshop.ae/products/oriental-bloom-eau-de-parfum",
 "image": "/products/bs20-oriental-bloom-eau-de-parfum.jpg",
 "price": "AED 179",
 "offer": "10% off with code AB143",
 "code": "AB143",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-bs-tender-tonka-eau-de-toilette",
 "brand": "The Body Shop",
 "title": "Tender Tonka Eau De Toilette",
 "description": "Eau de toilette.",
 "category": "Gulf",
 "affiliateLink": "https://thebodyshop.ae/products/tender-tonka-eau-de-toilette",
 "image": "/products/bs20-tender-tonka-eau-de-toilette.jpg",
 "price": "AED 99",
 "offer": "10% off with code AB143",
 "code": "AB143",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-bs-glowing-cherry-blossom-body-mist",
 "brand": "The Body Shop",
 "title": "Glowing Cherry Blossom Body Mist",
 "description": "Body fragrance mist.",
 "category": "Gulf",
 "affiliateLink": "https://thebodyshop.ae/products/glowing-cherry-blossom-body-mist",
 "image": "/products/bs20-glowing-cherry-blossom-body-mist.jpg",
 "price": "AED 89",
 "offer": "10% off with code AB143",
 "code": "AB143",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-nm-ginger-basics-by-namshi-high-neck-long-sleeves-top",
 "brand": "Namshi",
 "title": "Ginger Basics High Neck Long Sleeves Top",
 "description": "Long-sleeve top.",
 "category": "Gulf",
 "affiliateLink": "https://www.namshi.com/uae-en/buy-ginger-basics-by-namshi-high-neck-long-sleeves-top/Z5A8D844DD5A163CBA450Z/p/",
 "image": "/products/nm-ginger-basics-by-namshi-high-neck-long-sleeve.jpg",
 "price": "AED 39",
 "offer": "5% cashback with code NMS63",
 "code": "NMS63",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-nm-ginger-corset-bodice-dropwaist-dress-with-draped-t",
 "brand": "Namshi",
 "title": "Ginger Corset Bodice Dropwaist Dress with Draped Trail",
 "description": "Dress.",
 "category": "Gulf",
 "affiliateLink": "https://www.namshi.com/uae-en/buy-ginger-corset-bodice-dropwaist-dress-with-draped-trail/ZE34CD9445DB11F7ADFD0Z/p/",
 "image": "/products/nm-ginger-corset-bodice-dropwaist-dress-with-dra.jpg",
 "price": "AED 159",
 "offer": "5% cashback with code NMS63",
 "code": "NMS63",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-nm-namshi-x-floral-embellished-dress",
 "brand": "Namshi",
 "title": "Namshi X Floral Embellished Dress",
 "description": "Dress.",
 "category": "Gulf",
 "affiliateLink": "https://www.namshi.com/uae-en/buy-namshi-x-floral-embellished-dress/ZC87FD7759140F43A9B0AZ/p/",
 "image": "/products/nm-namshi-x-floral-embellished-dress.jpg",
 "price": "AED 749",
 "offer": "5% cashback with code NMS63",
 "code": "NMS63",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-nm-adidas-originals-studded-sweatpants",
 "brand": "Namshi",
 "title": "Adidas Originals Studded Sweatpants",
 "description": "Sweatpants.",
 "category": "Gulf",
 "affiliateLink": "https://www.namshi.com/uae-en/buy-adidas-originals-studded-sweatpants/ZD48E100B189AB6C8FC10Z/p/",
 "image": "/products/nm-adidas-originals-studded-sweatpants.jpg",
 "price": "AED 425",
 "offer": "5% cashback with code NMS63",
 "code": "NMS63",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-nm-ella-tailored-longline-coat",
 "brand": "Namshi",
 "title": "Ella Tailored Longline Coat",
 "description": "Coat.",
 "category": "Gulf",
 "affiliateLink": "https://www.namshi.com/uae-en/buy-ella-tailored-longline-coat/Z4E06F82E0B9F3B88150DZ/p/",
 "image": "/products/nm-ella-tailored-longline-coat.jpg",
 "price": "AED 200",
 "offer": "5% cashback with code NMS63",
 "code": "NMS63",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-nm-ella-a-line-cocktail-dress",
 "brand": "Namshi",
 "title": "Ella A-Line Cocktail Dress",
 "description": "Dress.",
 "category": "Gulf",
 "affiliateLink": "https://www.namshi.com/uae-en/buy-ella-a-line-cocktail-dress/ZF4B2FB839E0BD24BE8DBZ/p/",
 "image": "/products/nm-ella-a-line-cocktail-dress.jpg",
 "price": "AED 199",
 "offer": "5% cashback with code NMS63",
 "code": "NMS63",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-nm-puma-speedcat-ballet-sd-wns",
 "brand": "Namshi",
 "title": "Puma Speedcat Ballet SD Wns",
 "description": "Sneakers.",
 "category": "Gulf",
 "affiliateLink": "https://www.namshi.com/uae-en/buy-puma-speedcat-ballet-sd-wns/V0D397392CBA54C76291CV/p/",
 "image": "/products/nm-puma-speedcat-ballet-sd-wns.jpg",
 "price": "AED 429",
 "offer": "5% cashback with code NMS63",
 "code": "NMS63",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-nm-new-balance-530-sneakers",
 "brand": "Namshi",
 "title": "New Balance 530 Sneakers",
 "description": "Sneakers.",
 "category": "Gulf",
 "affiliateLink": "https://www.namshi.com/uae-en/buy-new-balance-530-sneakers/ZC9A40F7D7A515E2E7197Z/p/",
 "image": "/products/nm-new-balance-530-sneakers.jpg",
 "price": "AED 599",
 "offer": "5% cashback with code NMS63",
 "code": "NMS63",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-nm-jw-pei-thea-top-handle-vanity-bag",
 "brand": "Namshi",
 "title": "Jw Pei Thea Top Handle Vanity Bag",
 "description": "Vanity bag.",
 "category": "Gulf",
 "affiliateLink": "https://www.namshi.com/uae-en/buy-jw-pei-thea-top-handle-vanity-bag/Z71D5F9A0D239B7D85EB3Z/p/",
 "image": "/products/nm-jw-pei-thea-top-handle-vanity-bag.jpg",
 "price": "AED 420",
 "offer": "5% cashback with code NMS63",
 "code": "NMS63",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-nm-dune-london-direction-textured-shoulder-bag",
 "brand": "Namshi",
 "title": "Dune London DIRECTION Textured Shoulder Bag",
 "description": "Shoulder bag.",
 "category": "Gulf",
 "affiliateLink": "https://www.namshi.com/uae-en/buy-dune-london-direction-textured-shoulder-bag/Z5F2ADB4A5984B49E4973Z/p/",
 "image": "/products/nm-dune-london-direction-textured-shoulder-bag.jpg",
 "price": "AED 269",
 "offer": "5% cashback with code NMS63",
 "code": "NMS63",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-nm-ginger-woven-crossbody-bag",
 "brand": "Namshi",
 "title": "Ginger Woven Crossbody Bag",
 "description": "Crossbody bag.",
 "category": "Gulf",
 "affiliateLink": "https://www.namshi.com/uae-en/buy-ginger-woven-crossbody-bag/Z84AE6D1F3757F6B7DB2DZ/p/",
 "image": "/products/nm-ginger-woven-crossbody-bag.jpg",
 "price": "AED 119",
 "offer": "5% cashback with code NMS63",
 "code": "NMS63",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-nm-ella-oversized-woven-tote-bag",
 "brand": "Namshi",
 "title": "Ella Oversized Woven Tote Bag",
 "description": "Tote bag.",
 "category": "Gulf",
 "affiliateLink": "https://www.namshi.com/uae-en/buy-ella-oversized-woven-tote-bag/Z7C598B4E97CD6376F81AZ/p/",
 "image": "/products/nm-ella-oversized-woven-tote-bag.jpg",
 "price": "AED 159",
 "offer": "5% cashback with code NMS63",
 "code": "NMS63",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-nm-l-oreal-infallible-3-second-setting-spray-mist",
 "brand": "Namshi",
 "title": "L'oreal Paris Infallible 3-Second Setting Spray Mist",
 "description": "Setting spray.",
 "category": "Gulf",
 "affiliateLink": "https://www.namshi.com/uae-en/buy-l-oreal-infallible-3-second-setting-spray-mist/ZE9EFA70E9176A47B570DZ/p/",
 "image": "/products/nm-l-oreal-infallible-3-second-setting-spray-mis.jpg",
 "price": "AED 59",
 "offer": "5% cashback with code NMS63",
 "code": "NMS63",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-nm-nyx-professional-makeup-the-brow-glue-crazy-lift-b",
 "brand": "Namshi",
 "title": "NYX Professional Makeup The Brow Glue Crazy Lift Brow Lamination Gel - Transparent",
 "description": "Brow gel.",
 "category": "Gulf",
 "affiliateLink": "https://www.namshi.com/uae-en/buy-nyx-professional-makeup-the-brow-glue-crazy-lift-brow-lamination-gel-transparent/Z05960B4EBA95C4C02750Z/p/",
 "image": "/products/nm-nyx-professional-makeup-the-brow-glue-crazy-l.jpg",
 "price": "AED 56",
 "offer": "5% cashback with code NMS63",
 "code": "NMS63",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-nm-iconic-london-prep-set-glow-original",
 "brand": "Namshi",
 "title": "Iconic London Prep-Set-Glow - Original",
 "description": "Setting spray.",
 "category": "Gulf",
 "affiliateLink": "https://www.namshi.com/uae-en/buy-iconic-london-prep-set-glow-original/Z8FD85FB41DAB51B854D6Z/p/",
 "image": "/products/nm-iconic-london-prep-set-glow-original.jpg",
 "price": "AED 163",
 "offer": "5% cashback with code NMS63",
 "code": "NMS63",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-nm-lattafa-lattafa-yara-hairmist-100-ml-12-ml",
 "brand": "Namshi",
 "title": "Lattafa Lattafa Yara + + Hairmist - 100 ml + 12 ml",
 "description": "Perfume set.",
 "category": "Gulf",
 "affiliateLink": "https://www.namshi.com/uae-en/buy-lattafa-lattafa-yara-hairmist-100-ml-12-ml/Z1719695ED50F9204B2EFZ/p/",
 "image": "/products/nm-lattafa-lattafa-yara-hairmist-100-ml-12-ml.jpg",
 "price": "AED 284",
 "offer": "5% cashback with code NMS63",
 "code": "NMS63",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-nm-lattafa-lattafa-musamam-white-intense-100-ml-12-ml",
 "brand": "Namshi",
 "title": "Lattafa Lattafa MUSAMAM WHITE INTENSE 100 ML + 12 ML+ HAIRMIST",
 "description": "Perfume set.",
 "category": "Gulf",
 "affiliateLink": "https://www.namshi.com/uae-en/buy-lattafa-lattafa-musamam-white-intense-100-ml-12-ml-hairmist/ZA5BDA267FDBA64B2D693Z/p/",
 "image": "/products/nm-lattafa-lattafa-musamam-white-intense-100-ml-.jpg",
 "price": "AED 378",
 "offer": "5% cashback with code NMS63",
 "code": "NMS63",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-nm-ajmal-raindrops-for-her-duo-set",
 "brand": "Namshi",
 "title": "Ajmal Raindrops For Her Duo Set",
 "description": "Perfume set.",
 "category": "Gulf",
 "affiliateLink": "https://www.namshi.com/uae-en/buy-ajmal-raindrops-for-her-duo-set/ZD5AE860EB514990BAC1DZ/p/",
 "image": "/products/nm-ajmal-raindrops-for-her-duo-set.jpg",
 "price": "AED 105",
 "offer": "5% cashback with code NMS63",
 "code": "NMS63",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-nm-coach-coach-gold-parfum-set-90ml-body-lotion100-tr",
 "brand": "Namshi",
 "title": "Coach COACH GOLD PARFUM SET 90ML+BODY LOTION100+TR",
 "description": "Perfume set.",
 "category": "Gulf",
 "affiliateLink": "https://www.namshi.com/uae-en/buy-coach-coach-gold-parfum-set-90ml-body-lotion100-tr/Z3A694C4EB224AD9742D3Z/p/",
 "image": "/products/nm-coach-coach-gold-parfum-set-90ml-body-lotion1.jpg",
 "price": "AED 485",
 "offer": "5% cashback with code NMS63",
 "code": "NMS63",
 "countries": ["Saudi Arabia", "UAE"]
},
{
 "id": "gulf-nm-l-oreal-extensionist-mascara-exceptional-length-ey",
 "brand": "Namshi",
 "title": "L'oreal Paris Extensionist Mascara, Exceptional Length & Eyelash Extension Effect",
 "description": "Mascara.",
 "category": "Gulf",
 "affiliateLink": "https://www.namshi.com/uae-en/buy-l-oreal-extensionist-mascara-exceptional-length-eyelash-extension-effect/Z0682B0E7F251B42C24A1Z/p/",
 "image": "/products/nm-l-oreal-extensionist-mascara-exceptional-leng.jpg",
 "price": "AED 71",
 "offer": "5% cashback with code NMS63",
 "code": "NMS63",
 "countries": ["Saudi Arabia", "UAE"]
}
];

const PLACEHOLDERS: Record<Category, string> = {
  'Beauty Tools': 'makeup',
  'Supplements': 'healthy-eating',
  'Pets': 'pets',
  'Gulf': 'gulf',
};

/** Real photo if set, otherwise a clean generic category placeholder. */
export function productImage(p: Product): string {
  return p.image ?? `/placeholders/${PLACEHOLDERS[p.category]}.svg`;
}

export const SECTION_ORDER: Category[] = ['Beauty Tools', 'Supplements', 'Pets', 'Gulf'];

export function slugify(c: string): string {
  return c.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
