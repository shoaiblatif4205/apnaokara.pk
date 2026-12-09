'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

/** Counts the join (Meta Pixel "Lead") and opens the WhatsApp invite link after a moment. */
export function JoinRedirect({ href, opening, tap, button }: { href: string; opening: string; tap: string; button: string }) {
  useEffect(() => {
    window.fbq?.('track', 'Lead', { content_name: 'whatsapp_group' });
    const timer = window.setTimeout(() => {
      window.location.href = href;
    }, 900);
    return () => window.clearTimeout(timer);
  }, [href]);

  return (
    <div className="card p-8">
      <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-brand-light border-t-brand" aria-hidden="true" />
      <h1 className="text-xl font-bold">{opening}</h1>
      <p className="mt-2 text-sm text-ink-muted">{tap}</p>
      <a href={href} className="btn-primary mt-5 inline-flex" rel="noopener noreferrer">
        {button}
      </a>
    </div>
  );
}
