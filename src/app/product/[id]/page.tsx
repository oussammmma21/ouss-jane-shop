import { PRODUCTS } from '@/data/products';
import { notFound } from 'next/navigation';
import { Star, ShieldCheck, ExternalLink, CheckCircle, ArrowLeft, Lock } from 'lucide-react';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductDetailPage(props: ProductDetailPageProps) {
  const params = await props.params;
  const { id } = params;
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  // Related products from same category
  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Back button */}
      <div>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-cyan-400 bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Offers</span>
        </Link>
      </div>

      {/* Main Product Hero section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Image & Trust Badges */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative aspect-[16/10] w-full rounded-3xl overflow-hidden glass-card border border-slate-800 shadow-2xl">
            <img
              src={product.imageUrl}
              alt={product.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              {product.badge && (
                <span className="px-3 py-1.5 rounded-full text-xs font-bold uppercase bg-blue-600 text-white shadow-lg">
                  {product.badge}
                </span>
              )}
              {product.discountBadge && (
                <span className="px-3 py-1.5 rounded-full text-xs font-bold uppercase bg-rose-500 text-white shadow-lg animate-pulse">
                  {product.discountBadge}
                </span>
              )}
            </div>
          </div>

          {/* Guarantee Box */}
          <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Vendor Verified Guarantee</h4>
                <p className="text-xs text-slate-400">Secured through official partner checkout network.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs text-slate-300 border-t border-slate-800/80">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-cyan-400" />
                <span>Instant Access</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-cyan-400" />
                <span>Secure SSL Checkout</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-cyan-400" />
                <span>Refund Protected</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Details & CTA */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-cyan-300 bg-cyan-950/80 px-3 py-1 rounded-md border border-cyan-500/20">
                {product.category}
              </span>
              <div className="flex items-center gap-1.5 text-amber-400 text-sm font-bold">
                <Star className="w-4 h-4 fill-amber-400" />
                <span>{product.rating}</span>
                <span className="text-slate-500 text-xs">({product.reviewsCount.toLocaleString()} reviews)</span>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug">
              {product.title}
            </h1>

            <div className="flex items-baseline gap-3 pt-2">
              <span className="text-3xl font-extrabold text-white">
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="text-base text-slate-500 line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>

            <p className="text-sm text-slate-300 leading-relaxed pt-2">
              {product.description}
            </p>
          </div>

          {/* Highlights */}
          <div className="space-y-3 pt-4 border-t border-slate-800">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Key Highlights & What You Get:
            </h3>
            <ul className="space-y-2.5">
              {product.highlights.map((highlight, index) => (
                <li key={index} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                  <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Prominent CTA Button */}
          <div className="pt-6 space-y-3">
            <a
              href={product.affiliateLink}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-base py-4 px-8 rounded-2xl shadow-xl shadow-blue-600/30 hover:shadow-cyan-500/40 transition-all duration-200 cursor-pointer group scale-105"
            >
              <span>Get This Offer Now</span>
              <ExternalLink className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </a>
            <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
              <Lock className="w-3.5 h-3.5 text-cyan-400" />
              <span>You will be redirected securely to the official partner website.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Offers Section */}
      {relatedProducts.length > 0 && (
        <div className="space-y-8 pt-12 border-t border-slate-800">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-extrabold text-white">More in {product.category}</h2>
            <Link
              href={`/shop?category=${encodeURIComponent(product.category)}`}
              className="text-xs font-semibold text-cyan-400 hover:text-cyan-300"
            >
              View All Category Offers →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relProduct) => (
              <ProductCard key={relProduct.id} product={relProduct} compact={true} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
