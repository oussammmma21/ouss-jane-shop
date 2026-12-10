import Link from 'next/link';
import { Leaf } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';

const links = [
  { href: '/shop', label: 'Shop' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur border-b border-sand">
      <div className="max-w-6xl mx-auto px-3 sm:px-5 h-16 flex items-center justify-between gap-2">
        <Link href="/" className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <span className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-full bg-sage text-white flex items-center justify-center"><Leaf className="w-4 h-4" /></span>
          <span className="font-serif text-sm sm:text-xl font-semibold whitespace-nowrap max-[359px]:hidden">Ouss Jane <span className="text-sage">Shop</span></span>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-6 text-xs sm:text-sm font-medium">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-sage transition-colors">{l.label}</Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
