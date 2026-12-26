import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { WeftLogo } from './WeftLogo';

interface HeaderProps {
  bagCount: number;
  onOpenBag: () => void;
}

const NAV_LINKS = [
  { label: 'Drop 04', href: '#drop-04' },
  { label: 'Craft', href: '#craft' },
  { label: 'Lookbook', href: '#lookbook' },
  { label: 'Fit', href: '#fit-guide' },
];

export const Header: React.FC<HeaderProps> = ({ bagCount, onOpenBag }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#C2411A] origin-left z-[60] pointer-events-none"
        style={{ scaleX }}
      />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F6F1E7]/85 backdrop-blur-md border-b border-[#171513]/10'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto max-w-[1440px] flex items-center justify-between gap-6 px-5 md:px-10 h-16">
          <a
            href="#top"
            className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
            aria-label="WĒFT® Home"
          >
            <WeftLogo size="sm" tone="dark" />
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-9 text-[13px] font-medium tracking-[0.02em] text-[#524C44]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 hover:text-[#171513] transition-colors whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
              >
                {link.label}
                <span className="absolute left-0 right-0 -bottom-0.5 h-[1px] bg-[#C2411A] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-200" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenBag}
              data-testid="bag-button"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#171513] text-[#F6F1E7] hover:bg-[#C2411A] hover:text-[#FBF8F2] transition-colors text-[12px] font-mono font-medium tracking-[0.04em] whitespace-nowrap shrink-0 tabular-nums cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
              aria-label={`Open bag, ${bagCount} items`}
            >
              <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
              <span>BAG ({bagCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 border border-[#171513]/20 text-[#171513] bg-[#FBF8F2]/80 hover:border-[#C2411A] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              aria-label="Mobile"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="md:hidden mx-4 mb-3 bg-[#FBF8F2] border border-[#171513]/14 px-5 py-2 flex flex-col divide-y divide-[#171513]/10 shadow-lg"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 text-[15px] font-medium text-[#171513] hover:text-[#C2411A] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
                >
                  {link.label}
                </a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
