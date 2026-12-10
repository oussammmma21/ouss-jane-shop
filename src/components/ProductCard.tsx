import Link from 'next/link';
import { Sparkles, Palette, Scissors, Shield, Dumbbell, Apple, PawPrint, Gift, Shirt, Droplets, Home, ArrowRight } from 'lucide-react';
import { Product, Category, productImage } from '@/data/products';

const ICONS: Record<Category, typeof Sparkles> = {
  'Skincare': Sparkles,
  'Makeup': Palette,
  "Men's Grooming": Shield,
  'Hair & Body': Scissors,
  'Fitness & Movement': Dumbbell,
  'Healthy Eating & Supplements': Apple,
  'Pets': PawPrint,
  'Gifts & Self-care': Gift,
  'Clothing': Shirt,
  'Perfumes': Droplets,
  'Home & Seasonal Decor': Home,
};
const TINTS: Record<Category, string> = {
  'Skincare': 'bg-gradient-to-br from-[#22d3ee] to-[#2563eb] text-white',
  'Makeup': 'bg-gradient-to-br from-[#e879f9] to-[#6d28d9] text-white',
  "Men's Grooming": 'bg-gradient-to-br from-[#475569] to-[#1e1b4b] text-white',
  'Hair & Body': 'bg-gradient-to-br from-[#ffb347] to-[#ff5e62] text-white',
  'Fitness & Movement': 'bg-gradient-to-br from-[#14b8a6] to-[#0e7490] text-white',
  'Healthy Eating & Supplements': 'bg-gradient-to-br from-[#84cc16] to-[#15803d] text-white',
  'Pets': 'bg-gradient-to-br from-[#38bdf8] to-[#5b21b6] text-white',
  'Gifts & Self-care': 'bg-gradient-to-br from-[#a855f7] to-[#5b21b6] text-white',
  'Clothing': 'bg-gradient-to-br from-[#14b8a6] to-[#4338ca] text-white',
  'Perfumes': 'bg-gradient-to-br from-[#a855f7] to-[#0f766e] text-white',
  'Home & Seasonal Decor': 'bg-gradient-to-br from-[#ef4444] to-[#0f766e] text-white',
};

export function ProductIcon({ category, size = 'h-28' }: { category: Category; size?: string }) {
  const Icon = ICONS[category];
  return (
    <div className={`${size} w-full rounded-2xl flex items-center justify-center ${TINTS[category]}`}>
      <Icon className="w-10 h-10" strokeWidth={1.6} />
    </div>
  );
}

export default function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const live = !!product.affiliateLink;
  const imgCls = `${compact ? 'h-40' : 'h-56'} w-full rounded-2xl bg-white ${product.image ? 'object-contain' : 'object-cover'}`;
  return (
    <div className={`relative flex flex-col rounded-3xl bg-white border border-sand ${compact ? 'p-3' : 'p-4'} shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all`}>
      {product.editorsPick && !compact && (
        <span className="absolute top-6 left-6 z-10 rounded-full bg-blush text-ink text-xs font-bold px-3 py-1 shadow">Editor&apos;s pick</span>
      )}
      <Link href={`/product/${product.id}`} aria-label={product.title}>
        <img src={productImage(product)} alt={product.title} className={imgCls} />
      </Link>
      <div className={`${compact ? 'pt-3' : 'pt-4'} flex-1 flex flex-col`}>
        {!compact && <p className="text-xs font-semibold text-sage uppercase tracking-wide">{product.category}</p>}
        <p className={`${compact ? '' : 'mt-1 '}text-xs font-medium text-ink/60`}>{product.brand}</p>
        <h3 className={`${compact ? 'text-base' : 'text-lg'} font-semibold leading-snug`}>
          <Link href={`/product/${product.id}`} className="hover:text-sage">{product.title}</Link>
        </h3>
        <p className="mt-1.5 text-sm text-ink/70 flex-1">{product.description}</p>
        {product.price && <p className="mt-2 text-sm font-semibold">{product.price}</p>}
        <div className="mt-3 flex items-center justify-between gap-2">
          <Link href={`/product/${product.id}`} className="text-sm font-semibold text-violet inline-flex items-center gap-1 hover:underline">
            Details <ArrowRight className="w-4 h-4" />
          </Link>
          {live ? (
            <a href={product.affiliateLink} target="_blank" rel="sponsored noopener" className="rounded-full bg-sage hover:bg-sage-dark text-white text-sm font-semibold px-4 py-2 transition-colors">
              View offer
            </a>
          ) : (
            <span className="rounded-full bg-sand text-ink/60 text-xs font-medium px-3 py-2">Coming soon</span>
          )}
        </div>
      </div>
    </div>
  );
}
