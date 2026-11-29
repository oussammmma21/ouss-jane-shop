import { Metadata } from 'next';
export const metadata: Metadata = { title: 'Affiliate Disclosure | Ouss Jane Shop' };

export default function Disclaimer() {
  return (
    <div className="max-w-3xl mx-auto px-5 py-16 space-y-5 text-ink/80">
      <h1 className="text-4xl font-semibold text-ink">Affiliate Disclosure</h1>
      <p>Last updated: November 2026.</p>
      <p>Ouss Jane Shop is an affiliate site. When you click some links and buy from the seller, we may earn a commission. It costs you nothing extra and it helps us keep the site running.</p>
      <p>We work with seller platforms such as ClickBank and MarketHealth. We only recommend products we would be comfortable describing honestly, and we do not publish invented reviews, ratings or discounts. Prices and terms are set by the seller, so check the seller&apos;s page before you buy, including its refund policy.</p>
      <h2 className="text-2xl font-semibold text-ink pt-2">Health disclaimer</h2>
      <p>Content on this site is for information only. It is not medical advice and does not diagnose, treat or prevent any condition. Talk to a qualified health professional before you start a supplement, change your diet or begin an exercise program. Results vary from person to person.</p>
    </div>
  );
}
