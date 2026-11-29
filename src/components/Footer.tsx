import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-sand bg-sand/50 mt-20">
      <div className="max-w-6xl mx-auto px-5 py-12 grid gap-8 md:grid-cols-3 text-sm">
        <div className="space-y-3">
          <p className="font-serif text-lg font-semibold">Ouss Jane Shop</p>
          <p className="text-ink/70 max-w-xs">Real beauty, grooming, wellness, fitness, pet and gift picks. Some links on this site are affiliate links.</p>
        </div>
        <div className="space-y-2">
          <p className="font-semibold">Explore</p>
          <ul className="space-y-1 text-ink/70">
            <li><Link href="/shop" className="hover:text-sage">Shop</Link></li>
            <li><Link href="/about" className="hover:text-sage">About</Link></li>
            <li><Link href="/contact" className="hover:text-sage">Contact</Link></li>
          </ul>
        </div>
        <div className="space-y-2">
          <p className="font-semibold">Legal</p>
          <ul className="space-y-1 text-ink/70">
            <li><Link href="/disclaimer" className="hover:text-sage">Affiliate disclosure</Link></li>
            <li><Link href="/privacy" className="hover:text-sage">Privacy policy</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-sand py-4 text-center text-xs text-ink/60 px-5">
        © 2026 Ouss Jane Shop. Content is for information only and is not medical advice.
      </div>
    </footer>
  );
}
