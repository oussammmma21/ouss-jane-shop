'use client';

import { useState, type FormEvent } from 'react';
import { TRACK_URL } from '@/lib/track';
import { PRODUCTS } from '@/data/products';

type DayRow = { day: string; visitors: number; views: number; clicks: number };
type ProdRow = { pid: string; views: number; clicks: number };
type Totals = { visitors: number; views: number; clicks: number; since: string | null };
type Stats = { days: DayRow[]; products: ProdRow[]; totals: Totals };

function titleFor(pid: string): string {
  const p = PRODUCTS.find((x) => x.id === pid);
  return p ? p.title : pid;
}

function num(v: unknown): string {
  const n = Number(v);
  return Number.isFinite(n) ? String(n) : '0';
}

export default function AdminClient() {
  const [pw, setPw] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [data, setData] = useState<Stats | null>(null);

  async function unlock(e: FormEvent) {
    e.preventDefault();
    if (!pw) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch(TRACK_URL + '/stats', {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify({ pw }),
      });
      if (res.status === 401) {
        setError('Wrong password.');
        return;
      }
      if (!res.ok) {
        setError('The counter is not answering right now. Try again in a minute.');
        return;
      }
      const json = await res.json();
      if (!json || json.ok !== true) {
        setError('The counter is not answering right now. Try again in a minute.');
        return;
      }
      setData({ days: json.days || [], products: json.products || [], totals: json.totals || { visitors: 0, views: 0, clicks: 0, since: null } });
    } catch {
      setError('Could not reach the counter. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }

  if (!data) {
    return (
      <div className="max-w-md mx-auto px-5 py-20">
        <h1 className="text-2xl font-semibold">Traffic</h1>
        <p className="mt-2 text-sm text-ink/70">Enter the password to see visitors, product page views and button clicks.</p>
        <form onSubmit={unlock} className="mt-6 space-y-3">
          <input
            type="password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            placeholder="Password"
            autoComplete="current-password"
            className="w-full rounded-full bg-white border border-sand px-5 py-3 outline-none focus:border-sage focus:ring-2 focus:ring-sage/30"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-sage hover:bg-sage-dark disabled:opacity-60 text-white font-medium px-6 py-3 transition-colors"
          >
            {loading ? 'Checking...' : 'Open'}
          </button>
          {error && <p className="text-sm text-red-600">{error}</p>}
        </form>
      </div>
    );
  }

  const totals = data.totals;
  const products = [...data.products].sort((a, b) => Number(b.views) - Number(a.views));
  const since = totals.since ? `Counting since ${totals.since}` : 'No visits counted yet';

  return (
    <div className="max-w-4xl mx-auto px-5 py-14">
      <h1 className="text-3xl font-semibold">Traffic</h1>
      <p className="mt-2 text-sm text-ink/60">{since}. Days are London time.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-3xl bg-white border border-sand p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-sage">Visitors</p>
          <p className="mt-2 text-3xl font-semibold">{num(totals.visitors)}</p>
        </div>
        <div className="rounded-3xl bg-white border border-sand p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-sage">Page views</p>
          <p className="mt-2 text-3xl font-semibold">{num(totals.views)}</p>
        </div>
        <div className="rounded-3xl bg-white border border-sand p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-sage">Offer button clicks</p>
          <p className="mt-2 text-3xl font-semibold">{num(totals.clicks)}</p>
        </div>
      </div>

      <h2 className="mt-12 text-xl font-semibold">Visitors per day</h2>
      {data.days.length === 0 ? (
        <p className="mt-3 text-sm text-ink/60">Nothing counted yet.</p>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-2xl border border-sand bg-white">
          <table className="w-full text-sm">
            <thead className="bg-sand/50 text-left">
              <tr>
                <th className="px-4 py-2 font-semibold">Day</th>
                <th className="px-4 py-2 font-semibold">Visitors</th>
                <th className="px-4 py-2 font-semibold">Page views</th>
                <th className="px-4 py-2 font-semibold">Clicks</th>
              </tr>
            </thead>
            <tbody>
              {data.days.map((d) => (
                <tr key={d.day} className="border-t border-sand">
                  <td className="px-4 py-2">{d.day}</td>
                  <td className="px-4 py-2">{num(d.visitors)}</td>
                  <td className="px-4 py-2">{num(d.views)}</td>
                  <td className="px-4 py-2">{num(d.clicks)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <h2 className="mt-12 text-xl font-semibold">Product pages</h2>
      {products.length === 0 ? (
        <p className="mt-3 text-sm text-ink/60">No product page has been seen yet.</p>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-2xl border border-sand bg-white">
          <table className="w-full text-sm">
            <thead className="bg-sand/50 text-left">
              <tr>
                <th className="px-4 py-2 font-semibold">Product</th>
                <th className="px-4 py-2 font-semibold">Page views</th>
                <th className="px-4 py-2 font-semibold">Offer clicks</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.pid} className="border-t border-sand">
                  <td className="px-4 py-2">
                    <a href={`/product/${p.pid}`} className="hover:underline">{titleFor(p.pid)}</a>
                  </td>
                  <td className="px-4 py-2">{num(p.views)}</td>
                  <td className="px-4 py-2">{num(p.clicks)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="mt-10 text-xs text-ink/50">
        Counted with a small first-party counter. It does not count visitors with JavaScript or storage turned off, and it cannot see what people do after they leave for the seller&apos;s site.
      </p>
    </div>
  );
}
