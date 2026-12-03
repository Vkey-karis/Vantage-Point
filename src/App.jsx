import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { useLenis } from 'lenis/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AuditModal from './components/AuditModal';
import FloatingContact from './components/FloatingContact';
import ScrollToTopButton from './components/ScrollToTopButton';
import SmoothScroll from './components/SmoothScroll';
import ScrollProgressBar from './components/ScrollProgressBar';
import Home from './pages/Home';

const Blog = lazy(() => import('./pages/Blog'));
const SinglePost = lazy(() => import('./pages/SinglePost'));
const ServicesPricing = lazy(() => import('./pages/ServicesPricing'));

// Automatically scroll to top (or hash target) on route change
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        if (lenis) {
          lenis.scrollTo(target, { offset: -80 });
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
        return;
      }
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, lenis]);

  return null;
}

function PageFallback() {
  return (
    <div className="min-h-[60vh] bg-[#0A192F] text-white flex items-center justify-center pt-28">
      <div className="w-10 h-10 rounded-full border-2 border-[#D4AF37]/20 border-t-[#D4AF37] animate-spin" />
    </div>
  );
}

export default function App() {
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);

  const handleOpenAudit = () => setIsAuditModalOpen(true);
  const handleCloseAudit = () => setIsAuditModalOpen(false);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <BrowserRouter>
          <ScrollToTop />
          <ScrollProgressBar />
          <div id="top" className="min-h-screen bg-[#0A192F] text-white selection:bg-[#D4AF37] selection:text-[#0A192F] flex flex-col justify-between overflow-x-hidden">
            {/* Sticky Navigation */}
            <Navbar onOpenAudit={handleOpenAudit} />

            {/* Application Page Routing */}
            <Suspense fallback={<PageFallback />}>
              <Routes>
                <Route path="/" element={<Home onOpenAudit={handleOpenAudit} />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<SinglePost />} />
                <Route path="/services-pricing" element={<ServicesPricing />} />
              </Routes>
            </Suspense>

            {/* Footer with white & gold logo */}
            <Footer />

            {/* Interactive Modal (kept for compatibility if triggered) */}
            <AuditModal isOpen={isAuditModalOpen} onClose={handleCloseAudit} />

            {/* Persistent floating WhatsApp / Call button */}
            <FloatingContact />

            {/* Animated Circular Progress Scroll To Top Button */}
            <ScrollToTopButton />
          </div>
        </BrowserRouter>
      </SmoothScroll>
    </MotionConfig>
  );
}
