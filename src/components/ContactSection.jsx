import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Send, MessageCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../config/siteConfig';
import { getRevealInitial, REVEAL_TRANSITION, VIEWPORT_CONFIG, useHydrated } from '../lib/motionConfig';

export default function ContactSection() {
  const hydrated = useHydrated();
  const prefersReducedMotion = useReducedMotion();
  const initial = getRevealInitial(hydrated, prefersReducedMotion);
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'sent' | 'fallback'
  const [errorMsg, setErrorMsg] = useState('');

  const buildWhatsAppUrl = () => {
    const parts = ['Hi Vantage Point Digital!'];
    if (formData.name.trim()) parts.push(`Name: ${formData.name.trim()}`);
    if (formData.contact.trim()) parts.push(`Contact: ${formData.contact.trim()}`);
    if (formData.message.trim()) {
      parts.push(`What I need: ${formData.message.trim()}`);
    } else {
      parts.push("I'd like to discuss a website for my business.");
    }
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(parts.join('\n'))}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.ok) {
        setStatus('sent');
      } else {
        setStatus('fallback');
        setErrorMsg(
          data.error ||
            'Could not send email right now. You can send your message directly on WhatsApp below.'
        );
      }
    } catch {
      setStatus('fallback');
      setErrorMsg(
        'Could not reach the email server. You can send your message directly on WhatsApp below.'
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#0A192F] text-white py-14 sm:py-16 border-b border-white/5 overflow-hidden"
    >
      <div className="max-w-3xl mx-auto px-6 sm:px-8 relative z-10">
        <motion.div initial={initial} whileInView={{ opacity: 1, y: 0 }} viewport={VIEWPORT_CONFIG} transition={REVEAL_TRANSITION} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4 justify-center">
            <span className="w-5 h-[1.5px] bg-[#D4AF37]" />
            <span className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37] font-sans">
              GET IN TOUCH
            </span>
            <span className="w-5 h-[1.5px] bg-[#D4AF37]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Send me a message.
          </h2>

          <p className="mt-4 text-gray-300 font-sans text-base sm:text-lg">
            Tell me what you need and how to reach you. I usually reply within a few hours.
          </p>
        </motion.div>

        <motion.div
          initial={initial}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={REVEAL_TRANSITION}
          className="rounded-3xl bg-[#112240] border border-white/10 p-6 sm:p-10 shadow-2xl"
        >
          {status === 'sent' ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#25D366]/15 border border-[#25D366] flex items-center justify-center mx-auto text-[#25D366]">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-white">Message Sent</h3>
              <p className="text-gray-300 text-sm max-w-md mx-auto leading-relaxed">
                Thank you, <span className="text-[#D4AF37] font-semibold">{formData.name}</span>. I have received your message and will get back to you soon.
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <motion.a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-[#25D366] text-[#0A192F] text-xs uppercase tracking-widest font-bold hover:bg-[#20b858] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </motion.a>
                <button
                  type="button"
                  onClick={() => {
                    setFormData({ name: '', contact: '', message: '' });
                    setStatus('idle');
                  }}
                  className="px-6 py-3 min-h-[44px] rounded-full border border-white/15 text-xs uppercase tracking-widest font-semibold text-gray-300 hover:text-white transition-colors"
                >
                  Send Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs uppercase tracking-wider text-gray-300 mb-2 font-medium"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="e.g. Mary Wanjiku"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#0A192F] border border-white/10 text-white placeholder-gray-400 focus:border-[#D4AF37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/60 text-sm transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-info"
                  className="block text-xs uppercase tracking-wider text-gray-300 mb-2 font-medium"
                >
                  Phone Number or Email
                </label>
                <input
                  id="contact-info"
                  type="text"
                  required
                  placeholder="e.g. 0712 345 678 or mary@example.com"
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                  className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#0A192F] border border-white/10 text-white placeholder-gray-400 focus:border-[#D4AF37] text-sm transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs uppercase tracking-wider text-gray-300 mb-2 font-medium"
                >
                  What do you need?
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  placeholder="e.g. I run a restaurant in Nairobi and need a website with our menu and WhatsApp bookings."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#0A192F] border border-white/10 text-white placeholder-gray-400 focus:border-[#D4AF37] text-sm transition-colors"
                />
              </div>

              {status === 'fallback' && errorMsg && (
                <div className="rounded-xl bg-[#0A192F] border border-[#D4AF37]/40 p-4 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div className="text-xs text-gray-200 space-y-2">
                    <p>{errorMsg}</p>
                    <motion.a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                      className="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-lg bg-[#25D366] text-[#0A192F] font-bold uppercase tracking-wider text-[11px] hover:bg-[#20b858] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send This Message on WhatsApp</span>
                    </motion.a>
                  </div>
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="flex-1 min-h-[48px] py-3.5 px-6 rounded-xl bg-[#D4AF37] text-[#0A192F] font-sans text-xs uppercase tracking-widest font-bold hover:bg-[#c49f2c] transition-colors flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                </button>

                <motion.a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  className="min-h-[48px] py-3.5 px-6 rounded-xl bg-[#0A192F] border border-[#25D366]/40 text-[#25D366] font-sans text-xs uppercase tracking-widest font-bold hover:bg-[#25D366]/10 transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </motion.a>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
