'use client';

import { useEffect } from 'react';

/** Hide Next's floating badge in this preview, preserving console logs and error panels. */
export function HideDevIndicator() {
  useEffect(() => {
    const styles = new Set<HTMLStyleElement>();
    const apply = () => {
      document.querySelectorAll('nextjs-portal').forEach(portal => {
        const root = portal.shadowRoot;
        if (!root || root.querySelector('[data-portfolio-dev-indicator-style]')) return;
        const style = document.createElement('style');
        style.dataset.portfolioDevIndicatorStyle = '';
        // Next 16.4 keeps the Insights badge despite devIndicators:false.
        // Scope to its indicator; the runtime/build error panel is a separate sibling.
        style.textContent = '#devtools-indicator { display: none !important; }';
        root.appendChild(style);
        styles.add(style);
      });
    };
    apply();
    const observer = new MutationObserver(apply);
    observer.observe(document.body, { childList: true });
    return () => {
      observer.disconnect();
      styles.forEach(style => style.remove());
    };
  }, []);

  return null;
}
