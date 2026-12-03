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
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-full bg-sage text-white flex items-center justify-center"><Leaf className="w-4 h-4" /></span>
          <span className="font-serif text-lg sm:text-xl font-semibold whitespace-nowrap">Ouss Jane <span className="text-sage">Shop</span></span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-sage transition-colors">{l.label}</Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
