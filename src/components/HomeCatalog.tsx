'use client';
import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { Product } from '@/data/products';
import ProductCard from '@/components/ProductCard';

type Section = { name: string; id: string; items: Product[]; note?: string };

const KEYWORDS: Record<string, string> = {
  'Skincare': 'skin face cream serum moisturizer cleanser',
  'Makeup': 'make-up cosmetics beauty lipstick eyes lips',
  "Men's Grooming": 'men man beard shave grooming',
  'Hair & Body': 'hair body shampoo care',
  'Healthy Eating & Supplements': 'supplement supplements vitamin vitamins health wellness capsules drops tablets powder',
  'Fitness & Movement': 'fitness workout gym exercise',
  'Pets': 'pet pets dog cat',
  'Gifts & Self-care': 'gift gifts self-care selfcare relax audio',
  'Clothing': 'clothes clothing outfit set leggings hoodie',
  'Home & Seasonal Decor': 'christmas holiday seasonal decor decoration bow bows velvet wreath tree ribbon',
  'Perfumes': 'perfume fragrance cologne scent decant sample eau de parfum',
};

function haystack(p: Product) {
  return `${p.title} ${p.brand} ${p.category} ${p.description} ${KEYWORDS[p.category] ?? ''}`.toLowerCase();
}

export default function HomeCatalog({ sections }: { sections: Section[] }) {
  const [q, setQ] = useState('');
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const index = useMemo(() => {
    const m = new Map<string, string>();
    sections.forEach((s) => s.items.forEach((p) => m.set(p.id, haystack(p))));
    return m;
  }, [sections]);

  const matches = (p: Product) => terms.every((t) => (index.get(p.id) ?? '').includes(t));
  const searching = terms.length > 0;
  const results = searching ? sections.flatMap((s) => s.items).filter(matches) : [];

  return (
    <div>
      <div className="max-w-6xl mx-auto px-5 -mt-7 relative z-10">
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ink/50" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search products, e.g. skin cream, hair, joint, memory"
            aria-label="Search products"
            className="w-full rounded-full bg-white border border-sand shadow-lg pl-12 pr-12 py-3.5 text-base outline-none focus:border-sage focus:ring-2 focus:ring-sage/30"
          />
          {q && (
            <button onClick={() => setQ('')} aria-label="Clear search" className="absolute right-4 top-1/2 -translate-y-1/2 text-ink/50 hover:text-ink">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {!searching && (
        <nav aria-label="Sections" className="sticky top-16 z-40 bg-white/95 backdrop-blur border-b border-sand mt-6">
          <div className="max-w-6xl mx-auto px-5 py-3 flex gap-2 overflow-x-auto whitespace-nowrap">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="rounded-full border border-sand bg-white hover:border-sage hover:text-sage px-4 py-1.5 text-sm font-medium transition-colors">
                {s.name}
              </a>
            ))}
          </div>
        </nav>
      )}

      <div className="max-w-6xl mx-auto px-5 pb-16">
        {searching ? (
          <section className="pt-10" aria-live="polite">
            <div className="flex items-end justify-between mb-5">
              <h2 className="text-2xl md:text-3xl font-semibold">Search results</h2>
              <span className="text-sm text-ink/60">{results.length} {results.length === 1 ? 'product' : 'products'}</span>
            </div>
            {results.length ? (
              <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {results.map((p) => <ProductCard key={p.id} product={p} compact />)}
              </div>
            ) : (
              <p className="text-ink/70">No products match &ldquo;{q}&rdquo;. Try a different word, like a product type or brand.</p>
            )}
          </section>
        ) : (
          sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-32 pt-12">
              <div className="flex items-end justify-between mb-5">
                <h2 className="text-2xl md:text-3xl font-semibold">{s.name}</h2>
                <span className="text-sm text-ink/60">{s.items.length}</span>
              </div>
              {s.note && <p className="-mt-2 mb-5 text-sm text-ink/60">{s.note}</p>}
              <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {s.items.map((p) => <ProductCard key={p.id} product={p} compact />)}
              </div>
            </section>
          ))
        )}
      </div>
    </div>
  );
}
