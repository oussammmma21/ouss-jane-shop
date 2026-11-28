import { Metadata } from 'next';
import { Sparkles, ArrowRight, ShieldCheck, TrendingUp, Zap, Award } from 'lucide-react';
import Link from 'next/link';
import { PRODUCTS, CATEGORIES } from '@/data/products';
import ProductCard from '@/components/ProductCard';

export const metadata: Metadata = {
  title: 'Ouss Jane Shop | Curated Elite Offers',
  description: 'The premier portal for handpicked, verified high-converting digital offers.',
};

export default function Home() {
  const featuredProducts = PRODUCTS.filter((p) => p.featured);

  return (
    <div className="space-y-24 pb-20">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-32">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-blue-600/20 via-indigo-600/20 to-cyan-400/20 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-cyan-500/30 text-xs font-semibold text-cyan-300 shadow-lg shadow-cyan-500/10 animate-float">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Handpicked & Verified High-Converting Deals</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
              Unlock Premier Solutions & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-400">Exclusive Deals</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              Ouss Jane Shop brings you direct access to top-rated digital courses, software, wellness formulas, and guides — vetted for results.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                href="/shop"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white font-bold text-base shadow-xl shadow-blue-600/25 hover:shadow-cyan-500/40 hover:scale-[1.02] transition-all flex items-center justify-center gap-3 group"
              >
                <span>Explore All Deals</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="pt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
              <div className="glass-card p-4 rounded-xl border border-slate-800/80">
                <div className="flex items-center gap-2 text-cyan-400 font-bold text-lg mb-1">
                  <ShieldCheck className="w-5 h-5" />
                  <span>100% Vetted</span>
                </div>
              </div>

              <div className="glass-card p-4 rounded-xl border border-slate-800/80">
                <div className="flex items-center gap-2 text-blue-400 font-bold text-lg mb-1">
                  <TrendingUp className="w-5 h-5" />
                  <span>Top Rated</span>
                </div>
              </div>

              <div className="glass-card p-4 rounded-xl border border-slate-800/80">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-lg mb-1">
                  <Zap className="w-5 h-5" />
                  <span>Direct Access</span>
                </div>
              </div>

              <div className="glass-card p-4 rounded-xl border border-slate-800/80">
                <div className="flex items-center gap-2 text-purple-400 font-bold text-lg mb-1">
                  <Award className="w-5 h-5" />
                  <span>Curated Daily</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS SECTION */}
      <section id="featured" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="flex items-center justify-between mb-12 gap-4 border-b border-slate-800 pb-6">
          <h2 className="text-3xl font-extrabold text-white">Featured Top-Converting Offers</h2>
          <Link
            href="/shop"
            className="text-sm font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 transition-colors"
          >
            <span>View All ({PRODUCTS.length})</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-white">Explore By Niche</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.slice(1).map((cat) => (
            <Link
              key={cat}
              href={`/shop?category=${encodeURIComponent(cat)}`}
              className="group glass-card p-6 rounded-2xl border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 text-center flex flex-col items-center justify-center space-y-2"
            >
              <h3 className="font-bold text-slate-100 group-hover:text-cyan-400 transition-colors text-sm">
                {cat}
              </h3>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
