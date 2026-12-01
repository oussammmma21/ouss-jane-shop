export type Category = "Skincare" | "Makeup" | "Men's Grooming" | "Hair & Body" | "Fitness & Movement" | "Healthy Eating & Supplements" | "Pets" | "Gifts & Self-care" | "Clothing" | "Perfumes";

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
  /** Shown in the homepage feature section. */
  featured?: boolean;
}

export const ALIEXPRESS_GROUP = 'AliExpress picks';

export const CATEGORIES: ('All' | Category)[] = ['All', "Skincare", "Makeup", "Men's Grooming", "Hair & Body", "Fitness & Movement", "Healthy Eating & Supplements", "Pets", "Gifts & Self-care", "Clothing", "Perfumes"];

// Real, existing products. Links stay empty until affiliate links are provided.
export const PRODUCTS: Product[] = [
 {
  "id": "skinception",
  "brand": "Skinception",
  "title": "Skinception",
  "description": "Skincare range including creams, toners and facial cleansers.",
  "category": "Skincare",
  "affiliateLink": "https://www.skinception.com/ct/981981",
  "editorsPick": false,
  "featured": true,
  "image": "/products/skinception.jpg"
 },
 {
  "id": "kollagen-intensiv",
  "brand": "Skinception",
  "title": "Kollagen Intensiv",
  "description": "Collagen face cream.",
  "category": "Skincare",
  "affiliateLink": "https://www.kollagenintensiv.com/ct/981981",
  "editorsPick": false,
  "featured": true,
  "image": "/products/kollagen-intensiv.jpg"
 },
 {
  "id": "dermefface-fx7",
  "brand": "Skinception",
  "title": "Dermefface FX7",
  "description": "Facial cream in a pump bottle.",
  "category": "Skincare",
  "affiliateLink": "https://www.dermeffacefx7.com/ct/981981",
  "editorsPick": false,
  "featured": true,
  "image": "/products/dermefface-fx7.jpg"
 },
 {
  "id": "genf20-plus",
  "brand": "GenF20",
  "title": "GenF20 Plus",
  "description": "Dietary supplement tablets.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://www.genf20.com/ct/981981",
  "editorsPick": false,
  "featured": true,
  "image": "/products/genf20-plus.jpg"
 },
 {
  "id": "genuinepurity-nmn",
  "brand": "GenuinePurity",
  "title": "Liposomal NMN",
  "description": "Liposomal NMN longevity supplement capsules.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://www.genuinepurity.com/ct/981981",
  "editorsPick": false,
  "featured": true,
  "image": "/products/genuinepurity-nmn.jpg"
 },
 {
  "id": "brain-pill",
  "brand": "Brain Pill",
  "title": "Brain Pill",
  "description": "Focus and energy supplement capsules.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://www.brainpill.com/ct/981981",
  "editorsPick": false,
  "featured": true,
  "image": "/products/brain-pill.jpg"
 },
 {
  "id": "calmlean",
  "brand": "PrimeGENIX",
  "title": "Calmlean",
  "description": "Daily supplement that supports metabolism.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://www.calmlean.com/ct/981981",
  "editorsPick": false,
  "featured": true,
  "image": "/products/calmlean.jpg"
 },
 {
  "id": "hersolution",
  "brand": "HerSolution",
  "title": "HerSolution",
  "description": "Women's wellness supplement.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://www.hersolution.com/ct/981981",
  "editorsPick": false,
  "featured": true,
  "image": "/products/hersolution.jpg"
 },
 {
  "id": "confitrol24",
  "brand": "Leading Edge Health",
  "title": "Confitrol24",
  "description": "Bladder control supplement for women.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://www.confitrol24.com/ct/981981",
  "editorsPick": false,
  "featured": true,
  "image": "/products/confitrol24.jpg"
 },
 {
  "id": "vigrx-plus",
  "brand": "VigRX",
  "title": "VigRX Plus",
  "description": "Men's sexual health supplement.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://www.vigrxplus.com/ct/981981",
  "editorsPick": false,
  "featured": true,
  "image": "/products/vigrx-plus.jpg"
 },
 {
  "id": "hb-eye-cream",
  "brand": "HealthBuy",
  "title": "Instant Eye Peptide Eye Cream",
  "description": "Peptide eye cream.",
  "category": "Skincare",
  "affiliateLink": "https://healthbuy.com/products/peptide-eye-cream?bg_ref=8DfxGDgT7E",
  "editorsPick": false,
  "featured": true,
  "image": "/products/hb-eye-cream.jpg"
 },
 {
  "id": "hb-peptide-renew",
  "brand": "HealthBuy",
  "title": "Peptide Renew Face Cream",
  "description": "Face cream with copper peptides and niacinamide.",
  "category": "Skincare",
  "affiliateLink": "https://healthbuy.com/products/anti-aging-peptide-cream?bg_ref=8DfxGDgT7E",
  "editorsPick": false,
  "featured": true,
  "image": "/products/hb-peptide-renew.jpg"
 },
 {
  "id": "hb-hair-support",
  "brand": "HealthBuy",
  "title": "Hair Support with Biotin & Marine Collagen",
  "description": "Hair supplement with biotin and marine collagen.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://healthbuy.com/products/hair-growth-supplement?bg_ref=8DfxGDgT7E",
  "editorsPick": false,
  "featured": true,
  "image": "/products/hb-hair-support.jpg"
 },
 {
  "id": "hb-nad-boost",
  "brand": "HealthBuy",
  "title": "NAD+ Boost",
  "description": "NMN supplement with CoQ10 and TMG.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://healthbuy.com/products/nad-boost-nmn-supplement?bg_ref=8DfxGDgT7E",
  "editorsPick": false,
  "featured": true,
  "image": "/products/hb-nad-boost.jpg"
 },
 {
  "id": "hb-sleep-aid",
  "brand": "HealthBuy",
  "title": "Sleep Aid",
  "description": "Sleep supplement with melatonin and L-theanine.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://healthbuy.com/products/sleep-aid-supplement?bg_ref=8DfxGDgT7E",
  "editorsPick": false,
  "featured": true,
  "image": "/products/hb-sleep-aid.jpg"
 },
 {
  "id": "hb-joint-support",
  "brand": "HealthBuy",
  "title": "Joint Support",
  "description": "Joint supplement with glucosamine and boswellia.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://healthbuy.com/products/joint-support-supplement?bg_ref=8DfxGDgT7E",
  "editorsPick": false,
  "featured": true,
  "image": "/products/hb-joint-support.jpg"
 },
 {
  "id": "hb-gut-health",
  "brand": "HealthBuy",
  "title": "Gut Health",
  "description": "Herbal regularity supplement.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://healthbuy.com/products/gut-health-supplement?bg_ref=8DfxGDgT7E",
  "editorsPick": false,
  "featured": true,
  "image": "/products/hb-gut-health.jpg"
 },
 {
  "id": "hb-glp1-booster",
  "brand": "HealthBuy",
  "title": "GLP-1 Booster",
  "description": "Stimulant-free metabolic support supplement.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://healthbuy.com/products/glp-1-booster?bg_ref=8DfxGDgT7E",
  "editorsPick": false,
  "featured": true,
  "image": "/products/hb-glp1-booster.jpg"
 },
 {
  "id": "hb-energy-focus",
  "brand": "HealthBuy",
  "title": "Energy & Focus",
  "description": "Energy and focus supplement with caffeine and L-theanine.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://healthbuy.com/products/energy-focus-supplement?bg_ref=8DfxGDgT7E",
  "editorsPick": false,
  "featured": true,
  "image": "/products/hb-energy-focus.jpg"
 },
 {
  "id": "hb-brain-booster",
  "brand": "HealthBuy",
  "title": "Caffeine-Free Brain Booster",
  "description": "Caffeine-free focus and memory supplement.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://healthbuy.com/products/brain-booster-focus-memory-support?bg_ref=8DfxGDgT7E",
  "editorsPick": false,
  "featured": true,
  "image": "/products/hb-brain-booster.jpg"
 },
 {
  "id": "hb-muscle-powder",
  "brand": "HealthBuy",
  "title": "Muscle Enhancer Powder",
  "description": "Muscle support powder with creatine, HMB and EAAs.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://healthbuy.com/products/muscle-support-supplement?bg_ref=8DfxGDgT7E",
  "editorsPick": false,
  "featured": true,
  "image": "/products/hb-muscle-powder.jpg"
 },
 {
  "id": "hb-glucose-support",
  "brand": "HealthBuy",
  "title": "Glucose Support",
  "description": "Glucose support supplement with berberine and Ceylon cinnamon.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://healthbuy.com/products/glucose-support?bg_ref=8DfxGDgT7E",
  "editorsPick": false,
  "featured": true,
  "image": "/products/hb-glucose-support.jpg"
 },
 {
  "id": "hb-nerve-support",
  "brand": "HealthBuy",
  "title": "Nerve Support",
  "description": "Nerve support supplement with alpha-lipoic acid and B12.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://healthbuy.com/products/nerve-support-supplement?bg_ref=8DfxGDgT7E",
  "editorsPick": false,
  "featured": true,
  "image": "/products/hb-nerve-support.jpg"
 },
 {
  "id": "hb-flotrol",
  "brand": "Flotrol",
  "title": "Flotrol Bladder Support",
  "description": "Bladder support supplement.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://healthbuy.com/products/flotrol-bladder-support?bg_ref=8DfxGDgT7E",
  "editorsPick": false,
  "featured": true,
  "image": "/products/hb-flotrol.jpg"
 },
 {
  "id": "hb-provillus",
  "brand": "Provillus",
  "title": "Provillus for Men",
  "description": "Hair support supplement for men.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://healthbuy.com/products/provillus-men-hair-support?bg_ref=8DfxGDgT7E",
  "editorsPick": false,
  "featured": true,
  "image": "/products/hb-provillus.jpg"
 },
 {
  "id": "cb-prodentim",
  "brand": "ProDentim",
  "title": "ProDentim",
  "description": "Oral health probiotic candy.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://crislos411.prodentim.hop.clickbank.net",
  "editorsPick": false,
  "image": "/products/cb-prodentim.jpg",
  "featured": true
 },
 {
  "id": "cb-java-burn",
  "brand": "Java Burn",
  "title": "Java Burn 2.0",
  "description": "Supplement taken with coffee.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://crislos411.javaburn.hop.clickbank.net",
  "editorsPick": false,
  "image": "/products/cb-java-burn.jpg",
  "featured": true
 },
 {
  "id": "cb-gluco6",
  "brand": "Gluco6",
  "title": "Gluco6",
  "description": "Blood sugar support supplement.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://crislos411.gluco6.hop.clickbank.net",
  "editorsPick": false,
  "image": "/products/cb-gluco6.jpg",
  "featured": true
 },
 {
  "id": "cb-metabo-drops",
  "brand": "Metabo Drops",
  "title": "Metabo Drops",
  "description": "Liquid supplement drops.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://crislos411.metabodrop.hop.clickbank.net",
  "editorsPick": false,
  "featured": true
 },
 {
  "id": "cb-finessa",
  "brand": "Finessa",
  "title": "Finessa",
  "description": "Digestive health support powder.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://crislos411.finessa.hop.clickbank.net",
  "editorsPick": false,
  "image": "/products/cb-finessa.jpg",
  "featured": true
 },
 {
  "id": "cb-ikaria-juice",
  "brand": "Ikaria",
  "title": "Ikaria Lean Belly Juice",
  "description": "Superfood drink mix.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://crislos411.lbjuice.hop.clickbank.net",
  "editorsPick": false,
  "image": "/products/cb-ikaria-juice.jpg",
  "featured": true
 },
 {
  "id": "cb-joint-genesis",
  "brand": "BIODYNAMIX",
  "title": "Joint Genesis",
  "description": "Joint support supplement capsules.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://crislos411.jointgen.hop.clickbank.net",
  "editorsPick": false,
  "image": "/products/cb-joint-genesis.jpg",
  "featured": true
 },
 {
  "id": "cb-phytomem-one",
  "brand": "Phytomem",
  "title": "Phytomem One",
  "description": "Memory and focus support supplement.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://crislos411.phytomem.hop.clickbank.net",
  "editorsPick": false,
  "image": "/products/cb-phytomem-one.jpg",
  "featured": true
 },
 {
  "id": "cb-brain-song",
  "brand": "The Brain Song",
  "title": "The Brain Song",
  "description": "Audio listening program.",
  "category": "Gifts & Self-care",
  "affiliateLink": "https://crislos411.brainsongx.hop.clickbank.net",
  "editorsPick": false,
  "image": "/products/cb-brain-song.jpg",
  "featured": true
 },
 {
  "id": "cb-memory-wave",
  "brand": "The Memory Wave",
  "title": "The Memory Wave",
  "description": "Audio listening program.",
  "category": "Gifts & Self-care",
  "affiliateLink": "https://crislos411.memoryw.hop.clickbank.net",
  "editorsPick": false,
  "image": "/products/cb-memory-wave.jpg",
  "featured": true
 },
 {
  "id": "cb-neura",
  "brand": "Neura",
  "title": "Neura",
  "description": "Memory and clarity support supplement.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://crislos411.neurasupp.hop.clickbank.net",
  "editorsPick": false,
  "image": "/products/cb-neura.jpg",
  "featured": true
 },
 {
  "id": "cb-neuroprime",
  "brand": "NeuroPrime",
  "title": "NeuroPrime",
  "description": "Brain support supplement drops.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://crislos411.neuroprime.hop.clickbank.net",
  "editorsPick": false,
  "image": "/products/cb-neuroprime.jpg",
  "featured": true
 },
 {
  "id": "cb-pineal-guardian-x",
  "brand": "Pineal Guardian",
  "title": "Pineal Guardian X",
  "description": "Dietary supplement drops.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://crislos411.pgrdnvip.hop.clickbank.net",
  "editorsPick": false,
  "image": "/products/cb-pineal-guardian-x.jpg",
  "featured": true
 },
 {
  "id": "cb-audifort",
  "brand": "Audifort",
  "title": "Audifort",
  "description": "Hearing support supplement drops.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://crislos411.audifort.hop.clickbank.net",
  "editorsPick": false,
  "image": "/products/cb-audifort.jpg",
  "featured": true
 },
 {
  "id": "cb-igenics",
  "brand": "iGenics",
  "title": "iGenics",
  "description": "Vision support supplement.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://crislos411.sciencegen.hop.clickbank.net",
  "editorsPick": false,
  "image": "/products/cb-igenics.jpg",
  "featured": true
 },
 {
  "id": "cb-visiflora",
  "brand": "VisiFlora",
  "title": "VisiFlora",
  "description": "Vision support supplement.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://crislos411.visiflora.hop.clickbank.net",
  "editorsPick": false,
  "image": "/products/cb-visiflora.jpg",
  "featured": true
 },
 {
  "id": "cb-prostavive",
  "brand": "ProstaVive",
  "title": "ProstaVive",
  "description": "Prostate support supplement for men.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://crislos411.provive.hop.clickbank.net",
  "editorsPick": false,
  "image": "/products/cb-prostavive.jpg",
  "featured": true
 },
 {
  "id": "cb-titanflow",
  "brand": "Zenith Labs",
  "title": "TitanFlow",
  "description": "Prostate support supplement capsules for men.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "https://crislos411.titanflow.hop.clickbank.net",
  "editorsPick": false,
  "image": "/products/cb-titanflow.jpg",
  "featured": true
 },
 {
  "id": "black-beauty-sponge-egg",
  "brand": "AliExpress",
  "title": "Black Beauty Sponge Egg, 2 pcs",
  "description": "Makeup blending sponges, set of 2.",
  "category": "Makeup",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c2zaWE1R",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/black-beauty-sponge-egg.jpg"
 },
 {
  "id": "makeup-puff-sponge-set",
  "brand": "AliExpress",
  "title": "Makeup Puff Sponge Set, 10 pcs",
  "description": "Makeup puff sponges, set of 10.",
  "category": "Makeup",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c4LWRAZB",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/makeup-puff-sponge-set.jpg"
 },
 {
  "id": "waterproof-brown-mascara",
  "brand": "AliExpress",
  "title": "Waterproof Brown Mascara",
  "description": "Waterproof mascara in brown.",
  "category": "Makeup",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c3kcbKZJ",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/waterproof-brown-mascara.jpg"
 },
 {
  "id": "facial-ice-roller-gua-sha-set",
  "brand": "AliExpress",
  "title": "Facial Ice Roller and Gua Sha Set",
  "description": "Facial ice roller and gua sha tool set.",
  "category": "Skincare",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c3PowYm1",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/facial-ice-roller-gua-sha-set.jpg"
 },
 {
  "id": "electric-scalp-massage-comb",
  "brand": "AliExpress",
  "title": "Electric Scalp Massage Comb with Oil Applicator",
  "description": "Electric scalp massage comb with an oil applicator.",
  "category": "Hair & Body",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c3eZV28N",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/electric-scalp-massage-comb.jpg"
 },
 {
  "id": "kemei-km-032-trimmer",
  "brand": "Kemei",
  "title": "KM-032 Hair and Beard Trimmer",
  "description": "Hair and beard trimmer.",
  "category": "Men's Grooming",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c4cSdoqD",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/kemei-km-032-trimmer.jpg"
 },
 {
  "id": "salmon-dna-serum",
  "brand": "AliExpress",
  "title": "Salmon DNA Serum",
  "description": "Face serum.",
  "category": "Skincare",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c4P3IR3P",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/salmon-dna-serum.jpg"
 },
 {
  "id": "ovw-makeup-brush-set",
  "brand": "OVW",
  "title": "Makeup Brush Set",
  "description": "Makeup brush set.",
  "category": "Makeup",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c3STXyIt",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/ovw-makeup-brush-set.jpg"
 },
 {
  "id": "collagen-overnight-mask",
  "brand": "AliExpress",
  "title": "Collagen Overnight Mask",
  "description": "Overnight face mask.",
  "category": "Skincare",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c3xhSzKH",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/collagen-overnight-mask.jpg"
 },
 {
  "id": "lash-kit-720",
  "brand": "AliExpress",
  "title": "Eyelash Extension Kit, 720/200 pcs",
  "description": "DIY eyelash extension kit with lash bond, sealant and tweezers.",
  "category": "Makeup",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c3c2Ftyh",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/lash-kit-720.jpg"
 },
 {
  "id": "wispy-lash-clusters",
  "brand": "AliExpress",
  "title": "Wispy Lash Clusters with Spikes",
  "description": "DIY D-curve lash clusters.",
  "category": "Makeup",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c4nh1s4d",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/wispy-lash-clusters.jpg"
 },
 {
  "id": "lash-clusters-15-row",
  "brand": "AliExpress",
  "title": "15-Row Lash Clusters",
  "description": "Spiky individual lash clusters.",
  "category": "Makeup",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c4lPOk1r",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/lash-clusters-15-row.jpg"
 },
 {
  "id": "gege-bear-mascara",
  "brand": "AliExpress",
  "title": "Gege Bear Waterproof Curling Mascara",
  "description": "Waterproof curling mascara.",
  "category": "Makeup",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c3hetKPb",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/gege-bear-mascara.jpg"
 },
 {
  "id": "catkin-mascara",
  "brand": "AliExpress",
  "title": "CATKIN Volumizing Mascara",
  "description": "Waterproof volumizing and lengthening mascara.",
  "category": "Makeup",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c3NyF8zX",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/catkin-mascara.jpg"
 },
 {
  "id": "cappuvini-mascara",
  "brand": "AliExpress",
  "title": "Cappuvini Waterproof Mascara",
  "description": "Waterproof curling mascara.",
  "category": "Makeup",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c3ofz37X",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/cappuvini-mascara.jpg"
 },
 {
  "id": "qibest-silk-mascara",
  "brand": "AliExpress",
  "title": "QIBEST Silk Fiber Mascara, 2-Pack",
  "description": "Silk fiber mascara, 2 pack.",
  "category": "Makeup",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c3MBcPFf",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/qibest-silk-mascara.jpg"
 },
 {
  "id": "spicy-plumping-lip-gloss",
  "brand": "AliExpress",
  "title": "Spicy Tingle Plumping Lip Gloss",
  "description": "Plumping lip gloss.",
  "category": "Makeup",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c37gOG37",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/spicy-plumping-lip-gloss.jpg"
 },
 {
  "id": "lip-plumping-oil-essential",
  "brand": "AliExpress",
  "title": "Instant Lip Plumping Essential Oil",
  "description": "Lip plumping oil.",
  "category": "Makeup",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c3uNK4pJ",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/lip-plumping-oil-essential.jpg"
 },
 {
  "id": "clear-plumping-lip-oil",
  "brand": "AliExpress",
  "title": "Clear Plumping Lip Oil Gloss",
  "description": "Clear lip oil gloss.",
  "category": "Makeup",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c3ZgY58Z",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/clear-plumping-lip-oil.jpg"
 },
 {
  "id": "mens-hoodie-cargo-set",
  "brand": "AliExpress",
  "title": "Men's Hoodie and Cargo Pants Set",
  "description": "Men's half-zip hoodie and cargo pants, two-piece set.",
  "category": "Clothing",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c4Kop6Gl",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/mens-hoodie-cargo-set.jpg"
 },
 {
  "id": "mens-fleece-camo-tracksuit",
  "brand": "AliExpress",
  "title": "Men's Fleece-Lined Camo Tracksuit",
  "description": "Men's hooded jacket and cargo pants, fleece-lined, two-piece set.",
  "category": "Clothing",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c3PRftW5",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/mens-fleece-camo-tracksuit.jpg"
 },
 {
  "id": "mens-zip-hoodie-jogger-set",
  "brand": "AliExpress",
  "title": "Men's Full-Zip Hoodie and Jogger Set",
  "description": "Men's full-zip hoodie and cargo joggers, two-piece set.",
  "category": "Clothing",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c3dhPyJF",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/mens-zip-hoodie-jogger-set.jpg"
 },
 {
  "id": "mens-nylon-half-zip-set",
  "brand": "AliExpress",
  "title": "Men's Nylon Half-Zip and Cargo Pants Set",
  "description": "Men's nylon half-zip pullover and drawstring pants, two-piece set.",
  "category": "Clothing",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c4D6qkdn",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/mens-nylon-half-zip-set.jpg"
 },
 {
  "id": "womens-cardigan-wide-leg-set",
  "brand": "AliExpress",
  "title": "Women's Knit Cardigan and Wide-Leg Pants Set",
  "description": "Women's knit cardigan and wide-leg pants, two-piece set.",
  "category": "Clothing",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c31Y1e1r",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/womens-cardigan-wide-leg-set.jpg"
 },
 {
  "id": "womens-sweater-coat-suit",
  "brand": "AliExpress",
  "title": "Women's Sweater Coat and Wide-Leg Pants Suit",
  "description": "Women's knit sweater coat and wide-leg pants, two-piece set.",
  "category": "Clothing",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c4bSJhnr",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/womens-sweater-coat-suit.jpg"
 },
 {
  "id": "seamless-yoga-leggings",
  "brand": "AliExpress",
  "title": "Seamless High-Waist Yoga Leggings",
  "description": "Seamless high-waist leggings for women.",
  "category": "Clothing",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c3NK7EJT",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/seamless-yoga-leggings.jpg"
 },
 {
  "id": "sculpt-scrunch-leggings",
  "brand": "AliExpress",
  "title": "Sculpt Scrunch Seamless Leggings",
  "description": "Seamless scrunch leggings for women.",
  "category": "Clothing",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c3t8Z38v",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/sculpt-scrunch-leggings.jpg"
 },
 {
  "id": "ribbed-scrunch-leggings",
  "brand": "AliExpress",
  "title": "Ribbed-Band Scrunch Yoga Leggings",
  "description": "Ribbed-band scrunch leggings for women.",
  "category": "Clothing",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c4rq1ru1",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/ribbed-scrunch-leggings.jpg"
 },
 {
  "id": "histello-flare-leggings",
  "brand": "AliExpress",
  "title": "HISTELLO Flare Seamless Leggings",
  "description": "Seamless flare leggings for women.",
  "category": "Clothing",
  "affiliateLink": "https://s.click.aliexpress.com/e/_c3GWoLMh",
  "editorsPick": false,
  "group": "AliExpress picks",
  "image": "/products/histello-flare-leggings.jpg"
 },
 {
  "id": "cerave-moisturizing-cream",
  "brand": "CeraVe",
  "title": "Moisturizing Cream",
  "description": "Body and face moisturizing cream.",
  "category": "Skincare",
  "affiliateLink": "",
  "editorsPick": true
 },
 {
  "id": "braun-series-7-electric-shaver",
  "brand": "Braun",
  "title": "Series 7 Electric Shaver",
  "description": "Electric foil shaver.",
  "category": "Men's Grooming",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "olaplex-no-3-hair-perfector",
  "brand": "Olaplex",
  "title": "No. 3 Hair Perfector",
  "description": "At-home hair treatment.",
  "category": "Hair & Body",
  "affiliateLink": "",
  "editorsPick": true
 },
 {
  "id": "manduka-pro-yoga-mat",
  "brand": "Manduka",
  "title": "PRO Yoga Mat",
  "description": "Yoga mat.",
  "category": "Fitness & Movement",
  "affiliateLink": "",
  "editorsPick": true
 },
 {
  "id": "fit-simplify-resistance-loop-exercise-bands",
  "brand": "Fit Simplify",
  "title": "Resistance Loop Exercise Bands",
  "description": "Set of five loop bands.",
  "category": "Fitness & Movement",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "kong-classic-dog-toy",
  "brand": "KONG",
  "title": "Classic Dog Toy",
  "description": "Stuffable rubber chew toy.",
  "category": "Pets",
  "affiliateLink": "",
  "editorsPick": true
 },
 {
  "id": "furminator-deshedding-tool",
  "brand": "FURminator",
  "title": "deShedding Tool",
  "description": "Brush for shedding.",
  "category": "Pets",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "fujifilm-instax-mini-instant-camera",
  "brand": "Fujifilm",
  "title": "Instax Mini Instant Camera",
  "description": "Instant film camera.",
  "category": "Gifts & Self-care",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "pf-parfums-de-marly-delina",
  "brand": "Parfums de Marly",
  "title": "Delina",
  "description": "Floral eau de parfum, available as a decant sample.",
  "category": "Perfumes",
  "affiliateLink": "https://10ml.com/perfumes/parfums-de-marly-delina?ref=oussjane",
  "editorsPick": false,
  "group": "10ML",
  "image": "/products/pf-parfums-de-marly-delina.jpg"
 },
 {
  "id": "pf-amouage-love-hibiscus",
  "brand": "Amouage",
  "title": "Love Hibiscus",
  "description": "Floral eau de parfum, available as a decant sample.",
  "category": "Perfumes",
  "affiliateLink": "https://10ml.com/perfumes/amouage-love-hibiscus?ref=oussjane",
  "editorsPick": false,
  "group": "10ML",
  "image": "/products/pf-amouage-love-hibiscus.jpg"
 },
 {
  "id": "pf-tom-ford-lost-cherry",
  "brand": "Tom Ford",
  "title": "Lost Cherry",
  "description": "Cherry and almond eau de parfum, available as a decant sample.",
  "category": "Perfumes",
  "affiliateLink": "https://10ml.com/perfumes/tom-ford-lost-cherry?ref=oussjane",
  "editorsPick": false,
  "group": "10ML",
  "image": "/products/pf-tom-ford-lost-cherry.jpg"
 },
 {
  "id": "pf-tom-ford-tobacco-vanille",
  "brand": "Tom Ford",
  "title": "Tobacco Vanille",
  "description": "Tobacco and vanilla eau de parfum, available as a decant sample.",
  "category": "Perfumes",
  "affiliateLink": "https://10ml.com/perfumes/tom-ford-tobacco-vanille?ref=oussjane",
  "editorsPick": false,
  "group": "10ML",
  "image": "/products/pf-tom-ford-tobacco-vanille.jpg"
 },
 {
  "id": "pf-creed-aventus",
  "brand": "Creed",
  "title": "Aventus",
  "description": "Fruity and smoky eau de parfum, available as a decant sample.",
  "category": "Perfumes",
  "affiliateLink": "https://10ml.com/perfumes/creed-aventus?ref=oussjane",
  "editorsPick": false,
  "group": "10ML",
  "image": "/products/pf-creed-aventus.jpg"
 },
 {
  "id": "pf-dior-sauvage",
  "brand": "Dior",
  "title": "Sauvage",
  "description": "Men's fragrance, available as a decant sample.",
  "category": "Perfumes",
  "affiliateLink": "https://10ml.com/perfumes/dior-sauvage?ref=oussjane",
  "editorsPick": false,
  "group": "10ML",
  "image": "/products/pf-dior-sauvage.jpg"
 },
 {
  "id": "pf-hermes-terre-dhermes",
  "brand": "Hermès",
  "title": "Terre d'Hermès",
  "description": "Citrus and mineral fragrance, available as a decant sample.",
  "category": "Perfumes",
  "affiliateLink": "https://10ml.com/perfumes/hermes-terre-dhermes?ref=oussjane",
  "editorsPick": false,
  "group": "10ML",
  "image": "/products/pf-hermes-terre-dhermes.jpg"
 },
 {
  "id": "pf-maison-francis-kurkdjian-baccarat-rouge-540-extrait",
  "brand": "Maison Francis Kurkdjian",
  "title": "Baccarat Rouge 540 Extrait",
  "description": "Extrait de parfum, available as a decant sample.",
  "category": "Perfumes",
  "affiliateLink": "https://10ml.com/perfumes/maison-francis-kurkdjian-baccarat-rouge-540-extrait?ref=oussjane",
  "editorsPick": false,
  "group": "10ML",
  "image": "/products/pf-maison-francis-kurkdjian-baccarat-rouge-540-extrait.jpg"
 },
 {
  "id": "pf-frederic-malle-portrait-of-a-lady",
  "brand": "Frédéric Malle",
  "title": "Portrait of a Lady",
  "description": "Rose and spice eau de parfum, available as a decant sample.",
  "category": "Perfumes",
  "affiliateLink": "https://10ml.com/perfumes/frederic-malle-portrait-of-a-lady?ref=oussjane",
  "editorsPick": false,
  "group": "10ML",
  "image": "/products/pf-frederic-malle-portrait-of-a-lady.jpg"
 },
 {
  "id": "pf-giorgio-armani-stronger-with-you-intensely",
  "brand": "Giorgio Armani",
  "title": "Stronger With You Intensely",
  "description": "Men's fragrance, available as a decant sample.",
  "category": "Perfumes",
  "affiliateLink": "https://10ml.com/perfumes/giorgio-armani-stronger-with-you-intensely?ref=oussjane",
  "editorsPick": false,
  "group": "10ML",
  "image": "/products/pf-giorgio-armani-stronger-with-you-intensely.jpg"
 }
];

const PLACEHOLDERS: Record<Category, string> = {
  'Skincare': 'skincare',
  'Makeup': 'makeup',
  "Men's Grooming": 'mens-grooming',
  'Hair & Body': 'hair-body',
  'Fitness & Movement': 'fitness',
  'Healthy Eating & Supplements': 'healthy-eating',
  'Pets': 'pets',
  'Gifts & Self-care': 'gifts',
  'Clothing': 'clothing',
  'Perfumes': 'perfumes',
};

/** Real photo if set, otherwise a clean generic category placeholder. */
export function productImage(p: Product): string {
  return p.image ?? `/placeholders/${PLACEHOLDERS[p.category]}.svg`;
}

export const SECTION_ORDER: Category[] = ['Skincare', 'Makeup', 'Clothing', 'Perfumes', "Men's Grooming", 'Hair & Body', 'Healthy Eating & Supplements', 'Fitness & Movement', 'Pets', 'Gifts & Self-care'];

export function slugify(c: string): string {
  return c.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
