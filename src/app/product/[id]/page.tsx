import { PRODUCTS } from '@/data/products';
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
  return (
    <div className="max-w-6xl mx-auto px-5 py-12">
      <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-violet hover:underline">
        <ArrowLeft className="w-4 h-4" /> Back to shop
      </Link>
      <div className="mt-8 grid gap-10 md:grid-cols-2 items-start">
        {product.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={product.image} alt={product.title} className="w-full max-h-[28rem] rounded-2xl object-cover bg-sand" />
        ) : (
          <ProductIcon category={product.category} size="h-72" />
        )}
        <div>
          <p className="text-xs font-medium text-sage uppercase tracking-wide">{product.category}</p>
          <p className="mt-2 text-ink/60 font-medium">{product.brand}</p>
          <h1 className="text-3xl md:text-4xl font-semibold">{product.title}</h1>
          <p className="mt-4 text-ink/75">{product.description}</p>
          <div className="mt-8">
            {live ? (
              <a href={product.affiliateLink} target="_blank" rel="noopener noreferrer sponsored nofollow" className="inline-block rounded-full bg-sage hover:bg-sage-dark text-white font-medium px-8 py-3.5 transition-colors">
                View offer on the seller&apos;s site
              </a>
            ) : (
              <span className="inline-block rounded-full bg-sand text-ink/60 font-medium px-8 py-3.5">Link coming soon</span>
            )}
            {product.category === 'Healthy Eating & Supplements' && <p className="mt-3 text-xs text-ink/60">Not medical advice, talk to your doctor before starting any supplement.</p>}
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
