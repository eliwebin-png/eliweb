'use client';

import React, { useEffect, useState } from 'react';
import Script from 'next/script';

function hasNonEnglishPreference(): boolean {
  try {
    const cookieMatch = document.cookie.match(/googtrans=\/(?:auto|en)\/([a-zA-Z-]+)/i);
    if (cookieMatch && cookieMatch[1].toLowerCase() !== 'en') {
      return true;
    }
    const saved = localStorage.getItem('eliweb_lang');
    return Boolean(saved && saved.toUpperCase() !== 'EN');
  } catch {
    return false;
  }
}

export default function GoogleTranslateScript() {
  const [shouldLoadScript, setShouldLoadScript] = useState(false);

  useEffect(() => {
    // Only load Google Translate widget when a translated language is active
    if (!hasNonEnglishPreference()) {
      return;
    }
    setShouldLoadScript(true);

    // Keep body at top: 0 and ensure injected select has an accessible label
    const handleDomMutations = () => {
      if (document.body.style.top && document.body.style.top !== '0px') {
        document.body.style.top = '0px';
      }
      const combo = document.querySelector('.goog-te-combo');
      if (combo && !combo.getAttribute('aria-label')) {
        combo.setAttribute('aria-label', 'Website language translator');
      }
    };

    const observer = new MutationObserver(handleDomMutations);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['style'],
      childList: true,
      subtree: true,
    });

    (window as unknown as { googleTranslateElementInit?: () => void }).googleTranslateElementInit = function () {
      const win = window as unknown as {
        google?: {
          translate?: {
            TranslateElement?: {
              new (
                options: {
                  pageLanguage: string;
                  includedLanguages: string;
                  layout?: unknown;
                  autoDisplay: boolean;
                },
                elementId: string
              ): unknown;
              InlineLayout?: { SIMPLE: unknown };
            };
          };
        };
      };

      if (win.google?.translate?.TranslateElement) {
        new win.google.translate.TranslateElement(
          {
            pageLanguage: 'en',
            includedLanguages: 'en,de,fr,es,hi',
            layout: win.google.translate.TranslateElement.InlineLayout?.SIMPLE,
            autoDisplay: false,
          },
          'google_translate_element'
        );
      }
    };

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        id="google_translate_element"
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: '-9999px',
          top: '-9999px',
          width: '1px',
          height: '1px',
          overflow: 'hidden',
          opacity: 0,
          pointerEvents: 'none',
          zIndex: -1,
        }}
      />
      {shouldLoadScript && (
        <Script
          id="google-translate-script"
          src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
          strategy="afterInteractive"
        />
      )}
    </>
  );
}
