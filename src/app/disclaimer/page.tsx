import { Metadata } from 'next';
import { ShieldCheck, Info, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Affiliate Disclosure | Ouss Jane Shop',
  description: 'Standard FTC and ClickBank affiliate disclosure for Ouss Jane Shop.',
};

export default function DisclaimerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-cyan-500/30 text-xs font-semibold text-cyan-300 shadow-md">
          <ShieldCheck className="w-4 h-4 text-cyan-400" />
          <span>Compliance & Transparency</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Affiliate Disclosure
        </h1>
        <p className="text-sm text-slate-400">
          Last updated: November 2026
        </p>
      </div>

      {/* Content Card */}
      <div className="glass-card p-8 sm:p-12 rounded-3xl border border-slate-800 space-y-8 text-slate-300 text-sm leading-relaxed">
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Info className="w-5 h-5 text-cyan-400" />
            <span>FTC & ClickBank Compliance Statement</span>
          </h2>
          <p>
            In accordance with the Federal Trade Commission (FTC) guidelines, Ouss Jane Shop is required to inform you that we have an affiliate relationship with many of the products and services reviewed, recommended, or linked to on this website.
          </p>
          <p>
            This means that when you click on certain product links ("Get Offer", "View Offer", "Buy Now") and subsequently make a purchase on the vendor's platform (such as ClickBank, Digistore24, or independent vendor sites), Ouss Jane Shop may receive a modest commission or referral fee at <strong className="text-white">no additional cost to you</strong>.
          </p>
        </div>

        <div className="space-y-4 border-t border-slate-800 pt-6">
          <h3 className="text-lg font-bold text-white">How We Select Our Products</h3>
          <p>
            Our mission is to provide high-value, thoroughly vetted digital recommendations. We only feature products and services that meet high standards of user satisfaction, reliability, and market reputation. However, you should always conduct your own independent research before making any online purchase or financial investment.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-300">Independent vendor networks with established refund policies.</p>
            </div>
            <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-300">Curated strictly based on quality, popularity, and user reviews.</p>
            </div>
          </div>
        </div>

        <div className="space-y-4 border-t border-slate-800 pt-6">
          <h3 className="text-lg font-bold text-white">Financial & Health Disclaimer</h3>
          <p>
            Some products featured on Ouss Jane Shop relate to financial investments (such as cryptocurrency or e-commerce training) or health and wellness (such as supplements and dietary plans). Ouss Jane Shop is an independent affiliate referral site and not a certified financial advisor or medical professional. Always consult with a qualified professional before making significant financial investments or health decisions.
          </p>
        </div>

        <div className="pt-6 border-t border-slate-800 flex items-center justify-between">
          <Link
            href="/"
            className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5"
          >
            ← Return to Homepage
          </Link>
          <Link
            href="/shop"
            className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-semibold text-xs hover:bg-blue-500 transition-colors"
          >
            Explore Shop Catalog
          </Link>
        </div>
      </div>
    </div>
  );
}
