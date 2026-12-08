import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, X, MessageCircle, ArrowRight } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../config/siteConfig';

const FESTIVE_WHATSAPP_URL =
  `https://wa.me/${WHATSAPP_NUMBER}?text=` +
  encodeURIComponent(
    "Hi Vantage Point Digital! I'd like to grab the Festive Season Offer (websites from as low as KSh 15,000)."
  );

export function FestiveStickyBar({ visible, onReopen }) {
  if (!visible) return null;

  return (
    <div className="md:hidden sticky top-20 z-30 mb-6 -mx-2 sm:mx-0">
      <div className="rounded-2xl bg-[#112240]/95 backdrop-blur-md border border-[#D4AF37]/60 px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onReopen}
          className="flex items-center gap-2.5 text-left min-w-0 flex-1 cursor-pointer"
        >
          <span className="w-8 h-8 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center shrink-0 text-[#D4AF37]">
            <Sparkles className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <span className="block text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] font-sans">
              Festive Season Offer
            </span>
            <span className="block text-xs font-serif font-bold text-white truncate">
              Websites from as low as KSh 15,000
            </span>
          </div>
        </button>

        <a
          href={FESTIVE_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-full bg-[#D4AF37] text-[#0A192F] font-sans text-[11px] uppercase tracking-wider font-bold hover:bg-[#c49f2c] transition-colors"
        >
          <span>Grab Offer</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}

export default function FestiveOffer({
  isInView,
  isPopupOpen,
  hasClosedMobile,
  isDesktopDismissed,
  onCloseMobile,
  onCloseDesktop,
  onReopenDesktop,
}) {
  const prefersReducedMotion = useReducedMotion();
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    if (isInView && !hasTriggered) {
      setHasTriggered(true);
    }
  }, [isInView, hasTriggered]);

  if (!hasTriggered) return null;

  return (
    <>
      {/* ── MOBILE (< 768px): Closable Popup ──────────────────────────────── */}
      <AnimatePresence>
        {isPopupOpen && !hasClosedMobile && (
          <div className="md:hidden fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 pointer-events-none">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-black/65 backdrop-blur-xs pointer-events-auto"
            />

            {/* Popup Card */}
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="festive-offer-mobile-title"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 32, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="relative w-full max-w-sm rounded-3xl bg-[#112240] border-2 border-[#D4AF37] p-6 shadow-[0_25px_60px_rgba(0,0,0,0.85)] pointer-events-auto overflow-hidden"
            >
              <div className="absolute -top-16 -right-16 w-40 h-40 bg-[#D4AF37]/15 rounded-full blur-2xl pointer-events-none" />

              {/* Close button */}
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close Festive Season Offer"
                className="absolute top-3 right-3 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-bold uppercase tracking-widest font-sans mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Festive Season Offer</span>
              </div>

              <h3
                id="festive-offer-mobile-title"
                className="font-serif text-2xl font-bold text-white leading-snug mb-2"
              >
                Websites from as low as{' '}
                <span className="text-[#D4AF37]">KSh 15,000</span>
              </h3>

              <p className="font-sans text-sm text-gray-200 leading-relaxed mb-6">
                Grab yours while the offer lasts. Fast, mobile-friendly, and ready for WhatsApp inquiries.
              </p>

              <div className="flex flex-col gap-2.5">
                <a
                  href={FESTIVE_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] py-3.5 px-5 rounded-xl bg-[#D4AF37] text-[#0A192F] font-sans text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 shadow-lg hover:bg-[#c49f2c] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={onCloseMobile}
                  className="w-full min-h-[44px] py-2.5 px-4 rounded-xl text-xs font-sans font-semibold text-gray-300 hover:text-white transition-colors cursor-pointer"
                >
                  Pin to top of Pricing &amp; continue browsing
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ── DESKTOP (>= 768px): Floating Bubble ───────────────────────────── */}
      <AnimatePresence mode="wait">
        {!isDesktopDismissed ? (
          <motion.aside
            key="festive-desktop-bubble"
            aria-label="Festive Season Offer"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.92 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="hidden md:block fixed bottom-24 right-6 z-40 w-[330px] rounded-3xl bg-[#112240]/95 backdrop-blur-md border-2 border-[#D4AF37] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.65)] overflow-hidden"
          >
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#D4AF37]/15 rounded-full blur-2xl pointer-events-none" />

            <button
              type="button"
              onClick={onCloseDesktop}
              aria-label="Minimize Festive Season Offer"
              className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-bold uppercase tracking-widest font-sans mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Festive Season Offer</span>
            </div>

            <h3 className="font-serif text-xl font-bold text-white leading-snug mb-1.5">
              Websites from as low as{' '}
              <span className="text-[#D4AF37]">KSh 15,000</span>
            </h3>

            <p className="font-sans text-xs text-gray-200 leading-relaxed mb-4">
              Grab yours while the offer lasts.
            </p>

            <a
              href={FESTIVE_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-[#D4AF37] text-[#0A192F] font-sans text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 hover:bg-[#c49f2c] transition-colors shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </motion.aside>
        ) : (
          <motion.button
            key="festive-desktop-pill"
            type="button"
            onClick={onReopenDesktop}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="hidden md:inline-flex fixed bottom-24 right-6 z-40 items-center gap-2 px-4 py-2.5 rounded-full bg-[#112240]/95 backdrop-blur-md border border-[#D4AF37]/60 text-white shadow-xl hover:border-[#D4AF37] transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-[#D4AF37]">
              Festive Offer: From KSh 15,000
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
