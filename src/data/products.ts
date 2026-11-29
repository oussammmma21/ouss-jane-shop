export type Category = "Skincare" | "Makeup" | "Men's Grooming" | "Hair & Body" | "Fitness & Movement" | "Healthy Eating & Supplements" | "Pets" | "Gifts & Self-care";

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

export const CATEGORIES: ('All' | Category)[] = ['All', "Skincare", "Makeup", "Men's Grooming", "Hair & Body", "Fitness & Movement", "Healthy Eating & Supplements", "Pets", "Gifts & Self-care"];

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
  "id": "cerave-moisturizing-cream",
  "brand": "CeraVe",
  "title": "Moisturizing Cream",
  "description": "Body and face moisturizing cream.",
  "category": "Skincare",
  "affiliateLink": "",
  "editorsPick": true
 },
 {
  "id": "cerave-hydrating-facial-cleanser",
  "brand": "CeraVe",
  "title": "Hydrating Facial Cleanser",
  "description": "Gentle daily face wash.",
  "category": "Skincare",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "la-roche-posay-toleriane-double-repair-face-moisturizer",
  "brand": "La Roche-Posay",
  "title": "Toleriane Double Repair Face Moisturizer",
  "description": "Daily face moisturizer.",
  "category": "Skincare",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "the-ordinary-niacinamide-10-zinc-1",
  "brand": "The Ordinary",
  "title": "Niacinamide 10% + Zinc 1%",
  "description": "Water-based face serum.",
  "category": "Skincare",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "the-ordinary-hyaluronic-acid-2-b5",
  "brand": "The Ordinary",
  "title": "Hyaluronic Acid 2% + B5",
  "description": "Hydrating face serum.",
  "category": "Skincare",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "neutrogena-hydro-boost-water-gel",
  "brand": "Neutrogena",
  "title": "Hydro Boost Water Gel",
  "description": "Lightweight gel face moisturizer.",
  "category": "Skincare",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "eltamd-uv-clear-broad-spectrum-spf-46",
  "brand": "EltaMD",
  "title": "UV Clear Broad-Spectrum SPF 46",
  "description": "Daily facial sunscreen.",
  "category": "Skincare",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "paula-s-choice-skin-perfecting-2-bha-liquid-exfoliant",
  "brand": "Paula's Choice",
  "title": "Skin Perfecting 2% BHA Liquid Exfoliant",
  "description": "Leave-on exfoliating treatment.",
  "category": "Skincare",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "cetaphil-gentle-skin-cleanser",
  "brand": "Cetaphil",
  "title": "Gentle Skin Cleanser",
  "description": "Everyday face and body cleanser.",
  "category": "Skincare",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "maybelline-lash-sensational-mascara",
  "brand": "Maybelline",
  "title": "Lash Sensational Mascara",
  "description": "Everyday volumizing mascara.",
  "category": "Makeup",
  "affiliateLink": "",
  "editorsPick": true
 },
 {
  "id": "fenty-beauty-pro-filt-r-soft-matte-longwear-foundation",
  "brand": "Fenty Beauty",
  "title": "Pro Filt'r Soft Matte Longwear Foundation",
  "description": "Full-coverage liquid foundation.",
  "category": "Makeup",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "e-l-f-cosmetics-halo-glow-liquid-filter",
  "brand": "e.l.f. Cosmetics",
  "title": "Halo Glow Liquid Filter",
  "description": "Liquid complexion booster.",
  "category": "Makeup",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "rare-beauty-soft-pinch-liquid-blush",
  "brand": "Rare Beauty",
  "title": "Soft Pinch Liquid Blush",
  "description": "Liquid blush.",
  "category": "Makeup",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "nyx-professional-makeup-butter-gloss",
  "brand": "NYX Professional Makeup",
  "title": "Butter Gloss",
  "description": "Creamy lip gloss.",
  "category": "Makeup",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "l-or-al-paris-voluminous-lash-paradise-mascara",
  "brand": "L'Oréal Paris",
  "title": "Voluminous Lash Paradise Mascara",
  "description": "Volumizing mascara.",
  "category": "Makeup",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "charlotte-tilbury-pillow-talk-lipstick",
  "brand": "Charlotte Tilbury",
  "title": "Pillow Talk Lipstick",
  "description": "Classic nude-pink lipstick.",
  "category": "Makeup",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "urban-decay-all-nighter-setting-spray",
  "brand": "Urban Decay",
  "title": "All Nighter Setting Spray",
  "description": "Makeup setting spray.",
  "category": "Makeup",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "maybelline-fit-me-matte-poreless-foundation",
  "brand": "Maybelline",
  "title": "Fit Me Matte + Poreless Foundation",
  "description": "Drugstore liquid foundation.",
  "category": "Makeup",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "philips-norelco-oneblade-360",
  "brand": "Philips Norelco",
  "title": "OneBlade 360",
  "description": "Electric trimmer and shaver.",
  "category": "Men's Grooming",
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
  "id": "gillette-fusion5-proglide-razor",
  "brand": "Gillette",
  "title": "Fusion5 ProGlide Razor",
  "description": "Five-blade razor.",
  "category": "Men's Grooming",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "cremo-barber-grade-shave-cream",
  "brand": "Cremo",
  "title": "Barber Grade Shave Cream",
  "description": "Shave cream.",
  "category": "Men's Grooming",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "dr-squatch-pine-tar-bar-soap",
  "brand": "Dr. Squatch",
  "title": "Pine Tar Bar Soap",
  "description": "Bar soap.",
  "category": "Men's Grooming",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "old-spice-pure-sport-antiperspirant",
  "brand": "Old Spice",
  "title": "Pure Sport Antiperspirant",
  "description": "Antiperspirant and deodorant stick.",
  "category": "Men's Grooming",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "baxter-of-california-clay-pomade",
  "brand": "Baxter of California",
  "title": "Clay Pomade",
  "description": "Hair styling pomade.",
  "category": "Men's Grooming",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "wahl-elite-pro-high-performance-haircut-kit",
  "brand": "Wahl",
  "title": "Elite Pro High Performance Haircut Kit",
  "description": "Home hair clipper kit.",
  "category": "Men's Grooming",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "kiehl-s-facial-fuel-energizing-moisturizer-for-men",
  "brand": "Kiehl's",
  "title": "Facial Fuel Energizing Moisturizer for Men",
  "description": "Face moisturizer.",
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
  "id": "revlon-one-step-volumizer-hair-dryer-and-styler",
  "brand": "Revlon",
  "title": "One-Step Volumizer Hair Dryer and Styler",
  "description": "Hot-air brush and dryer.",
  "category": "Hair & Body",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "dyson-supersonic-hair-dryer",
  "brand": "Dyson",
  "title": "Supersonic Hair Dryer",
  "description": "Professional-style hair dryer.",
  "category": "Hair & Body",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "moroccanoil-moroccanoil-treatment",
  "brand": "Moroccanoil",
  "title": "Moroccanoil Treatment",
  "description": "Argan oil hair treatment.",
  "category": "Hair & Body",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "cantu-shea-butter-leave-in-conditioning-repair-cream",
  "brand": "Cantu",
  "title": "Shea Butter Leave-In Conditioning Repair Cream",
  "description": "Leave-in conditioner.",
  "category": "Hair & Body",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "native-deodorant",
  "brand": "Native",
  "title": "Deodorant",
  "description": "Everyday deodorant.",
  "category": "Hair & Body",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "bio-oil-skincare-oil",
  "brand": "Bio-Oil",
  "title": "Skincare Oil",
  "description": "Body and face skincare oil.",
  "category": "Hair & Body",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "aveeno-daily-moisturizing-lotion",
  "brand": "Aveeno",
  "title": "Daily Moisturizing Lotion",
  "description": "Everyday body lotion.",
  "category": "Hair & Body",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "dove-deep-moisture-body-wash",
  "brand": "Dove",
  "title": "Deep Moisture Body Wash",
  "description": "Moisturizing body wash.",
  "category": "Hair & Body",
  "affiliateLink": "",
  "editorsPick": false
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
  "id": "triggerpoint-grid-foam-roller",
  "brand": "TriggerPoint",
  "title": "GRID Foam Roller",
  "description": "Foam roller for stretching and recovery.",
  "category": "Fitness & Movement",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "hydro-flask-wide-mouth-water-bottle",
  "brand": "Hydro Flask",
  "title": "Wide Mouth Water Bottle",
  "description": "Insulated stainless steel bottle.",
  "category": "Fitness & Movement",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "stanley-quencher-h2-0-flowstate-tumbler",
  "brand": "Stanley",
  "title": "Quencher H2.0 FlowState Tumbler",
  "description": "Insulated tumbler with straw lid.",
  "category": "Fitness & Movement",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "therabody-theragun-mini",
  "brand": "Therabody",
  "title": "Theragun Mini",
  "description": "Portable percussive massage device.",
  "category": "Fitness & Movement",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "bowflex-selecttech-552-adjustable-dumbbells",
  "brand": "Bowflex",
  "title": "SelectTech 552 Adjustable Dumbbells",
  "description": "Adjustable dumbbell pair.",
  "category": "Fitness & Movement",
  "affiliateLink": "",
  "editorsPick": false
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
  "id": "crossrope-get-lean-set",
  "brand": "Crossrope",
  "title": "Get Lean Set",
  "description": "Weighted jump rope set.",
  "category": "Fitness & Movement",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "gaiam-essentials-yoga-block",
  "brand": "Gaiam",
  "title": "Essentials Yoga Block",
  "description": "Foam yoga block.",
  "category": "Fitness & Movement",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "trx-home2-suspension-trainer-system",
  "brand": "TRX",
  "title": "HOME2 Suspension Trainer System",
  "description": "Bodyweight suspension trainer.",
  "category": "Fitness & Movement",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "perfect-pushup-elite-push-up-handles",
  "brand": "Perfect Pushup",
  "title": "Elite Push-Up Handles",
  "description": "Rotating push-up handles.",
  "category": "Fitness & Movement",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "vital-proteins-collagen-peptides",
  "brand": "Vital Proteins",
  "title": "Collagen Peptides",
  "description": "Collagen powder.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "",
  "editorsPick": true
 },
 {
  "id": "ritual-essential-for-women-multivitamin",
  "brand": "Ritual",
  "title": "Essential for Women Multivitamin",
  "description": "Daily multivitamin.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "ag1-ag1-daily-greens-powder",
  "brand": "AG1",
  "title": "AG1 Daily Greens Powder",
  "description": "Powdered greens and supplement blend.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "garden-of-life-vitamin-code-women",
  "brand": "Garden of Life",
  "title": "Vitamin Code Women",
  "description": "Whole food multivitamin.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "nature-made-vitamin-d3",
  "brand": "Nature Made",
  "title": "Vitamin D3",
  "description": "Vitamin D supplement.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "ritual-essential-for-men-multivitamin",
  "brand": "Ritual",
  "title": "Essential for Men Multivitamin",
  "description": "Daily multivitamin.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "garden-of-life-vitamin-code-men",
  "brand": "Garden of Life",
  "title": "Vitamin Code Men",
  "description": "Whole food multivitamin.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "optimum-nutrition-micronized-creatine-powder",
  "brand": "Optimum Nutrition",
  "title": "Micronized Creatine Powder",
  "description": "Creatine supplement powder.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "optimum-nutrition-gold-standard-100-whey",
  "brand": "Optimum Nutrition",
  "title": "Gold Standard 100% Whey",
  "description": "Whey protein powder.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "orgain-organic-protein-powder",
  "brand": "Orgain",
  "title": "Organic Protein Powder",
  "description": "Plant-based protein powder.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "nutribullet-personal-blender",
  "brand": "NutriBullet",
  "title": "Personal Blender",
  "description": "Compact blender for smoothies.",
  "category": "Healthy Eating & Supplements",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "instant-pot-duo-multi-use-pressure-cooker",
  "brand": "Instant Pot",
  "title": "Duo Multi-Use Pressure Cooker",
  "description": "Electric pressure cooker.",
  "category": "Healthy Eating & Supplements",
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
  "id": "greenies-dental-treats-for-dogs",
  "brand": "Greenies",
  "title": "Dental Treats for Dogs",
  "description": "Dental chew treats.",
  "category": "Pets",
  "affiliateLink": "",
  "editorsPick": false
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
  "id": "chuckit-ultra-ball",
  "brand": "Chuckit!",
  "title": "Ultra Ball",
  "description": "Rubber fetch ball.",
  "category": "Pets",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "feliway-classic-diffuser-kit",
  "brand": "Feliway",
  "title": "Classic Diffuser Kit",
  "description": "Plug-in diffuser for cats.",
  "category": "Pets",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "blue-buffalo-life-protection-formula-dog-food",
  "brand": "Blue Buffalo",
  "title": "Life Protection Formula Dog Food",
  "description": "Dry dog food.",
  "category": "Pets",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "purina-pro-plan-adult-dog-food",
  "brand": "Purina Pro Plan",
  "title": "Adult Dog Food",
  "description": "Dry dog food.",
  "category": "Pets",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "hill-s-science-diet-adult-dry-dog-food",
  "brand": "Hill's Science Diet",
  "title": "Adult Dry Dog Food",
  "description": "Dry dog food.",
  "category": "Pets",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "litter-robot-litter-robot-4",
  "brand": "Litter-Robot",
  "title": "Litter-Robot 4",
  "description": "Automatic litter box.",
  "category": "Pets",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "slip-pure-silk-pillowcase",
  "brand": "Slip",
  "title": "Pure Silk Pillowcase",
  "description": "Silk pillowcase.",
  "category": "Gifts & Self-care",
  "affiliateLink": "",
  "editorsPick": true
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
  "id": "amazon-kindle-paperwhite",
  "brand": "Amazon",
  "title": "Kindle Paperwhite",
  "description": "E-reader.",
  "category": "Gifts & Self-care",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "ember-temperature-control-smart-mug",
  "brand": "Ember",
  "title": "Temperature Control Smart Mug",
  "description": "Heated coffee mug.",
  "category": "Gifts & Self-care",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "diptyque-baies-scented-candle",
  "brand": "Diptyque",
  "title": "Baies Scented Candle",
  "description": "Scented candle.",
  "category": "Gifts & Self-care",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "yankee-candle-large-jar-candle",
  "brand": "Yankee Candle",
  "title": "Large Jar Candle",
  "description": "Scented candle.",
  "category": "Gifts & Self-care",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "brooklinen-luxe-core-sheet-set",
  "brand": "Brooklinen",
  "title": "Luxe Core Sheet Set",
  "description": "Bed sheet set.",
  "category": "Gifts & Self-care",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "philips-sonicare-electric-toothbrush",
  "brand": "Philips",
  "title": "Sonicare Electric Toothbrush",
  "description": "Electric toothbrush.",
  "category": "Gifts & Self-care",
  "affiliateLink": "",
  "editorsPick": false
 },
 {
  "id": "lush-bath-bombs",
  "brand": "Lush",
  "title": "Bath Bombs",
  "description": "Bath bombs.",
  "category": "Gifts & Self-care",
  "affiliateLink": "",
  "editorsPick": false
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
};

/** Real photo if set, otherwise a clean generic category placeholder. */
export function productImage(p: Product): string {
  return p.image ?? `/placeholders/${PLACEHOLDERS[p.category]}.svg`;
}

export const SECTION_ORDER: Category[] = ['Skincare', 'Makeup', "Men's Grooming", 'Hair & Body', 'Healthy Eating & Supplements', 'Fitness & Movement', 'Pets', 'Gifts & Self-care'];

export function slugify(c: string): string {
  return c.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
