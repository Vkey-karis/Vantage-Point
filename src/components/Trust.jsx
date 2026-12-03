import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Target, TrendingUp, Search } from 'lucide-react';
import { REVEAL_TRANSITION, VIEWPORT_CONFIG, useHydrated } from '../lib/motionConfig';

export default function Trust() {
  const hydrated = useHydrated();
  const prefersReducedMotion = useReducedMotion();

  const pillars = [
    {
      icon: Target,
      title: 'Attract & Convert',
      description: 'Clear, easy-to-use pages that turn website visitors into WhatsApp inquiries.',
    },
    {
      icon: Search,
      title: 'Rank On Google',
      description: 'Google-friendly page structure and local search setup built in from day one.',
    },
    {
      icon: TrendingUp,
      title: 'Bring Real Inquiries',
      description: 'Focused on real phone calls, WhatsApp messages, and customer bookings.',
    },
  ];

  const hiddenInitial = hydrated
    ? prefersReducedMotion
      ? { opacity: 0 }
      : { opacity: 0, y: 24 }
    : false;

  return (
    <section className="relative bg-[#0A192F] text-white py-12 sm:py-16 border-b border-white/5 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-[#D4AF37]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 text-center">
        {/* Heading block reveals first */}
        <motion.div
          initial={hiddenInitial}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={REVEAL_TRANSITION}
        >
          <div className="inline-flex items-center gap-2 mb-5">
            <img
              src="/images/logo-white.png"
              alt="Vantage Point Digital Icon"
              loading="lazy"
              decoding="async"
              className="w-5 h-auto object-contain opacity-90"
            />
            <span className="w-4 h-[1.5px] bg-[#D4AF37]" />
            <span className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37] font-sans">
              THE VANTAGE PHILOSOPHY
            </span>
            <span className="w-4 h-[1.5px] bg-[#D4AF37]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight max-w-3xl mx-auto">
            More than just a website.
          </h2>

          <p className="mt-5 text-base sm:text-lg lg:text-xl text-gray-300 font-sans max-w-2xl mx-auto leading-relaxed">
            I look at your business from a higher vantage point. I don&apos;t just make you look good; I
            build websites designed to attract customers, rank on Google, and bring you real
            inquiries.
          </p>
        </motion.div>

        {/* Three Value Pillars with 0.1s stagger */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={hiddenInitial}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ ...REVEAL_TRANSITION, delay: prefersReducedMotion ? 0 : idx * 0.1 }}
                className="p-6 rounded-2xl bg-[#112240]/60 border border-white/5 hover:border-[#D4AF37]/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-[#0A192F] border border-[#D4AF37]/30 flex items-center justify-center mb-4 text-[#D4AF37]">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-white mb-2">{pillar.title}</h3>
                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">{pillar.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
