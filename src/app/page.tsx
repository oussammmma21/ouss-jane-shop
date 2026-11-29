import Link from 'next/link';
import { ArrowRight, Heart, Leaf, ShieldCheck } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '@/data/products';
import ProductCard from '@/components/ProductCard';

export default function Home() {
  const featured = PRODUCTS.filter((p) => p.editorsPick).slice(0, 6);
  const top = PRODUCTS.filter((p) => p.featured);
  return (
    <div>
      <section className="bg-gradient-to-br from-violet-dark via-violet to-sage text-white">
        <div className="max-w-6xl mx-auto px-5 py-20 md:py-28 text-center">
          <p className="inline-block rounded-full bg-blush text-ink px-4 py-1.5 text-xs font-bold">Wellness for real life</p>
          <h1 className="mt-6 text-4xl md:text-6xl font-semibold leading-tight max-w-3xl mx-auto">
            Look good, feel good, one small habit at a time
          </h1>
          <p className="mt-5 text-lg text-white/85 max-w-2xl mx-auto">
            Skincare, grooming, makeup, fitness, healthy eating, pets and gifts. Real products we like, picked for busy people who want simple routines that fit their week.
          </p>
          <div className="mt-8 flex justify-center gap-3 flex-wrap">
            <Link href="/shop" className="rounded-full bg-blush hover:bg-white text-ink font-bold px-7 py-3.5 inline-flex items-center gap-2 transition-colors">
              Browse picks <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/about" className="rounded-full border-2 border-white text-white font-semibold px-7 py-3.5 hover:bg-white/10 transition-colors">
              About us
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 grid gap-5 md:grid-cols-3 -mt-4">
        {[
          { icon: Leaf, t: 'Simple routines', d: 'Short, realistic ideas for her, for him, for anyone.' },
          { icon: Heart, t: 'Real products only', d: 'Well-known brands. No invented reviews, ratings or prices.' },
          { icon: ShieldCheck, t: 'Open about links', d: 'We say clearly when a link is an affiliate link.' },
        ].map(({ icon: I, t, d }) => (
          <div key={t} className="rounded-3xl bg-white border border-sand p-6">
            <I className="w-6 h-6 text-sage" />
            <h3 className="mt-3 font-semibold text-lg">{t}</h3>
            <p className="mt-1 text-sm text-ink/70">{d}</p>
          </div>
        ))}
      </section>

      <section id="top-picks" className="max-w-6xl mx-auto px-5 mt-20">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-3xl font-semibold">Featured</h2>
          <Link href="/shop" className="text-sm font-medium text-sage-dark hover:underline">See all</Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {top.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <section id="featured" className="max-w-6xl mx-auto px-5 mt-20">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-3xl font-semibold">Editor&apos;s picks</h2>
          <Link href="/shop" className="text-sm font-medium text-sage-dark hover:underline">See all</Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 mt-20">
        <h2 className="text-3xl font-semibold mb-8">Browse by topic</h2>
        <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
          {CATEGORIES.slice(1).map((c) => (
            <Link key={c} href={`/shop?category=${encodeURIComponent(c)}`} className="rounded-3xl bg-sand hover:bg-sage hover:text-white transition-colors p-6 text-center font-semibold">
              {c}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
