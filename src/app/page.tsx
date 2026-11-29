import Link from 'next/link';
import { ArrowRight, Heart, Leaf, ShieldCheck } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '@/data/products';
import ProductCard from '@/components/ProductCard';

export default function Home() {
  const featured = PRODUCTS.filter((p) => p.featured);
  return (
    <div>
      <section className="bg-gradient-to-b from-sand/70 to-cream">
        <div className="max-w-6xl mx-auto px-5 py-20 md:py-28 text-center">
          <p className="inline-block rounded-full bg-white border border-sand px-4 py-1.5 text-xs font-medium text-sage-dark">Wellness for real life</p>
          <h1 className="mt-6 text-4xl md:text-6xl font-semibold leading-tight max-w-3xl mx-auto">
            Feel better, one small habit at a time
          </h1>
          <p className="mt-5 text-lg text-ink/70 max-w-2xl mx-auto">
            Honest picks for movement, healthy eating, better sleep and daily care, chosen for busy women who want simple routines that fit their week.
          </p>
          <div className="mt-8 flex justify-center gap-3 flex-wrap">
            <Link href="/shop" className="rounded-full bg-sage hover:bg-sage-dark text-white font-medium px-7 py-3.5 inline-flex items-center gap-2 transition-colors">
              Browse picks <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/about" className="rounded-full border border-sage text-sage-dark font-medium px-7 py-3.5 hover:bg-white transition-colors">
              About us
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 grid gap-5 md:grid-cols-3 -mt-4">
        {[
          { icon: Leaf, t: 'Simple routines', d: 'Short, realistic ideas you can start this week.' },
          { icon: Heart, t: 'Made for women 30 to 40', d: 'Picks that fit work, family and everything in between.' },
          { icon: ShieldCheck, t: 'Open about links', d: 'We say clearly when a link is an affiliate link.' },
        ].map(({ icon: I, t, d }) => (
          <div key={t} className="rounded-3xl bg-white border border-sand p-6">
            <I className="w-6 h-6 text-sage" />
            <h3 className="mt-3 font-semibold text-lg">{t}</h3>
            <p className="mt-1 text-sm text-ink/70">{d}</p>
          </div>
        ))}
      </section>

      <section id="featured" className="max-w-6xl mx-auto px-5 mt-20">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-3xl font-semibold">Featured picks</h2>
          <Link href="/shop" className="text-sm font-medium text-sage-dark hover:underline">See all</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 mt-20">
        <h2 className="text-3xl font-semibold mb-8">Browse by topic</h2>
        <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
          {CATEGORIES.slice(1).map((c) => (
            <Link key={c} href={`/shop?category=${encodeURIComponent(c)}`} className="rounded-3xl bg-sand hover:bg-blush/40 transition-colors p-6 text-center font-medium">
              {c}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
