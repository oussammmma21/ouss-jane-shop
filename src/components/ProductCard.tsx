import Link from 'next/link';
import { Dumbbell, Apple, Moon, Pill, ArrowRight } from 'lucide-react';
import { Product, Category } from '@/data/products';

const ICONS: Record<Category, typeof Dumbbell> = {
  'Fitness & Movement': Dumbbell,
  'Healthy Eating': Apple,
  'Sleep & Stress': Moon,
  'Supplements & Daily Care': Pill,
};
const TINTS: Record<Category, string> = {
  'Fitness & Movement': 'bg-[#dbe8df] text-sage-dark',
  'Healthy Eating': 'bg-[#f6dfd6] text-[#a8553e]',
  'Sleep & Stress': 'bg-[#e3e0f0] text-[#5b5490]',
  'Supplements & Daily Care': 'bg-[#f3e8c9] text-[#8a6a14]',
};

export function ProductIcon({ category, size = 'h-28' }: { category: Category; size?: string }) {
  const Icon = ICONS[category];
  return (
    <div className={`${size} w-full rounded-2xl flex items-center justify-center ${TINTS[category]}`}>
      <Icon className="w-10 h-10" strokeWidth={1.5} />
    </div>
  );
}

export default function ProductCard({ product }: { product: Product }) {
  const live = !!product.affiliateLink;
  return (
    <div className="flex flex-col rounded-3xl bg-white border border-sand p-4 shadow-sm hover:shadow-md transition-shadow">
      <ProductIcon category={product.category} />
      <div className="pt-4 flex-1 flex flex-col">
        <p className="text-xs font-medium text-sage uppercase tracking-wide">{product.category}</p>
        <h3 className="mt-1 text-lg font-semibold leading-snug">
          <Link href={`/product/${product.id}`} className="hover:text-sage">{product.title}</Link>
        </h3>
        <p className="mt-2 text-sm text-ink/70 flex-1">{product.description}</p>
        <div className="mt-4 flex items-center justify-between gap-2">
          <Link href={`/product/${product.id}`} className="text-sm font-medium text-sage-dark inline-flex items-center gap-1 hover:underline">
            Details <ArrowRight className="w-4 h-4" />
          </Link>
          {live ? (
            <a href={product.affiliateLink} target="_blank" rel="noopener noreferrer sponsored nofollow" className="rounded-full bg-sage hover:bg-sage-dark text-white text-sm font-medium px-4 py-2 transition-colors">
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
