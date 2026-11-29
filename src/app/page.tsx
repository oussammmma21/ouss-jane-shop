import Link from 'next/link';
import { PRODUCTS, SECTION_ORDER, slugify } from '@/data/products';
import ProductCard from '@/components/ProductCard';

export default function Home() {
  const sections = SECTION_ORDER.map((c) => {
    const items = PRODUCTS.filter((p) => p.category === c);
    // products with a live link first, "coming soon" last
    const sorted = [...items.filter((p) => p.affiliateLink), ...items.filter((p) => !p.affiliateLink)];
    return { name: c, id: slugify(c), items: sorted };
  }).filter((s) => s.items.length > 0);

  return (
    <div>
      <section className="bg-gradient-to-br from-violet-dark via-violet to-sage text-white">
        <div className="max-w-6xl mx-auto px-5 py-12 md:py-16 text-center">
          <h1 className="text-3xl md:text-5xl font-semibold leading-tight max-w-3xl mx-auto">Look good, feel good</h1>
          <p className="mt-3 text-white/85 max-w-2xl mx-auto">
            Skincare, makeup, grooming, supplements and more. Pick a section and tap View offer.
          </p>
        </div>
      </section>

      <nav aria-label="Sections" className="sticky top-16 z-40 bg-white/95 backdrop-blur border-b border-sand">
        <div className="max-w-6xl mx-auto px-5 py-3 flex gap-2 overflow-x-auto whitespace-nowrap">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="rounded-full border border-sand bg-white hover:border-sage hover:text-sage px-4 py-1.5 text-sm font-medium transition-colors">
              {s.name}
            </a>
          ))}
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-5 pb-16">
        {sections.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-32 pt-12">
            <div className="flex items-end justify-between mb-5">
              <h2 className="text-2xl md:text-3xl font-semibold">{s.name}</h2>
              <span className="text-sm text-ink/60">{s.items.length}</span>
            </div>
            <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {s.items.map((p) => <ProductCard key={p.id} product={p} compact />)}
            </div>
          </section>
        ))}
        <p className="mt-14 text-sm text-ink/60 text-center">
          Some links are affiliate links. <Link href="/disclaimer" className="underline">Affiliate disclosure</Link>
        </p>
      </div>
    </div>
  );
}
