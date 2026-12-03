import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

// Replace [TODO: ...] entries with real client testimonials and set showSection to true (or remove [TODO:]).
const TESTIMONIALS = [
  {
    id: 'testimonial-1',
    quote: '[TODO: real testimonial — add a genuine quote from your first client]',
    author: '[TODO: Client Name]',
    business: '[TODO: Business Name, City]',
  },
  {
    id: 'testimonial-2',
    quote: '[TODO: real testimonial — add a genuine quote from your second client]',
    author: '[TODO: Client Name]',
    business: '[TODO: Business Name, City]',
  },
  {
    id: 'testimonial-3',
    quote: '[TODO: real testimonial — add a genuine quote from your third client]',
    author: '[TODO: Client Name]',
    business: '[TODO: Business Name, City]',
  },
];

export default function Testimonials() {
  // Hidden automatically until [TODO: ...] placeholders are replaced with real quotes
  const readyTestimonials = TESTIMONIALS.filter(
    (item) =>
      item.quote &&
      !item.quote.includes('[TODO:') &&
      item.author &&
      !item.author.includes('[TODO:')
  );

  if (readyTestimonials.length === 0) {
    return null;
  }

  return (
    <section
      id="testimonials"
      className="relative bg-[#0A192F] text-white py-14 sm:py-16 border-b border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-4 justify-center">
            <span className="w-5 h-[1.5px] bg-[#D4AF37]" />
            <span className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37] font-sans">
              CLIENT FEEDBACK
            </span>
            <span className="w-5 h-[1.5px] bg-[#D4AF37]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            What clients say.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {readyTestimonials.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-2xl bg-[#112240] border border-white/10 p-8 flex flex-col justify-between shadow-xl"
            >
              <div>
                <Quote className="w-6 h-6 text-[#D4AF37] mb-4 opacity-80" />
                <p className="text-gray-200 font-sans text-sm sm:text-base leading-relaxed mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="pt-4 border-t border-white/10">
                <p className="font-serif text-base font-bold text-white">{item.author}</p>
                <p className="text-xs text-gray-400 font-sans mt-0.5">{item.business}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
