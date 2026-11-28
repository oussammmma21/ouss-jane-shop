import Link from 'next/link';
import { Star, ExternalLink, ArrowRight, CheckCircle, ShieldCheck } from 'lucide-react';
import { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export default function ProductCard({ product, compact = false }: ProductCardProps) {
  return (
    <div className="group relative flex flex-col rounded-2xl glass-card overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/10 border border-slate-800/80 hover:border-blue-500/40">
      {/* Product Image & Badges */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
        <img
          src={product.imageUrl}
          alt={product.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-transparent to-transparent opacity-80" />

        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {product.badge && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase bg-blue-600/90 text-white backdrop-blur-md shadow-md">
              {product.badge}
            </span>
          )}
          {product.discountBadge && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase bg-rose-500/90 text-white backdrop-blur-md shadow-md">
              {product.discountBadge}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-2">
          <div className="flex items-center text-amber-400">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            <span className="ml-1 text-[11px] font-bold text-slate-200">{product.rating}</span>
          </div>
          <span className="text-slate-500 text-[10px]">({product.reviewsCount.toLocaleString()})</span>
          <div className="ml-auto text-[10px] text-cyan-400 font-medium px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">
            {product.category}
          </div>
        </div>

        {/* Title */}
        <h3 className="font-bold text-sm text-slate-100 group-hover:text-cyan-400 transition-colors line-clamp-1 mb-1">
          <Link href={`/product/${product.id}`}>
            {product.title}
          </Link>
        </h3>

        {/* Description */}
        <p className="text-[11px] text-slate-400 line-clamp-2 mb-3 leading-relaxed">
          {product.description}
        </p>

        {/* Key Highlights preview */}
        {!compact && product.highlights && (
          <div className="space-y-1 mb-4 border-b border-slate-800/80 pb-3">
            {product.highlights.slice(0, 2).map((item, index) => (
              <div key={index} className="flex items-center gap-1.5 text-[10px] text-slate-300">
                <CheckCircle className="w-3 h-3 text-cyan-400 shrink-0" />
                <span className="truncate">{item}</span>
              </div>
            ))}
          </div>
        )}

        {/* Price & CTA */}
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <div className="flex flex-col">
            <span className="text-lg font-extrabold text-white">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-[10px] text-slate-500 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <Link
              href={`/product/${product.id}`}
              className="p-2 rounded-lg border border-slate-700 bg-slate-800/60 hover:bg-slate-700 hover:text-cyan-400 text-slate-300 transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={product.affiliateLink}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="flex items-center gap-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-[11px] px-3 py-2 rounded-lg shadow-lg shadow-blue-600/20 transition-all cursor-pointer"
            >
              <span>Get Offer</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
