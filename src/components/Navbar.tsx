import Link from 'next/link';
import { Sparkles, ShoppingBag, ShieldCheck, Flame, Compass, ExternalLink } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 glass-card border-b border-slate-800/80 bg-[#090d16]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-emerald-600 via-amber-500 to-rose-400 p-1 shadow-lg shadow-emerald-500/25 group-hover:scale-105 transition-transform duration-300 flex items-center justify-center">
            <svg className="w-5 h-5 text-[#090d16]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight text-white flex items-center gap-1.5">
              Ouss Jane <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-amber-400 to-rose-300">Shop</span>
            </span>
            <span className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold block -mt-1">
              Curated Elite Offers
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/"
            className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors flex items-center gap-1.5"
          >
            <Compass className="w-4 h-4 text-blue-400" />
            Home
          </Link>
          <Link
            href="/shop"
            className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors flex items-center gap-1.5"
          >
            <ShoppingBag className="w-4 h-4 text-blue-400" />
            All Offers
          </Link>
          <Link
            href="/#featured"
            className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors flex items-center gap-1.5"
          >
            <Flame className="w-4 h-4 text-orange-400" />
            Featured
          </Link>
          <Link
            href="/disclaimer"
            className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors flex items-center gap-1.5"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Disclaimer
          </Link>
        </nav>

        {/* Action Button */}
        <div className="flex items-center gap-4">
          <Link
            href="/shop"
            className="relative group overflow-hidden rounded-xl p-px font-semibold text-xs sm:text-sm"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400 group-hover:opacity-90 transition-opacity"></span>
            <span className="relative px-5 py-2.5 bg-[#090d16] rounded-[11px] text-white flex items-center gap-2 group-hover:bg-transparent transition-colors">
              <span>Browse Shop</span>
              <ExternalLink className="w-3.5 h-3.5 text-cyan-400 group-hover:text-white transition-colors" />
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
