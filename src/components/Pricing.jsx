import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Check, Sparkles, ArrowRight, Calculator, MessageCircle } from 'lucide-react';
import { REVEAL_TRANSITION, VIEWPORT_CONFIG, useHydrated } from '../lib/motionConfig';
import FestiveOffer, { FestiveStickyBar } from './FestiveOffer';

const WHATSAPP_PHONE = '254758850766';

function getPlanWhatsAppUrl(planName, price) {
  const message = `Hi Vantage Point Digital! I'm interested in the ${planName} plan (${price}) and would like to discuss getting a website for my business.`;
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export default function Pricing() {
  const hydrated = useHydrated();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.12 });

  const [isMobilePopupOpen, setIsMobilePopupOpen] = useState(false);
  const [hasClosedMobile, setHasClosedMobile] = useState(false);
  const [isDesktopDismissed, setIsDesktopDismissed] = useState(false);

  // Open mobile popup once when scrolling into Pricing section (until closed)
  useEffect(() => {
    if (isInView && !hasClosedMobile) {
      setIsMobilePopupOpen(true);
    }
  }, [isInView, hasClosedMobile]);

  const handleCloseMobile = () => {
    setIsMobilePopupOpen(false);
    setHasClosedMobile(true);
  };

  const handleReopenMobile = () => {
    setHasClosedMobile(false);
    setIsMobilePopupOpen(true);
  };

  const plans = [
    {
      name: 'Starter',
      price: 'KSh 25,000',
      currencyCode: 'KES',
      tagline: 'Ideal for small businesses ready to get online and start receiving inquiries.',
      isPopular: false,
      features: [
        'Up to 5 mobile-friendly pages (Home, About, Services, Work, Contact)',
        'Clean custom design with smooth page transitions',
        'Fast load times, tested with Google Lighthouse',
        'Basic Google SEO setup (page titles, descriptions, sitemap)',
        'Easy-to-update blog or content editor (Sanity CMS)',
        'WhatsApp contact buttons + 30 days of post-launch support',
      ],
      buttonText: 'Chat on WhatsApp',
    },
    {
      name: 'Business',
      price: 'KSh 40,000',
      currencyCode: 'KES',
      tagline: 'Built for growing businesses that want more inquiries from Google and WhatsApp.',
      isPopular: true,
      features: [
        'Up to 15 custom pages (services, portfolio, FAQs, blog)',
        'Custom interactive sections and smooth scroll animations',
        'On-page SEO for your key services and local area',
        'Sanity CMS setup so you can edit text, photos, and posts yourself',
        'Lead capture forms connected to your email and WhatsApp',
        'Google Analytics & Search Console setup to track visitors',
        '60 days of priority post-launch support and updates',
      ],
      buttonText: 'Chat on WhatsApp',
    },
    {
      name: 'Professional',
      price: 'KSh 60,000',
      currencyCode: 'KES',
      tagline: 'Complete website and brand package for established businesses.',
      isPopular: false,
      features: [
        'Custom multi-page site with tailored sections and booking or quote tools',
        'Consistent brand styling (logo usage, colours, fonts, and layout)',
        'Technical SEO, structured data, and Google Business Profile setup',
        'Reusable page components for fast future expansion',
        'M-Pesa / card payment or booking integration (where needed)',
        'Direct WhatsApp & phone support with the developer',
        '90 days of post-launch support, backups, and speed checks',
      ],
      buttonText: 'Chat on WhatsApp',
    },
  ];

  const hiddenInitial = hydrated
    ? prefersReducedMotion
      ? { opacity: 0 }
      : { opacity: 0, y: 24 }
    : false;

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="relative bg-[#0A192F] text-white py-12 sm:py-16 overflow-x-clip"
    >
      {/* Decorative ambient background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Mobile Sticky Bar: appears at top of Pricing section once popup is closed */}
        <FestiveStickyBar visible={hasClosedMobile} onReopen={handleReopenMobile} />

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 mb-4 justify-center">
            <span className="w-5 h-[1.5px] bg-[#D4AF37]" />
            <span className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37] font-sans">
              TRANSPARENT PRICING
            </span>
            <span className="w-5 h-[1.5px] bg-[#D4AF37]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Choose your growth plan.
          </h2>

          <p className="mt-4 text-gray-300 font-sans text-base sm:text-lg">
            Clear, fixed packages with no hidden fees.
          </p>
        </div>

        {/* Pricing Cards Grid - 0.12s stagger; Most Popular stays visually emphasized without extra animation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-6">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={hiddenInitial}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ ...REVEAL_TRANSITION, delay: prefersReducedMotion ? 0 : idx * 0.12 }}
              className={`relative rounded-2xl p-8 sm:p-10 flex flex-col h-full justify-between transition-colors duration-300 ${
                plan.isPopular
                  ? 'bg-[#112240] border-2 border-[#D4AF37] shadow-[0_20px_50px_rgba(212,175,55,0.15)] md:-translate-y-4 md:py-12 z-20'
                  : 'bg-[#112240]/80 border border-white/10 hover:border-[#D4AF37]/50 shadow-xl z-10'
              }`}
            >
              {/* Floating 'Most Popular' Badge for Middle Card */}
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-[#D4AF37] text-[#0A192F] text-xs font-bold tracking-widest uppercase rounded-full shadow-lg flex items-center gap-1.5 whitespace-nowrap">
                  <Sparkles className="w-3.5 h-3.5 fill-[#0A192F]" />
                  <span>Most Popular</span>
                </div>
              )}

              {/* Card Body */}
              <div className="flex-1 flex flex-col">
                <div className="flex justify-between items-baseline mb-4">
                  <h3 className="font-serif text-2xl font-bold text-white">{plan.name}</h3>
                  <div className="text-right">
                    <span className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#D4AF37]">
                      {plan.price}
                    </span>
                  </div>
                </div>

                <p className="text-gray-300 text-sm leading-relaxed mb-8 min-h-[44px]">
                  {plan.tagline}
                </p>

                <div className="w-full h-px bg-white/10 mb-8" />

                {/* Features List */}
                <div className="space-y-4 mb-8">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 block mb-3">
                    WHAT&apos;S INCLUDED:
                  </span>
                  {plan.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-[#D4AF37] stroke-[2.5]" />
                      </div>
                      <span className="text-sm text-gray-300 leading-snug">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-auto pt-6 border-t border-white/5 w-full">
                <a
                  href={getPlanWhatsAppUrl(plan.name, plan.price)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full group py-4 px-6 min-h-[48px] rounded-xl font-sans text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 transition-all duration-300 shadow-md ${
                    plan.isPopular
                      ? 'bg-[#D4AF37] text-[#0A192F] hover:bg-[#c49f2c] hover:shadow-[0_0_25px_rgba(212,175,55,0.4)]'
                      : 'bg-[#0A192F] text-white border border-white/10 hover:border-[#D4AF37] hover:bg-[#0f2142]'
                  }`}
                >
                  <MessageCircle className={`w-4 h-4 ${plan.isPopular ? 'text-[#0A192F]' : 'text-[#25D366]'}`} />
                  <span>{plan.buttonText}</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dedicated CTA Banner to Service Catalogue & Calculator (fades up after cards) */}
        <motion.div
          initial={hiddenInitial}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ ...REVEAL_TRANSITION, delay: prefersReducedMotion ? 0 : 0.36 }}
          className="mt-10 rounded-3xl bg-gradient-to-r from-[#112240] via-[#152747] to-[#112240] border border-[#D4AF37]/30 p-8 sm:p-10 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-2xl text-center md:text-left">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-4 h-[1.5px] bg-[#D4AF37]" />
              <span className="text-[11px] font-bold tracking-widest uppercase text-[#D4AF37] font-sans">
                CUSTOM QUOTE BUILDER &amp; DIRECTORY
              </span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
              Need individual services or custom ongoing retainers?
            </h3>
            <p className="mt-2 text-gray-300 font-sans text-sm sm:text-base leading-relaxed">
              Explore the complete 8-category Kenyan market service catalogue or use the interactive cost calculator to model your setup vs. monthly investments with instant WhatsApp negotiation.
            </p>
          </div>

          <div className="shrink-0 w-full md:w-auto">
            <Link
              to="/services-pricing"
              className="w-full md:w-auto group inline-flex items-center justify-center gap-3 px-8 py-4 min-h-[48px] rounded-xl bg-[#D4AF37] text-[#0A192F] font-sans text-xs uppercase tracking-widest font-bold hover:bg-[#c49f2c] transition-all duration-300 shadow-xl shadow-[#D4AF37]/20 hover:scale-105 active:scale-95"
            >
              <Calculator className="w-4 h-4 text-[#0A192F]" />
              <span>Full Catalogue &amp; Price Calculator</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>

        {/* Custom note */}
        <div className="mt-10 text-center">
          <p className="text-sm text-gray-400">
            Need a custom setup or have questions about which plan fits?{' '}
            <a
              href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent("Hi Vantage Point Digital! I'd like help choosing the right website plan for my business.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D4AF37] hover:underline font-semibold ml-1"
            >
              Chat with me on WhatsApp ↗
            </a>
          </p>
        </div>
      </div>

      {/* Festive Season Offer Popup (Mobile) & Floating Bubble (Desktop) */}
      <FestiveOffer
        isInView={isInView}
        isPopupOpen={isMobilePopupOpen}
        hasClosedMobile={hasClosedMobile}
        isDesktopDismissed={isDesktopDismissed}
        onCloseMobile={handleCloseMobile}
        onCloseDesktop={() => setIsDesktopDismissed(true)}
        onReopenDesktop={() => setIsDesktopDismissed(false)}
      />
    </section>
  );
}
