import React, { useEffect } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import { useReducedMotion } from 'framer-motion';

const HEADER_OFFSET = -80;

function AnchorScrollHandler() {
  const lenis = useLenis();

  useEffect(() => {
    const handleClick = (e) => {
      const anchor = e.target.closest('a[href]');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href) return;

      // Handle '#id' or '/#id' when on homepage
      let hash = null;
      if (href.startsWith('#') && href.length > 1) {
        hash = href;
      } else if (href.startsWith('/#') && window.location.pathname === '/') {
        hash = href.slice(1);
      }

      if (!hash) return;

      const target = document.querySelector(hash);
      if (!target) return;

      e.preventDefault();

      if (hash === '#top') {
        if (lenis) {
          lenis.scrollTo(0);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      if (lenis) {
        lenis.scrollTo(target, { offset: HEADER_OFFSET });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [lenis]);

  return null;
}

export default function SmoothScroll({ children }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.075,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 0.9,
      }}
    >
      <AnchorScrollHandler />
      {children}
    </ReactLenis>
  );
}
