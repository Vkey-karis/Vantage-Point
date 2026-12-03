import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../config/siteConfig';
import { getRevealInitial, REVEAL_TRANSITION, VIEWPORT_CONFIG, useHydrated } from '../lib/motionConfig';

const ABOUT_WHATSAPP_URL =
  `https://wa.me/${WHATSAPP_NUMBER}?text=` +
  encodeURIComponent(
    "Hi Vantage Point Digital! I'd like to discuss a website for my business."
  );

// Set to '/images/about-photo.jpg' once the founder photo is added to public/images/.
const ABOUT_PHOTO_URL = '';

export default function About() {
  const hydrated = useHydrated();
  const prefersReducedMotion = useReducedMotion();
  const initial = getRevealInitial(hydrated, prefersReducedMotion);
  return (
    <section
      id="about"
      className="relative bg-[#0A192F] text-white py-14 sm:py-16 border-b border-white/5 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <motion.div
          initial={initial}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={REVEAL_TRANSITION}
          className="rounded-3xl bg-[#112240]/80 border border-white/10 p-6 sm:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-2xl"
        >
          {ABOUT_PHOTO_URL && (
            <div className="md:col-span-4 flex justify-center">
              <img
                src={ABOUT_PHOTO_URL}
                alt="Victor, founder of Vantage Point Digital"
                loading="lazy"
                decoding="async"
                className="w-48 h-48 sm:w-56 sm:h-56 rounded-2xl object-cover border-2 border-[#D4AF37]/40 shadow-xl"
              />
            </div>
          )}

          {/* Bio Copy */}
          <div
            className={`${ABOUT_PHOTO_URL ? 'md:col-span-8 text-center md:text-left' : 'md:col-span-12 text-center'} max-w-3xl mx-auto`}
          >
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-5 h-[1.5px] bg-[#D4AF37]" />
              <span className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37] font-sans">
                ABOUT
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
              Meet the founder
            </h2>

            <p className="text-gray-300 font-sans text-sm sm:text-base leading-relaxed mb-6">
              Hi, I'm Victor, the founder of Vantage Point Digital, based in Nairobi. I studied Computer Science at Meru University of Science and Technology, and I've built my skills in modern web development, using tools like Next.js and React, along with the technical SEO that helps a site get found.
            </p>

            <p className="text-gray-300 font-sans text-sm sm:text-base leading-relaxed mb-6">
              I started Vantage Point because many great Kenyan businesses are still hard to find online, or have websites that don't reflect how good they really are. I want to change that. I build websites that look professional, load quickly and make it easy for customers to reach you, and I improve existing sites the same way. Every project gets my personal attention, because your business matters to me.
            </p>

            <motion.a
              href={ABOUT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#D4AF37] text-[#0A192F] font-sans text-xs uppercase tracking-widest font-bold hover:bg-[#c49f2c] transition-colors shadow-lg"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
