import Link from 'next/link';
import { ALIEXPRESS_GROUP, PRODUCTS, SECTION_ORDER, slugify } from '@/data/products';
import HomeCatalog from '@/components/HomeCatalog';

export default function Home() {
  const sections: { name: string; id: string; items: typeof PRODUCTS; note?: string }[] = SECTION_ORDER.map((c) => {
    const items = PRODUCTS.filter((p) => p.category === c && p.affiliateLink);
    // AliExpress and ClickBank items lead, interleaved; the rest follow in their existing order
    const ae = items.filter((p) => p.group === ALIEXPRESS_GROUP);
    const cb = items.filter((p) => p.id.startsWith('cb-'));
    const lead: typeof items = [];
    for (let i = 0; i < Math.max(ae.length, cb.length); i++) { if (ae[i]) lead.push(ae[i]); if (cb[i]) lead.push(cb[i]); }
    const sorted = [...lead, ...items.filter((p) => !lead.includes(p))];
    return { name: c, id: slugify(c), items: sorted, note: c === 'Perfumes' ? 'Perfume decants and samples from 10ML. These are affiliate links: we may earn a commission if you buy through them, at no extra cost to you.' : undefined };
  }).filter((s) => s.items.length > 0);
  const soon = PRODUCTS.filter((p) => !p.affiliateLink);
  if (soon.length) sections.push({ name: 'Coming soon', id: 'coming-soon', items: soon });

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

      <HomeCatalog sections={sections} />
      <div className="max-w-6xl mx-auto px-5 pb-16 -mt-8">
        <p className="mt-14 text-sm text-ink/60 text-center">
          Some links are affiliate links. <Link href="/disclaimer" className="underline">Affiliate disclosure</Link>
        </p>
      </div>
    </div>
  );
}
