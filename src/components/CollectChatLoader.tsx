'use client';

import { useEffect } from 'react';

const COLLECT_CHAT_ID = '6ae622526b71bfd0484cb359';
const COLLECT_CHAT_SRC = 'https://collectcdn.com/launcher.js';

/**
 * Defers loading Collect.chat until first user interaction or idle fallback
 * so third-party widget JS does not block initial page load or paint.
 */
export default function CollectChatLoader() {
  useEffect(() => {
    let loaded = false;
    const events: Array<keyof WindowEventMap> = ['pointerdown', 'keydown', 'scroll', 'touchstart'];

    const loadWidget = () => {
      if (loaded) return;
      loaded = true;
      events.forEach((evt) => window.removeEventListener(evt, loadWidget));
      clearTimeout(fallbackTimer);

      if (document.querySelector(`script[src="${COLLECT_CHAT_SRC}"]`)) return;

      (window as unknown as { CollectId?: string }).CollectId = COLLECT_CHAT_ID;
      const script = document.createElement('script');
      script.type = 'text/javascript';
      script.async = true;
      script.src = COLLECT_CHAT_SRC;
      document.head.appendChild(script);
    };

    events.forEach((evt) => window.addEventListener(evt, loadWidget, { passive: true, once: true }));
    const fallbackTimer = setTimeout(loadWidget, 6500);

    return () => {
      clearTimeout(fallbackTimer);
      events.forEach((evt) => window.removeEventListener(evt, loadWidget));
    };
  }, []);

  return null;
}
