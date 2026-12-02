import React from 'react';
import { motion } from 'framer-motion';
import { User, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../config/siteConfig';

const ABOUT_WHATSAPP_URL =
  `https://wa.me/${WHATSAPP_NUMBER}?text=` +
  encodeURIComponent(
    "Hi Vantage Point Digital! I'd like to learn more about working with you on a website."
  );

// [TODO: photo] — Set ABOUT_PHOTO_URL to '/images/about-photo.jpg' once you add your photo to public/images/
const ABOUT_PHOTO_URL = '';

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-[#0A192F] text-white py-24 sm:py-28 border-b border-white/5 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl bg-[#112240]/80 border border-white/10 p-8 sm:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-2xl"
        >
          {/* Photo / Placeholder */}
          <div className="md:col-span-4 flex justify-center">
            {ABOUT_PHOTO_URL ? (
              <img
                src={ABOUT_PHOTO_URL}
                alt="Founder of Vantage Point Digital"
                loading="lazy"
                decoding="async"
                className="w-48 h-48 sm:w-56 sm:h-56 rounded-2xl object-cover border-2 border-[#D4AF37]/40 shadow-xl"
              />
            ) : (
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-2xl bg-[#0A192F] border-2 border-dashed border-[#D4AF37]/40 flex flex-col items-center justify-center p-4 text-center">
                <User className="w-10 h-10 text-[#D4AF37] mb-3" />
                <span className="text-xs font-mono text-gray-300">
                  [TODO: photo]
                </span>
                <span className="text-[11px] text-gray-400 mt-1">
                  Add your headshot
                </span>
              </div>
            )}
          </div>

          {/* Bio Copy */}
          <div className="md:col-span-8 text-center md:text-left">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-5 h-[1.5px] bg-[#D4AF37]" />
              <span className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37] font-sans">
                ABOUT
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
              Behind Vantage Point Digital.
            </h2>

            <p className="text-gray-300 font-sans text-sm sm:text-base leading-relaxed mb-6">
              [TODO: 2-3 sentence bio — introduce yourself, your background, and how you help Kenyan businesses get more customers online.]
            </p>

            <a
              href={ABOUT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#D4AF37] text-[#0A192F] font-sans text-xs uppercase tracking-widest font-bold hover:bg-[#c49f2c] transition-colors shadow-lg"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
