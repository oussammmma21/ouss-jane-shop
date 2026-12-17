'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { TRACK_URL } from '@/lib/track';

function getVid(): string {
  try {
    let v = window.localStorage.getItem('ojv');
    if (!v) {
      v = Math.random().toString(36).slice(2) + Date.now().toString(36);
      window.localStorage.setItem('ojv', v);
    }
    return v;
  } catch {
    return 'storage-blocked';
  }
}

function send(payload: { t: string; p: string; pid?: string; v: string }) {
  try {
    const body = JSON.stringify(payload);
    if (typeof navigator.sendBeacon === 'function') {
      navigator.sendBeacon(TRACK_URL + '/e', new Blob([body], { type: 'text/plain' }));
    } else {
      fetch(TRACK_URL + '/e', {
        method: 'POST',
        body,
        headers: { 'Content-Type': 'text/plain' },
        keepalive: true,
        mode: 'cors',
      });
    }
  } catch {
    // counting must never break the shop
  }
}

function productId(pathname: string): string {
  const m = pathname.match(/^\/product\/([^/?#]+)/);
  return m ? decodeURIComponent(m[1]) : '';
}

export default function Tracker() {
  const pathname = usePathname() || '/';

  useEffect(() => {
    if (!pathname || pathname.startsWith('/admin')) return;
    send({ t: 'pv', p: pathname, pid: productId(pathname), v: getVid() });
  }, [pathname]);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as Element | null;
      const el = target && target.closest ? target.closest('[data-oj="offer"]') : null;
      if (!el) return;
      const pid = el.getAttribute('data-pid') || '';
      send({ t: 'click', p: window.location.pathname, pid, v: getVid() });
    }
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return null;
}
