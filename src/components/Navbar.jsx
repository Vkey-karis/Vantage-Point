import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import { useLenis } from 'lenis/react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const NAV_WHATSAPP_URL =
  'https://wa.me/254758850766?text=' +
  encodeURIComponent(
    "Hi Vantage Point Digital! I'd like to discuss a website for my business."
  );

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const lenis = useLenis((instance) => setScrolled(instance.scroll > 20), []);

  useEffect(() => {
    if (!lenis) return;
    if (mobileMenuOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
    return () => {
      lenis.start();
    };
  }, [mobileMenuOpen, lenis]);

  useEffect(() => {
    if (lenis) setScrolled(lenis.scroll > 20);
  }, [lenis]);

  const isHome = location.pathname === '/';

  const navLinks = [
    { label: 'Work', href: isHome ? '#work' : '/#work', isExternal: false },
    { label: 'Services', href: isHome ? '#services' : '/#services', isExternal: false },
    { label: 'Process', href: isHome ? '#process' : '/#process', isExternal: false },
    { label: 'Pricing', href: isHome ? '#pricing' : '/#pricing', isExternal: false },
    { label: 'Rates & Calculator', href: '/services-pricing', isExternal: false },
    { label: 'Blog', href: '/blog', isExternal: false },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? 'bg-[#F3F4F6]/90 shadow-sm border-b border-black/10'
          : 'bg-[#F3F4F6]/80 border-b border-black/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 h-20 flex items-center justify-between gap-4 lg:gap-8">
        {/* Brand Logo with Navy Mark on Transparent Background */}
        <Link to="/" className="flex items-center gap-3 group tracking-wider shrink-0">
          <img
            src="/images/logo-navy.png"
            alt="Vantage Point Digital Logo"
            className="h-8 sm:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105 shrink-0"
          />
          <div className="flex items-center gap-2 whitespace-nowrap">
            <span className="font-serif font-bold text-lg sm:text-xl xl:text-2xl text-[#0A192F] tracking-tight whitespace-nowrap">
              VANTAGE POINT
            </span>
            <span className="font-sans font-bold text-[10px] sm:text-xs tracking-widest text-[#D4AF37] px-2 py-0.5 rounded border border-[#D4AF37]/30 bg-[#D4AF37]/10 whitespace-nowrap">
              DIGITAL
            </span>
          </div>
        </Link>

        {/* Center / Navigation Links (Desktop) */}
        <div className="hidden lg:flex items-center space-x-5 xl:space-x-7">
          {navLinks.map((link) =>
            link.href.startsWith('#') || link.href.startsWith('/#') ? (
              <a
                key={link.label}
                href={link.href}
                className="text-xs uppercase tracking-widest text-[#0A192F]/80 hover:text-[#0A192F] font-semibold transition-colors duration-200 relative py-1 whitespace-nowrap after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#D4AF37] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                to={link.href}
                className={`text-xs uppercase tracking-widest font-semibold transition-colors duration-200 relative py-1 whitespace-nowrap after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#D4AF37] hover:after:w-full after:transition-all after:duration-300 ${
                  location.pathname === link.href
                    ? 'text-[#0A192F] after:w-full'
                    : 'text-[#0A192F]/80 hover:text-[#0A192F] after:w-0'
                }`}
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        {/* Far Right Action Button (Desktop) */}
        <div className="hidden lg:flex items-center shrink-0">
          <a
            href={NAV_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A192F] text-white text-xs uppercase tracking-widest font-semibold hover:bg-[#112240] hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#0A192F] hover:text-[#D4AF37] focus-visible:ring-2 focus-visible:ring-[#D4AF37] transition-colors"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -8 }}
          transition={{ duration: prefersReducedMotion ? 0.12 : 0.24, ease: 'easeOut' }}
          className="lg:hidden bg-[#F3F4F6] border-b border-black/10 px-6 py-6 space-y-4 shadow-xl"
        >
          <div className="flex flex-col space-y-3">
            {navLinks.map((link, index) => {
              const itemMotion = {
                initial: { opacity: 0, y: prefersReducedMotion ? 0 : -5 },
                animate: { opacity: 1, y: 0, transition: { delay: prefersReducedMotion ? 0 : index * 0.05 } },
                exit: { opacity: 0, transition: { duration: 0.1 } },
              };
              return link.href.startsWith('#') || link.href.startsWith('/#') ? (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  {...itemMotion}
                  className="text-sm font-semibold uppercase tracking-widest text-[#0A192F] hover:text-[#D4AF37] py-2 border-b border-black/5 transition-colors"
                >
                  {link.label}
                </motion.a>
              ) : (
                <motion.div key={link.label} {...itemMotion}>
                <Link
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-semibold uppercase tracking-widest text-[#0A192F] hover:text-[#D4AF37] py-2 border-b border-black/5 transition-colors block"
                >
                  {link.label}
                </Link>
                </motion.div>
              );
            })}
          </div>
          <div className="pt-2">
            <a
              href={NAV_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0A192F] text-white text-xs uppercase tracking-widest font-semibold shadow-md active:scale-95 transition-all"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </motion.div>
      )}
      </AnimatePresence>
    </nav>
  );
}
