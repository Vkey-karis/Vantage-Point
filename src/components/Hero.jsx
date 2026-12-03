import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Sparkles, ShieldCheck, MessageCircle } from 'lucide-react';
import { AVAILABILITY_STATUS } from '../config/siteConfig';
import { getRevealInitial, REVEAL_TRANSITION, VIEWPORT_CONFIG, useHydrated, useIsDesktop } from '../lib/motionConfig';

const HERO_WHATSAPP_URL =
  'https://wa.me/254758850766?text=' +
  encodeURIComponent(
    "Hi Vantage Point Digital! I'd like a website that brings my business more customers."
  );

export default function Hero() {
  const heroRef = useRef(null);
  const hydrated = useHydrated();
  const isDesktop = useIsDesktop();
  const prefersReducedMotion = useReducedMotion();
  const revealInitial = getRevealInitial(hydrated, prefersReducedMotion);
  const enableParallax = isDesktop && !prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-out parallax (desktop only): monitor slowest, tablet medium, phone fastest
  const monitorY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const tabletY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.4]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen bg-[#F3F4F6] text-[#0A192F] pt-28 pb-12 lg:pt-32 lg:pb-16 flex items-center overflow-hidden"
    >
      {/* Subtle architectural background accents */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(10, 25, 47, 0.08) 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-0 w-[500px] h-[500px] bg-[#0A192F]/5 rounded-full blur-3xl pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left Column (Text & Editorial Narrative) */}
          <motion.div
            style={enableParallax ? { y: textY, opacity: textOpacity } : undefined}
            className="flex flex-col items-start"
          >
            <motion.div
              initial={revealInitial}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={REVEAL_TRANSITION}
              className="flex flex-col items-start"
            >
              {/* Small Category Label with brand logo mark */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 border border-black/5 shadow-xs mb-6">
              <img
                src="/images/logo-navy.png"
                alt="Vantage Point Digital Icon"
                className="w-4 h-auto object-contain"
              />
              <span className="text-[11px] sm:text-xs font-semibold tracking-widest uppercase text-[#0A192F]">
                WEBSITES / BRANDING / SEO
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-7xl font-bold text-[#0A192F] leading-[1.08] tracking-tight mb-6">
              Websites that bring you{' '}
              <span className="italic font-normal text-[#0A192F] relative inline-block">
                more
                <svg
                  className="absolute -bottom-2 left-0 w-full text-[#D4AF37]/60"
                  viewBox="0 0 100 12"
                  preserveAspectRatio="none"
                  height="8"
                >
                  <path
                    d="M0,8 Q50,0 100,8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{' '}
              customers.
            </h1>

            {/* Subheadline */}
            <p className="font-sans text-base sm:text-lg text-gray-600 max-w-lg leading-relaxed mb-8">
              Web design, Google ranking, and WhatsApp-ready contact built for Kenyan businesses
              that want more calls, messages, and sales.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <motion.a
                href={HERO_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#0A192F] text-white font-sans text-sm uppercase tracking-widest font-semibold hover:bg-[#112240] shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-0.5 text-center"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>Chat on WhatsApp</span>
              </motion.a>

              <a
                href="#work"
                className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white border border-[#0A192F]/20 text-[#0A192F] font-sans text-sm uppercase tracking-widest font-semibold hover:border-[#D4AF37] hover:bg-[#FAF9F6] shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5 text-center"
              >
                <span>View My Work</span>
                <ArrowUpRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200" />
              </a>
            </div>

            {/* Trust Proof Badges */}
            <div className="mt-10 pt-6 border-t border-black/10 flex flex-wrap items-center gap-4 sm:gap-10 text-xs text-gray-600 font-medium">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>Custom Built</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                <span>WhatsApp-Ready</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>{AVAILABILITY_STATUS}</span>
              </div>
            </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Device Mockups Container */}
          <div className="w-full h-[360px] sm:h-[460px] lg:h-[600px] relative flex justify-center items-center">
            {/* Ambient Backlight Glow */}
            <div className="absolute w-[80%] h-[80%] bg-gradient-to-tr from-[#D4AF37]/15 via-[#0A192F]/5 to-transparent rounded-full filter blur-2xl pointer-events-none" />

            {/* Tightly Bound Device Cluster */}
            <motion.div
              initial={revealInitial}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ ...REVEAL_TRANSITION, delay: prefersReducedMotion ? 0 : 0.16 }}
              className="relative w-full max-w-[500px] flex justify-center items-center"
            >
              {/* Tablet Mockup: medium parallax (-80px) */}
              <motion.div
                style={enableParallax ? { y: tabletY } : undefined}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.05, zIndex: 40 }}
                className="absolute top-0 left-0 z-20 w-[45%] cursor-pointer drop-shadow-2xl transition-shadow duration-300"
              >
                <div className="relative group">
                  <img
                    src="/images/hero-tablet.png"
                    alt="Website design displayed on a tablet screen"
                    decoding="async"
                    fetchPriority="high"
                    className="w-full h-auto object-contain filter drop-shadow-[0_15px_25px_rgba(10,25,47,0.25)]"
                    onError={(e) => {
                      e.currentTarget.src =
                        '/images/Navy Gold Digital Agency Website Mockup-Photoroom.png';
                    }}
                  />
                  <div className="absolute -top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <span className="px-2.5 py-0.5 bg-[#0A192F]/90 text-[#D4AF37] text-[10px] tracking-widest uppercase rounded-full border border-[#D4AF37]/40 shadow-lg whitespace-nowrap">
                      Tablet Experience
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Monitor Mockup: slowest parallax (-40px) */}
              <motion.div
                style={enableParallax ? { y: monitorY } : undefined}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03, zIndex: 35 }}
                className="relative z-10 w-[80%] cursor-pointer drop-shadow-2xl transition-shadow duration-300"
              >
                <div className="relative group">
                  <img
                    src="/images/hero-monitor.png"
                    alt="Restaurant website demo displayed on a desktop monitor"
                    decoding="async"
                    fetchPriority="high"
                    className="w-full h-auto object-contain filter drop-shadow-[0_20px_35px_rgba(10,25,47,0.2)]"
                    onError={(e) => {
                      e.currentTarget.src =
                        '/images/Elegant Restaurant Website on Desktop Monitor-Photoroom.png';
                    }}
                  />
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <span className="px-3 py-1 bg-[#0A192F]/90 text-white text-[10px] tracking-widest uppercase rounded-full border border-[#D4AF37]/40 shadow-lg whitespace-nowrap">
                      Desktop Web Design
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Phone Mockup: fastest parallax (-120px) */}
              <motion.div
                style={enableParallax ? { y: phoneY } : undefined}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.08, zIndex: 50 }}
                className="absolute bottom-0 right-0 z-30 w-[25%] cursor-pointer drop-shadow-2xl transition-shadow duration-300"
              >
                <div className="relative group">
                  <img
                    src="/images/hero-phone.png"
                    alt="Online store demo displayed on a mobile phone"
                    decoding="async"
                    fetchPriority="high"
                    className="w-full h-auto object-contain filter drop-shadow-[0_20px_30px_rgba(10,25,47,0.3)]"
                    onError={(e) => {
                      e.currentTarget.src =
                        '/images/Modern Fashion Shopping App Mockup-Photoroom.png';
                    }}
                  />
                  <div className="absolute -bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <span className="px-2.5 py-0.5 bg-[#0A192F]/90 text-[#D4AF37] text-[10px] tracking-widest uppercase rounded-full border border-[#D4AF37]/40 shadow-lg whitespace-nowrap">
                      Mobile First
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
