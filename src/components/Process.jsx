import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Compass, Palette, Rocket } from 'lucide-react';
import { REVEAL_TRANSITION, VIEWPORT_CONFIG, useHydrated } from '../lib/motionConfig';

export default function Process() {
  const hydrated = useHydrated();
  const prefersReducedMotion = useReducedMotion();

  const steps = [
    {
      step: '01',
      title: 'Planning & Research',
      subtitle: 'Clear Plan',
      description:
        'I study your market, customer habits, and competitors to build a clear website plan focused on bringing you inquiries.',
      icon: Compass,
    },
    {
      step: '02',
      title: 'Custom Build & Smooth Motion',
      subtitle: 'Careful Execution',
      description:
        'I build your website with React, Framer Motion animations, and custom Tailwind styling. No templates, no generic code.',
      icon: Palette,
    },
    {
      step: '03',
      title: 'Launch, Technical SEO Setup & Support',
      subtitle: 'Launch & Ongoing Support',
      description:
        'I check your site speed and Google setup before launch, then stay available for 30-90 days of support.',
      icon: Rocket,
    },
  ];

  const hiddenInitial = hydrated
    ? prefersReducedMotion
      ? { opacity: 0 }
      : { opacity: 0, y: 24 }
    : false;

  return (
    <section id="process" className="relative bg-[#0A192F] text-white py-12 sm:py-16 border-b border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 mb-4 justify-center">
            <span className="w-5 h-[1.5px] bg-[#D4AF37]" />
            <span className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37] font-sans">
              HOW IT WORKS
            </span>
            <span className="w-5 h-[1.5px] bg-[#D4AF37]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            How I take your website from idea to launch.
          </h2>

          <p className="mt-4 text-gray-300 font-sans text-base sm:text-lg">
            A simple three-step process to get your business online fast and bring in customers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            const cardDelay = prefersReducedMotion ? 0 : idx * 0.15;
            const numberDelay = prefersReducedMotion ? 0 : idx * 0.15 + 0.15;

            return (
              <motion.div
                key={item.step}
                initial={hiddenInitial}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ ...REVEAL_TRANSITION, delay: cardDelay }}
                className="relative p-8 sm:p-10 rounded-2xl bg-[#112240] border border-white/10 hover:border-[#D4AF37] transition-colors duration-300 shadow-xl group"
              >
                {/* Step indicator */}
                <div className="flex items-center justify-between mb-8">
                  <div className="w-12 h-12 rounded-xl bg-[#0A192F] border border-white/10 flex items-center justify-center text-[#D4AF37] group-hover:border-[#D4AF37]/50 transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <motion.span
                    initial={hydrated ? { opacity: 0 } : false}
                    whileInView={{ opacity: 1 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{ duration: 0.4, ease: 'easeOut', delay: numberDelay }}
                    className="font-serif text-3xl font-bold text-white/25 group-hover:text-[#D4AF37]/60 transition-colors"
                  >
                    {item.step}
                  </motion.span>
                </div>

                <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold block mb-2">
                  {item.subtitle}
                </span>

                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mb-4">
                  {item.title}
                </h3>

                <p className="text-gray-300 font-sans text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
