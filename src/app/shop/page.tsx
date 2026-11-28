import { Metadata } from 'next';
import { Suspense } from 'react';
import ShopContent from '@/components/ShopContent';
import { PRODUCTS } from '@/data/products';
import { Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Shop All Offers | Ouss Jane Shop',
  description: 'Browse our complete catalog of vetted digital products, software tools, fitness guides, and wealth blueprints.',
};

interface ShopPageProps {
  searchParams: Promise<{ category?: string }>;
}

async function ShopInner({ searchParamsPromise }: { searchParamsPromise: Promise<{ category?: string }> }) {
  const searchParams = await searchParamsPromise;
  const initialCategory = searchParams?.category || 'All';
  return <ShopContent initialCategory={initialCategory} products={PRODUCTS} />;
}

export default function ShopPage({ searchParams }: ShopPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-cyan-500/30 text-xs font-semibold text-cyan-300 shadow-md">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>Curated Affiliate Catalog</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          All Available Offers
        </h1>
        <p className="text-sm text-slate-400">
          Discover handpicked software, courses, and wellness solutions. Click "Get Offer" to explore the official vendor page securely.
        </p>
      </div>

      <Suspense fallback={<div className="text-center text-slate-400 py-20">Loading catalog...</div>}>
        <ShopInner searchParamsPromise={searchParams} />
      </Suspense>
    </div>
  );
}
