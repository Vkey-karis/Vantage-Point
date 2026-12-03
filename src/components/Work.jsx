import React, { useState, useRef, useCallback, forwardRef } from 'react';
import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { getRevealInitial, REVEAL_TRANSITION, VIEWPORT_CONFIG, useHydrated, useIsDesktop, useCanHover } from '../lib/motionConfig';

const ProjectCard = forwardRef(function ProjectCard({ project, idx, totalCount, hydrated, isDesktop, prefersReducedMotion, canHover }, forwardedRef) {
  const cardRef = useRef(null);
  const attachCardRef = useCallback((node) => {
    cardRef.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  }, [forwardedRef]);
  const enableParallax = isDesktop && !prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  // Subtle 30px parallax opposite to scroll (-15px to +15px) inside overflow-hidden frame
  const imageY = useTransform(scrollYProgress, [0, 1], [15, -15]);

  const hiddenInitial = getRevealInitial(hydrated, prefersReducedMotion);

  return (
    <motion.div
      ref={attachCardRef}
      layout
      initial={hiddenInitial}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ ...REVEAL_TRANSITION, delay: prefersReducedMotion ? 0 : idx * 0.1 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
    >
      <motion.a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={canHover && !prefersReducedMotion ? { y: -4 } : undefined}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
        transition={REVEAL_TRANSITION}
        className="group block rounded-3xl bg-[#112240] border border-white/10 hover:border-[#D4AF37]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] transition-all duration-300 overflow-hidden shadow-2xl hover:shadow-[0_20px_50px_rgba(10,25,47,0.7)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 lg:p-12">
          {/* Left Column: Project Info (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              {/* Top Meta Row */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
                  {project.type}
                </span>
                <span className="text-xs font-mono text-gray-400">
                  0{idx + 1} / 0{totalCount}
                </span>
              </div>

              {/* Heading */}
              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 group-hover:text-white transition-colors">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-gray-300 font-sans text-sm sm:text-base leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Project Focus Banner */}
              <div className="inline-block p-3.5 rounded-xl bg-[#0A192F] border border-[#D4AF37]/30 mb-6 w-full sm:w-auto">
                <span className="text-[11px] text-gray-400 uppercase tracking-widest block font-medium">
                  PROJECT SCOPE
                </span>
                <span className="text-base font-bold text-[#D4AF37] mt-0.5 block">
                  {project.keyResult}
                </span>
              </div>

              {/* Category Labels */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.categoryLabels.map((label) => (
                  <span
                    key={label}
                    className="text-[11px] uppercase tracking-wider px-2.5 py-1 rounded bg-[#0A192F]/70 text-gray-300 border border-white/5 font-medium"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>

            {/* Action CTA: Turns Gold on Group Hover */}
            <div className="pt-4 border-t border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-widest text-gray-300 group-hover:text-[#D4AF37] transition-colors duration-300">
                  VIEW LIVE DEMO
                </span>
                <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-[#D4AF37] transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
              </div>
              <span className="text-[11px] text-gray-400 font-mono flex items-center gap-1 group-hover:text-gray-300 transition-colors">
                <span>Concept Demo</span>
                <ExternalLink className="w-3 h-3 text-[#D4AF37]" />
              </span>
            </div>
          </div>

          {/* Right Column: Visual Frame Mockup (7 cols) */}
          <div className="lg:col-span-7 relative h-72 sm:h-96 lg:h-[430px] rounded-2xl bg-[#0A192F] border border-white/5 flex items-center justify-center p-4 sm:p-6 overflow-hidden group-hover:shadow-[0_0_35px_rgba(212,175,55,0.12)] transition-all duration-500">
            <div className="absolute inset-0 bg-radial-gradient opacity-30 pointer-events-none" />

            {/* 1. Desktop Monitor Frame Mockup */}
            {project.frameType === 'monitor' && (
              <div className="relative w-full max-w-[500px] flex flex-col items-center">
                <div className="w-full bg-[#1e293b]/90 border border-white/10 rounded-t-xl px-3 py-2 flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]/80" />
                  </div>
                  <div className="flex-1 max-w-[240px] mx-auto bg-[#0A192F]/80 rounded text-[10px] text-gray-400 px-2.5 py-0.5 text-center truncate border border-white/5 font-mono">
                    {project.urlDisplay || project.url}
                  </div>
                </div>
                <div className="w-full relative bg-[#050D1A] border-x border-b border-white/10 rounded-b-xl overflow-hidden shadow-2xl flex items-center justify-center">
                  <motion.div
                    style={enableParallax ? { y: imageY } : undefined}
                    className="w-full scale-[1.05]"
                  >
                    <img
                      src={project.image}
                      alt={project.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto max-h-[300px] object-cover filter drop-shadow-md group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.currentTarget.src = '/images/hero-monitor.png';
                      }}
                    />
                  </motion.div>
                </div>
              </div>
            )}

            {/* 2. Mobile Phone Frame Mockup */}
            {project.frameType === 'phone' && (
              <div className="relative w-[190px] sm:w-[210px] bg-[#050D1A] border-[3px] border-white/20 rounded-[32px] p-2 shadow-2xl flex flex-col items-center">
                <div className="w-16 h-3.5 bg-black rounded-full mb-2 z-10 shrink-0" />
                <div className="w-full rounded-[24px] overflow-hidden bg-black flex items-center justify-center">
                  <motion.div
                    style={enableParallax ? { y: imageY } : undefined}
                    className="w-full scale-[1.05]"
                  >
                    <img
                      src={project.image}
                      alt={project.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto max-h-[310px] object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.currentTarget.src = '/images/hero-phone.png';
                      }}
                    />
                  </motion.div>
                </div>
                <div className="w-12 h-1 bg-white/30 rounded-full mt-2 shrink-0" />
              </div>
            )}

            {/* 3. Laptop/Tablet Mockup Frame */}
            {project.frameType === 'laptop' && (
              <div className="relative w-full max-w-[460px] flex flex-col items-center">
                <div className="w-full bg-[#1e293b]/90 border border-white/10 rounded-t-xl px-3 py-2 flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]/80" />
                  </div>
                  <div className="flex-1 max-w-[220px] mx-auto bg-[#0A192F]/80 rounded text-[10px] text-gray-400 px-2.5 py-0.5 text-center truncate border border-white/5 font-mono">
                    {project.urlDisplay || project.url}
                  </div>
                </div>
                <div className="w-full bg-[#050D1A] border-x border-b border-white/10 rounded-b-xl overflow-hidden shadow-2xl flex items-center justify-center">
                  <motion.div
                    style={enableParallax ? { y: imageY } : undefined}
                    className="w-full scale-[1.05]"
                  >
                    <img
                      src={project.image}
                      alt={project.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto max-h-[290px] object-cover filter drop-shadow-md group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.currentTarget.src = '/images/hero-tablet.png';
                      }}
                    />
                  </motion.div>
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.a>
    </motion.div>
  );
});

export default function Work() {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const hydrated = useHydrated();
  const isDesktop = useIsDesktop();
  const canHover = useCanHover();
  const prefersReducedMotion = useReducedMotion();

  const projects = [
    {
      id: 'maison-etoile',
      title: 'Maison Étoile Atelier',
      type: 'Restaurant',
      url: 'https://hoteltemplate254.netlify.app/',
      image: '/images/demo-restaurant.png',
      alt: 'Maison Étoile Atelier restaurant website demo',
      categoryLabels: ['WEB DESIGN', 'DEVELOPMENT', 'WHATSAPP INTEGRATION'],
      filterCategory: 'WEB DESIGN',
      keyResult: 'Concept project: restaurant site with WhatsApp booking flow',
      description:
        'A restaurant website with an easy table booking flow, menu showcase, and fast mobile loading.',
      frameType: 'monitor',
      urlDisplay: 'hoteltemplate254.netlify.app',
    },
    {
      id: 'plugwa-signs',
      title: 'Plugwa Signs & Branding',
      type: 'Signage & Branding',
      url: 'https://plugwasigns-o58v.vercel.app/',
      image: '/images/plugwasigns.png',
      alt: 'Plugwa Signs & Branding business website',
      categoryLabels: ['WEB DESIGN', 'BRANDING', 'LEAD GENERATION'],
      filterCategory: 'WEB DESIGN',
      keyResult: 'Concept project: signage portfolio with service inquiry flow',
      description:
        'A clean business website for a Kenyan signage and branding company, showing their past work, services, and WhatsApp contact.',
      frameType: 'monitor',
      urlDisplay: 'plugwasigns-o58v.vercel.app',
    },
    {
      id: 'kinetics',
      title: 'Kinetics Haute Activewear',
      type: 'E-Commerce',
      url: 'https://e-commercedemovantage.netlify.app/',
      image: '/images/demo-kinetics.png',
      alt: 'Kinetics Haute Activewear mobile store demo',
      categoryLabels: ['E-COMMERCE', 'UI/UX', 'M-PESA INTEGRATION'],
      filterCategory: 'E-COMMERCE',
      keyResult: 'Concept project: mobile-first store with cart & checkout flow',
      description:
        'A mobile-friendly online store with easy browsing, a shopping bag, and a smooth checkout flow.',
      frameType: 'phone',
      urlDisplay: 'e-commercedemovantage.netlify.app',
    },
    {
      id: 'dyel-events',
      title: 'Dyel Events',
      type: 'Corporate / Events',
      url: 'https://dyelevents.netlify.app/',
      image: '/images/demo-dyel.png',
      alt: 'Dyel Events corporate event website demo',
      categoryLabels: ['CORPORATE', 'UI/UX', 'LEAD GENERATION'],
      filterCategory: 'CORPORATE',
      keyResult: 'Concept project: event planning site with multi-step booking form',
      description:
        'An event planning website with a filterable photo gallery and a step-by-step booking inquiry form.',
      frameType: 'laptop',
      urlDisplay: 'dyelevents.netlify.app',
    },
  ];

  const filterTabs = ['ALL', 'WEB DESIGN', 'E-COMMERCE', 'CORPORATE', 'BRANDING'].filter(
    (tab) => tab === 'ALL' || projects.some((project) =>
      project.filterCategory === tab || project.categoryLabels.includes(tab)
    )
  );

  const filteredProjects =
    activeFilter === 'ALL'
      ? projects
      : projects.filter(
          (p) => p.filterCategory === activeFilter || p.categoryLabels.includes(activeFilter)
        );

  return (
    <section id="work" className="relative bg-[#0A192F] text-white py-12 sm:py-16 border-b border-white/5 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <motion.div initial={getRevealInitial(hydrated, prefersReducedMotion)} whileInView={{ opacity: 1, y: 0 }} viewport={VIEWPORT_CONFIG} transition={REVEAL_TRANSITION} className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-6 h-[1.5px] bg-[#D4AF37]" />
              <span className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37] font-sans">
                SELECTED WORK
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Selected web design projects.
            </h2>
          </div>

          {/* Filter Pills */}
          <motion.div initial={getRevealInitial(hydrated, prefersReducedMotion)} whileInView={{ opacity: 1, y: 0 }} viewport={VIEWPORT_CONFIG} transition={{ ...REVEAL_TRANSITION, delay: prefersReducedMotion ? 0 : 0.12 }} className="flex flex-wrap gap-2">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`relative isolate px-4 py-2.5 min-h-[44px] rounded-full text-xs uppercase tracking-widest font-semibold transition-colors duration-300 ${
                  activeFilter === tab
                    ? 'text-[#0A192F] shadow-[0_0_15px_rgba(212,175,55,0.3)]'
                    : 'bg-[#112240] text-gray-300 hover:text-white border border-white/5'
                }`}
              >
                {activeFilter === tab && (
                  <motion.span
                    layoutId="work-filter-active-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-[#D4AF37]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            ))}
          </motion.div>
        </motion.div>

        {/* Project Showcase Cards */}
        <div className="space-y-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                idx={idx}
                totalCount={projects.length}
                hydrated={hydrated}
                isDesktop={isDesktop}
                prefersReducedMotion={prefersReducedMotion}
                canHover={canHover}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
