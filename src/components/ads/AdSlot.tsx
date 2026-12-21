'use client';

import { useEffect, useRef } from 'react';
import { ADSENSE_CLIENT, ADSENSE_SLOT_FOOTER } from '@/config/ads';

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

/**
 * Fixed, UX-safe display ad slot rendered above the footer on every page.
 * It never sits between upload / process / download controls, reserves its
 * height up front so the page does not jump when the ad loads, and renders
 * nothing until a slot ID is configured in src/config/ads.ts.
 */
export function AdSlot() {
  const pushed = useRef(false);

  useEffect(() => {
    if (!ADSENSE_SLOT_FOOTER || pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense not ready yet; Auto ads code in the head will retry on load.
    }
  }, []);

  if (!ADSENSE_SLOT_FOOTER) return null;

  return (
    <div className="w-full" aria-label="Advertisement">
      <div className="container mx-auto px-4 pb-10">
        <div className="mx-auto max-w-4xl">
          <div className="mb-1 text-center text-[11px] uppercase tracking-wider text-[hsl(var(--color-muted-foreground))]">
            广告
          </div>
          <div className="min-h-[90px] md:min-h-[120px]">
            <ins
              className="adsbygoogle"
              style={{ display: 'block' }}
              data-ad-client={ADSENSE_CLIENT}
              data-ad-slot={ADSENSE_SLOT_FOOTER}
              data-ad-format="auto"
              data-full-width-responsive="true"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
