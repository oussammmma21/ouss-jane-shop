import { Metadata } from 'next';
import Link from 'next/link';
import { PRODUCTS, CATEGORIES } from '@/data/products';
import ProductCard from '@/components/ProductCard';

export const metadata: Metadata = {
  title: 'Shop | Ouss Jane Shop',
  description: 'Real products across beauty, grooming, wellness, fitness, pets and gifts.',
};

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const active = CATEGORIES.includes(category as never) ? (category as string) : 'All';
  const items = active === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === active);
  return (
    <div className="max-w-6xl mx-auto px-5 py-14">
      <h1 className="text-4xl font-semibold">Shop <span className="text-base font-normal text-ink/60">({items.length} products)</span></h1>
      <p className="mt-3 text-ink/70 max-w-2xl">Real products we like across beauty, grooming, wellness, fitness, pets and gifts. Some links are affiliate links, see our <Link href="/disclaimer" className="underline">disclosure</Link>.</p>
      <div className="mt-8 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <Link
            key={c}
            href={c === 'All' ? '/shop' : `/shop?category=${encodeURIComponent(c)}`}
            className={`rounded-full px-4 py-2 text-sm font-medium border transition-colors ${active === c ? 'bg-sage text-white border-sage' : 'bg-white border-sand hover:border-sage'}`}
          >
            {c}
          </Link>
        ))}
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
