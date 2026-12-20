import { PRODUCTS, productImage } from '@/data/products';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import ProductCard, { ProductIcon } from '@/components/ProductCard';

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) notFound();
  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);
  const live = !!product.affiliateLink;
  const coupon = !!product.code;
  return (
    <div className="max-w-6xl mx-auto px-5 py-12">
      <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-violet hover:underline">
        <ArrowLeft className="w-4 h-4" /> Back to shop
      </Link>
      <div className="mt-8 grid gap-10 md:grid-cols-2 items-start">
        <div>
          <img src={productImage(product)} alt={product.title} className={`w-full h-[28rem] rounded-2xl bg-white ${product.image ? 'object-contain' : 'object-cover'}`} />
          {product.images && product.images.length > 1 && (
            <div className="mt-3 grid grid-cols-3 gap-3">
              {product.images.map((src, i) => (
                <img key={src} src={src} alt={`${product.title}, photo ${i + 1}`} className="w-full h-32 rounded-xl bg-white object-contain border border-sand" />
              ))}
            </div>
          )}
        </div>
        <div>
          <p className="text-xs font-medium text-sage uppercase tracking-wide">{product.category}</p>
          <p className="mt-2 text-ink/60 font-medium">{product.brand}</p>
          <h1 className="text-3xl md:text-4xl font-semibold">{product.title}</h1>
          {product.price && <p className="mt-3 text-2xl font-semibold">{product.price}</p>}
          <p className="mt-4 text-ink/75">{product.description}</p>
          {product.offer && <p className="mt-3 text-lg font-semibold text-sage">{product.offer}</p>}
          {product.code && (
            <div className="mt-4 rounded-2xl border border-dashed border-sage/60 bg-sage/5 px-5 py-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink/60">Coupon code</p>
              <p className="mt-1 font-mono text-2xl font-bold tracking-widest">{product.code}</p>
              <p className="mt-2 text-sm text-ink/70">Enter this code at the store&apos;s own checkout.</p>
              {product.countries && product.countries.length > 0 && (
                <p className="mt-1 text-sm text-ink/70">Valid in {product.countries.join(' and ')}.</p>
              )}
            </div>
          )}
          {product.shipping && <p className="mt-3 text-sm text-ink/75"><span className="font-semibold">Shipping:</span> {product.shipping}</p>}
          <div className="mt-8">
            {live ? (
              <a href={product.affiliateLink} target="_blank" rel={coupon ? 'noopener' : 'sponsored noopener'} data-oj="offer" data-pid={product.id} className="inline-block rounded-full bg-sage hover:bg-sage-dark text-white font-medium px-8 py-3.5 transition-colors">
                {coupon ? 'Go to the store' : "View offer on the seller's site"}
              </a>
            ) : (
              <span className="inline-block rounded-full bg-sand text-ink/60 font-medium px-8 py-3.5">Link coming soon</span>
            )}
            {product.category === 'Supplements' && <p className="mt-3 text-xs text-ink/60">Not medical advice, talk to your doctor before starting any supplement.</p>}
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <div className="mt-20">
          <h2 className="text-2xl font-semibold mb-6">More in {product.category}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </div>
      )}
    </div>
  );
}
