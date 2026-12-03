import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { useLenis } from 'lenis/react';

export default function ScrollProgressBar() {
  const prefersReducedMotion = useReducedMotion();
  const lenisProgress = useMotionValue(0);
  const lenis = useLenis((instance) => lenisProgress.set(instance.progress), [lenisProgress]);
  const scaleX = useSpring(lenisProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (lenis) lenisProgress.set(lenis.progress);
  }, [lenis, lenisProgress]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-[#D4AF37] origin-left z-[60] pointer-events-none"
    />
  );
}
