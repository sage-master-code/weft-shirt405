import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { validateWaitlistEmail } from '../utils/storeLogic';
import { WeftFooterWordmark } from './WeftLogo';
import { MaskedLines } from './MaskedText';

interface WaitlistFooterProps {
  onOpenFigmaExport?: () => void;
}

export const WaitlistFooter: React.FC<WaitlistFooterProps> = ({
  onOpenFigmaExport,
}) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [joined, setJoined] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateWaitlistEmail(email);
    if (!check.valid) {
      setError(check.error ?? 'Enter a valid email address.');
      return;
    }
    setError(null);
    setJoined(true);
    setEmail('');
  };

  return (
    <>
      <section
        aria-label="Drop 05 Waitlist"
        className="relative w-full bg-[#F6F1E7] py-20 md:py-28 border-t border-[#171513]/12"
      >
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6">
              <MaskedLines
                as="h2"
                lines={['Drop 05 Access']}
                className="font-display font-extrabold text-[var(--text-primary)] tracking-[-0.03em] leading-[1.0] text-[clamp(1.9rem,3.4vw,3.1rem)]"
              />
              <p className="mt-4 text-[15px] leading-[1.6] text-[var(--text-muted)]">
                Get a private link 24 hours before public launch.
              </p>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-end">
              <AnimatePresence mode="wait">
                {joined ? (
                  <motion.div
                    key="success"
                    data-testid="waitlist-success"
                    role="status"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="bg-[#FBF8F2] border border-[#C2411A] p-5 flex items-start gap-4"
                  >
                    <span className="inline-flex items-center justify-center w-8 h-8 bg-[#C2411A] text-[#FBF8F2] shrink-0">
                      <Check className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[14px] font-medium text-[var(--text-primary)]">
                        You are on the list. Priority code:{' '}
                        <span className="font-mono text-[#C2411A] font-semibold">WEFT05</span>
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-2.5"
                  >
                    <label
                      htmlFor="waitlist-email"
                      className="block text-[13px] font-medium text-[var(--text-primary)]"
                    >
                      Email address
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <input
                        id="waitlist-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError(null);
                        }}
                        placeholder="you@studio.com"
                        autoComplete="email"
                        aria-invalid={Boolean(error)}
                        aria-describedby={error ? 'waitlist-error' : undefined}
                        className="flex-1 h-12 px-4 bg-[#FBF8F2] border border-[#171513]/22 text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-[14px] focus:border-[#C2411A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A] transition-colors"
                      />
                      <button
                        type="submit"
                        className="h-12 px-6 bg-[#C2411A] text-[#FBF8F2] hover:bg-[#171513] hover:text-[#F6F1E7] transition-colors text-[14px] font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
                      >
                        <span>Join Drop 05 waitlist</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                    {error && (
                      <p
                        id="waitlist-error"
                        role="alert"
                        className="text-[13px] font-medium text-[#C2411A]"
                      >
                        {error}
                      </p>
                    )}
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative w-full bg-[#171513] text-[#F6F1E7] pt-16 md:pt-20 pb-6 overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 pb-12 border-b border-[#F6F1E7]/12">
            <div>
              <h3 className="text-[13px] font-medium text-[#C9C0B1] mb-4">Shop</h3>
              <ul className="space-y-2.5 text-[14px] text-[#F6F1E7]">
                <li>
                  <a
                    href="#drop-04"
                    className="hover:text-[#F08C66] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F08C66]"
                  >
                    Drop 04
                  </a>
                </li>
                <li>
                  <a
                    href="#lookbook"
                    className="hover:text-[#F08C66] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F08C66]"
                  >
                    Lookbook
                  </a>
                </li>
                <li>
                  <a
                    href="#drop-04?category=essentials"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('drop-04')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="hover:text-[#F08C66] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F08C66]"
                  >
                    Essentials
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-medium text-[#C9C0B1] mb-4">Sizing and care</h3>
              <ul className="space-y-2.5 text-[14px] text-[#F6F1E7]">
                <li>
                  <a
                    href="#fit-guide"
                    className="hover:text-[#F08C66] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F08C66]"
                  >
                    Fit guide
                  </a>
                </li>
                <li>
                  <a
                    href="#craft"
                    className="hover:text-[#F08C66] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F08C66]"
                  >
                    Anatomy of 320 GSM
                  </a>
                </li>
                <li>
                  <a
                    href="#fit-guide"
                    className="hover:text-[#F08C66] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F08C66]"
                  >
                    7-day size exchange
                  </a>
                </li>
                {onOpenFigmaExport && (
                  <li>
                    <button
                      type="button"
                      onClick={onOpenFigmaExport}
                      className="text-left text-[#F08C66] hover:text-[#F6F1E7] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F08C66]"
                    >
                      Figma Export Kit (.svg)
                    </button>
                  </li>
                )}
                <li>
                  <a
                    href="/weft-brand-kit.html"
                    download="weft-brand-kit.html"
                    className="text-[#F08C66] hover:text-[#F6F1E7] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F08C66]"
                  >
                    Brand Kit (.html)
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-[13px] font-medium text-[#C9C0B1] mb-4">Contact</h3>
              <ul className="space-y-2.5 text-[14px] text-[#F6F1E7]">
                <li>
                  <a
                    href="#top"
                    onClick={(e) => {
                      e.preventDefault();
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-[#F08C66] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F08C66]"
                  >
                    Instagram (@weft.studio)
                  </a>
                </li>
                <li className="text-[#C9C0B1]">studio@weft-archive.in</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 py-6 text-[13px] text-[#C9C0B1]">
            <span>© 2026 WĒFT® Apparel Studio</span>
            <span>Milled and sewn in India</span>
          </div>
        </div>

        <div className="w-full px-2 sm:px-4 pt-2">
          <WeftFooterWordmark />
        </div>
      </footer>
    </>
  );
};
