import Link from 'next/link';
import { Sparkles, ShieldCheck, Heart, ExternalLink, ArrowRight, Lock, CheckCircle2 } from 'lucide-react';
import { CATEGORIES } from '@/data/products';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#060911] text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 p-0.5 shadow-lg shadow-blue-500/25 flex items-center justify-center">
                <div className="w-full h-full bg-[#090d16] rounded-[10px] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-cyan-400" />
                </div>
              </div>
              <div>
                <span className="text-lg font-extrabold tracking-tight text-white flex items-center gap-1.5">
                  Ouss Jane <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Shop</span>
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Your premier gateway to handpicked, highly vetted digital products, top-tier software, and exclusive online courses. We connect you directly with elite offers to accelerate your success.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg w-fit border border-emerald-500/20">
              <CheckCircle2 className="w-4 h-4" />
              <span>Verified Secure Affiliate Portal</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Navigation</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-blue-500" />
                  Home
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-blue-500" />
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/#featured" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-blue-500" />
                  Featured Offers
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-blue-500" />
                  Affiliate Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Categories</h3>
            <ul className="space-y-3 text-sm">
              {CATEGORIES.slice(1).map((category) => (
                <li key={category}>
                  <Link
                    href={`/shop?category=${encodeURIComponent(category)}`}
                    className="hover:text-cyan-400 transition-colors flex items-center gap-1.5"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-blue-500" />
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Trust & Safety */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Trust & Compliance</h3>
            <div className="space-y-3 text-xs text-slate-400">
              <div className="glass-card p-3 rounded-xl border border-slate-800 space-y-1">
                <div className="flex items-center gap-1.5 text-slate-200 font-medium">
                  <Lock className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Direct Secure Redirect</span>
                </div>
                <p>Transactions are processed securely on official vendor platforms (ClickBank/Digistore24).</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Ouss Jane Shop. All rights reserved. Powered by elite affiliate recommendations.</p>
          <div className="flex items-center gap-6">
            <Link href="/disclaimer" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/disclaimer" className="hover:text-slate-300 transition-colors">
              Terms of Service
            </Link>
            <Link href="/disclaimer" className="hover:text-slate-300 transition-colors">
              FTC Disclosure
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
