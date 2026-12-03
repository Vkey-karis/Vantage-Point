import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Monitor, Search, TrendingUp, Sparkles, ArrowUpRight, Code, Zap, BarChart3, Layers, Target } from 'lucide-react';
import { getRevealInitial, REVEAL_TRANSITION, VIEWPORT_CONFIG, useHydrated, useCanHover } from '../lib/motionConfig';

export default function Services() {
  const hydrated = useHydrated();
  const prefersReducedMotion = useReducedMotion();
  const canHover = useCanHover();
  const initial = getRevealInitial(hydrated, prefersReducedMotion);
  return (
    <section id="services" className="relative bg-[#0A192F] text-white py-14 sm:py-16 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-[#112240]/40 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <motion.div initial={initial} whileInView={{ opacity: 1, y: 0 }} viewport={VIEWPORT_CONFIG} transition={REVEAL_TRANSITION} className="max-w-2xl mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-6 h-[1.5px] bg-[#D4AF37]" />
            <span className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37] font-sans">
              WHAT I DO
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            Digital solutions designed for growth.
          </h2>

          <p className="mt-5 text-gray-400 font-sans text-base sm:text-lg leading-relaxed">
            I combine clean web design with practical Google SEO and marketing to build websites
            that don&apos;t just look good—they bring in real customer inquiries.
          </p>
        </motion.div>

        {/* Bento Box Grid: Perfectly Symmetrical 6-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          {/* Top Row - Card 1: Website Design & Development (md:col-span-4 / 2/3 width) */}
          <motion.div
            initial={initial}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={REVEAL_TRANSITION}
            whileHover={canHover && !prefersReducedMotion ? { y: -4 } : undefined}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
            className="md:col-span-4 group relative p-8 sm:p-10 rounded-2xl bg-[#112240] border border-white/10 hover:border-[#D4AF37] transition-all duration-300 shadow-xl overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute -top-24 -right-24 w-60 h-60 bg-[#D4AF37]/10 rounded-full blur-2xl group-hover:bg-[#D4AF37]/20 transition-all duration-500 pointer-events-none" />

            <div>
              <div className="flex items-center justify-between mb-8">
                <div className="w-14 h-14 rounded-xl bg-[#0A192F] border border-white/10 flex items-center justify-center group-hover:border-[#D4AF37]/50 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.25)] transition-all duration-300">
                  <Monitor className="w-7 h-7 text-[#D4AF37]" />
                </div>
                <span className="text-xs uppercase tracking-widest text-[#D4AF37] px-3 py-1 rounded-full bg-[#0A192F]/80 border border-[#D4AF37]/30">
                  FLAGSHIP SERVICE
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-4 group-hover:text-white transition-colors">
                Website Design &amp; Development
              </h3>

              <p className="text-gray-300 font-sans text-base leading-relaxed max-w-xl mb-8">
                Custom, fast websites built from scratch. I build clean,
                responsive sites with smooth animations, quick load speeds,
                and reliable mobile performance.
              </p>

              {/* Feature Chips */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                <div className="flex items-center gap-2 text-xs text-gray-300 bg-[#0A192F]/60 px-3 py-2 rounded-lg border border-white/5">
                  <Code className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Custom Mobile-Friendly Code</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-300 bg-[#0A192F]/60 px-3 py-2 rounded-lg border border-white/5">
                  <Zap className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Fast Loading Pages</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-300 bg-[#0A192F]/60 px-3 py-2 rounded-lg border border-white/5">
                  <Layers className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Tailored Brand Design</span>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/5 flex items-center justify-between text-xs font-semibold tracking-wider uppercase text-gray-400 group-hover:text-[#D4AF37] transition-colors">
              <span>EXPLORE CAPABILITIES</span>
              <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </motion.div>

          {/* Top Row - Card 2: SEO & Visibility (md:col-span-2 / 1/3 width) */}
          <motion.div
            initial={initial}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ ...REVEAL_TRANSITION, delay: prefersReducedMotion ? 0 : 0.1 }}
            whileHover={canHover && !prefersReducedMotion ? { y: -4 } : undefined}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
            className="md:col-span-2 group relative p-8 sm:p-10 rounded-2xl bg-[#112240] border border-white/10 hover:border-[#D4AF37] transition-all duration-300 shadow-xl overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute -top-24 -right-24 w-44 h-44 bg-[#D4AF37]/5 rounded-full blur-2xl group-hover:bg-[#D4AF37]/15 transition-all duration-500 pointer-events-none" />

            <div>
              <div className="w-14 h-14 rounded-xl bg-[#0A192F] border border-white/10 flex items-center justify-center mb-8 group-hover:border-[#D4AF37]/50 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.25)] transition-all duration-300">
                <Search className="w-7 h-7 text-[#D4AF37]" />
              </div>

              <h3 className="font-serif text-2xl font-bold text-white mb-3">
                SEO &amp; Visibility
              </h3>

              <p className="text-gray-300 font-sans text-sm leading-relaxed mb-6">
                Technical SEO setup, structured data, and local keyword optimization so customers find your business on Google.
              </p>

              <div className="space-y-2 mb-6">
                <div className="text-xs text-gray-400 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  <span>Fast load times, tested with Lighthouse</span>
                </div>
                <div className="text-xs text-gray-400 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  <span>Clear Service &amp; Blog Pages</span>
                </div>
                <div className="text-xs text-gray-400 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  <span>Google Maps &amp; Local Search</span>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/5 flex items-center justify-between text-xs font-semibold tracking-wider uppercase text-gray-400 group-hover:text-[#D4AF37] transition-colors">
              <span>ORGANIC GROWTH</span>
              <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </motion.div>

          {/* Bottom Row - Card 3: Digital Advertising (md:col-span-3 / Exactly 1/2 width) */}
          <motion.div
            initial={initial}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ ...REVEAL_TRANSITION, delay: prefersReducedMotion ? 0 : 0.2 }}
            whileHover={canHover && !prefersReducedMotion ? { y: -4 } : undefined}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
            className="md:col-span-3 group relative p-8 sm:p-10 rounded-2xl bg-[#112240] border border-white/10 hover:border-[#D4AF37] transition-all duration-300 shadow-xl overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute -top-24 -right-24 w-44 h-44 bg-[#D4AF37]/5 rounded-full blur-2xl group-hover:bg-[#D4AF37]/15 transition-all duration-500 pointer-events-none" />

            <div>
              <div className="flex items-center justify-between mb-8">
                <div className="w-14 h-14 rounded-xl bg-[#0A192F] border border-white/10 flex items-center justify-center group-hover:border-[#D4AF37]/50 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.25)] transition-all duration-300">
                  <TrendingUp className="w-7 h-7 text-[#D4AF37]" />
                </div>
                <span className="text-xs font-mono text-gray-400">03 / 04</span>
              </div>

              <h3 className="font-serif text-2xl font-bold text-white mb-3">
                Digital Advertising &amp; PPC
              </h3>

              <p className="text-gray-300 font-sans text-sm leading-relaxed mb-6">
                Targeted Google, Facebook, and Instagram ads designed to bring you phone calls, WhatsApp messages, and store visits.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                <div className="flex items-center gap-2 text-xs text-gray-300 bg-[#0A192F]/60 px-3 py-2 rounded-lg border border-white/5">
                  <BarChart3 className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Clear Cost-Per-Lead Tracking</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-300 bg-[#0A192F]/60 px-3 py-2 rounded-lg border border-white/5">
                  <Target className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Follow-Up Retargeting Ads</span>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/5 flex items-center justify-between text-xs font-semibold tracking-wider uppercase text-gray-400 group-hover:text-[#D4AF37] transition-colors">
              <span>PAID ACQUISITION</span>
              <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </motion.div>

          {/* Bottom Row - Card 4: Brand Strategy & Editorial Identity (md:col-span-3 / Exactly 1/2 width) */}
          <motion.div
            initial={initial}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ ...REVEAL_TRANSITION, delay: prefersReducedMotion ? 0 : 0.3 }}
            whileHover={canHover && !prefersReducedMotion ? { y: -4 } : undefined}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
            className="md:col-span-3 group relative p-8 sm:p-10 rounded-2xl bg-[#112240] border border-white/10 hover:border-[#D4AF37] transition-all duration-300 shadow-xl overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute -top-24 -right-24 w-44 h-44 bg-[#D4AF37]/5 rounded-full blur-2xl group-hover:bg-[#D4AF37]/15 transition-all duration-500 pointer-events-none" />

            <div>
              <div className="flex items-center justify-between mb-8">
                <div className="w-14 h-14 rounded-xl bg-[#0A192F] border border-white/10 flex items-center justify-center group-hover:border-[#D4AF37]/50 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.25)] transition-all duration-300">
                  <Sparkles className="w-7 h-7 text-[#D4AF37]" />
                </div>
                <span className="text-xs font-mono text-gray-400">04 / 04</span>
              </div>

              <h3 className="font-serif text-2xl font-bold text-white mb-3">
                Brand Strategy &amp; Identity
              </h3>

              <p className="text-gray-300 font-sans text-sm leading-relaxed mb-6">
                I help your business stand out with a clear, trustworthy look. Complete visual identities, typography guidelines, and messaging that build customer confidence.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                <div className="flex items-center gap-2 text-xs text-gray-300 bg-[#0A192F]/60 px-3 py-2 rounded-lg border border-white/5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  <span>Clear Brand Messaging</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-300 bg-[#0A192F]/60 px-3 py-2 rounded-lg border border-white/5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  <span>Logos, Colours &amp; Brand Kit</span>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/5 flex items-center justify-between text-xs font-semibold tracking-wider uppercase text-gray-400 group-hover:text-[#D4AF37] transition-colors">
              <span>BRAND POSITIONING</span>
              <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
