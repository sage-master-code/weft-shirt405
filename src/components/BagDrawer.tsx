import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD } from '../data/catalog';
import type { CartItem } from '../types/store';
import { calculateCartSummary, formatINR } from '../utils/storeLogic';
import { EditorialImage } from './EditorialImage';

interface BagDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearBag: () => void;
}

interface OrderReceipt {
  orderNumber: string;
  itemCount: number;
  total: number;
}

export const BagDrawer: React.FC<BagDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}) => {
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);
  const summary = calculateCartSummary(items, FREE_SHIPPING_THRESHOLD);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handleCheckout = () => {
    const orderNum = `WFT-${Math.floor(4000 + Math.random() * 5999)}`;
    setReceipt({
      orderNumber: orderNum,
      itemCount: summary.totalItems,
      total: summary.grandTotal,
    });
    onClearBag();
  };

  const handleClose = () => {
    setReceipt(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[110] bg-[#171513]/55 backdrop-blur-sm flex justify-end"
          onClick={handleClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[460px] h-full bg-[#FBF8F2] border-l border-[#171513]/14 shadow-[-24px_0_60px_rgba(23,21,19,0.16)] flex flex-col"
          >
            <div className="px-6 py-5 border-b border-[#171513]/12 flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4 text-[#C2411A]" aria-hidden="true" />
                <h2 className="font-display font-bold text-[18px] text-[var(--text-primary)] tabular-nums">
                  Your bag ({summary.totalItems})
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close shopping bag"
                className="inline-flex items-center justify-center w-9 h-9 border border-[#171513]/20 text-[var(--text-primary)] hover:border-[#C2411A] hover:text-[#C2411A] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {!receipt && (
              <div className="px-6 py-4 bg-[#F6F1E7] border-b border-[#171513]/12 shrink-0">
                <div className="flex items-center gap-2 text-[13px] text-[var(--text-primary)] mb-2.5">
                  <Truck className="w-4 h-4 text-[#C2411A] shrink-0" aria-hidden="true" />
                  {summary.qualifiesForFreeShipping ? (
                    <span className="text-[#C2411A] font-medium">
                      Free express delivery unlocked
                    </span>
                  ) : (
                    <span className="tabular-nums">
                      Add {formatINR(summary.remainingForFreeShipping)} more for free express delivery
                    </span>
                  )}
                </div>
                <div
                  className="w-full h-1.5 bg-[#171513]/12 overflow-hidden"
                  role="progressbar"
                  aria-valuenow={summary.freeShippingProgress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Progress toward free express delivery"
                >
                  <motion.div
                    initial={false}
                    animate={{ scaleX: summary.freeShippingProgress / 100 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                    className="h-full w-full bg-[#C2411A] origin-left"
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {receipt ? (
                <motion.div
                  data-testid="order-confirmation"
                  role="status"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-10 space-y-5"
                >
                  <div className="w-14 h-14 bg-[#C2411A] text-[#FBF8F2] flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[13px] font-medium text-[#C2411A]">
                      Order confirmed
                    </p>
                    <h3 className="font-mono font-semibold text-[24px] text-[var(--text-primary)] mt-1">
                      {receipt.orderNumber}
                    </h3>
                  </div>
                  <p className="text-[14px] text-[var(--text-secondary)] leading-[1.6]">
                    Simulated order placed for {receipt.itemCount}{' '}
                    {receipt.itemCount === 1 ? 'item' : 'items'}. Dispatches within 48 hours.
                  </p>
                  <div className="w-full bg-[#F6F1E7] border border-[#171513]/14 p-4 flex items-center justify-between text-[14px]">
                    <span className="text-[var(--text-muted)]">Total</span>
                    <span className="text-[var(--text-primary)] font-medium tabular-nums">
                      {formatINR(receipt.total)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="px-6 py-3 bg-[#171513] text-[#F6F1E7] hover:bg-[#C2411A] hover:text-[#FBF8F2] transition-colors text-[14px] font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
                  >
                    Continue shopping
                  </button>
                </motion.div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                  <div className="w-14 h-14 border border-[#171513]/18 flex items-center justify-center text-[var(--text-muted)]">
                    <ShoppingBag className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <p className="text-[17px] font-medium text-[var(--text-primary)]">
                    Your bag is empty
                  </p>
                  <a
                    href="#drop-04"
                    onClick={handleClose}
                    className="mt-1 px-6 py-3 bg-[#171513] text-[#F6F1E7] hover:bg-[#C2411A] hover:text-[#FBF8F2] transition-colors text-[14px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
                  >
                    Browse Drop 04
                  </a>
                </div>
              ) : (
                <ul className="divide-y divide-[#171513]/12">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 24 }}
                        transition={{ duration: 0.2 }}
                        className="py-4 first:pt-0 flex gap-4"
                      >
                        <div className="w-20 aspect-[3/4] bg-[#EFE8DA] border border-[#171513]/12 shrink-0 overflow-hidden">
                          <EditorialImage
                            src={item.image}
                            alt={item.name}
                            objectPosition="center 15%"
                            fallbackLabel={item.name}
                            fallbackMeta={item.size}
                          />
                        </div>

                        <div className="flex-1 flex flex-col justify-between min-w-0">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="text-[15px] font-medium text-[var(--text-primary)] truncate">
                                {item.name}
                              </h3>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.id)}
                                aria-label={`Remove ${item.name} size ${item.size}`}
                                className="text-[var(--text-muted)] hover:text-[#C2411A] transition-colors p-1 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
                              >
                                <Trash2 className="w-4 h-4" aria-hidden="true" />
                              </button>
                            </div>
                            <p className="text-[13px] text-[var(--text-muted)] mt-0.5">
                              {item.color}, size {item.size}
                            </p>
                          </div>

                          <div className="flex items-center justify-between gap-3 pt-3">
                            <div className="inline-flex items-center border border-[#171513]/18 bg-[#F6F1E7]">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, -1)}
                                aria-label={`Decrease quantity of ${item.name}`}
                                className="w-8 h-8 flex items-center justify-center text-[var(--text-primary)] hover:bg-[#ECE4D5] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
                              >
                                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                              <span
                                className="w-8 text-center text-[13px] text-[var(--text-primary)] tabular-nums"
                                data-testid={`qty-${item.id}`}
                              >
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, 1)}
                                aria-label={`Increase quantity of ${item.name}`}
                                className="w-8 h-8 flex items-center justify-center text-[var(--text-primary)] hover:bg-[#ECE4D5] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
                              >
                                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            </div>

                            <span className="text-[14px] font-medium text-[var(--text-primary)] tabular-nums">
                              {formatINR(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {!receipt && items.length > 0 && (
              <div className="px-6 py-5 bg-[#F6F1E7] border-t border-[#171513]/12 space-y-4 shrink-0">
                <dl className="space-y-2 text-[14px]">
                  <div className="flex items-center justify-between text-[var(--text-muted)]">
                    <dt>Subtotal</dt>
                    <dd className="text-[var(--text-primary)] tabular-nums" data-testid="bag-subtotal">
                      {formatINR(summary.subtotal)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between text-[var(--text-muted)]">
                    <dt>Express shipping</dt>
                    <dd className="text-[var(--text-primary)] tabular-nums">
                      {summary.shippingFee === 0 ? 'Free' : formatINR(summary.shippingFee)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-[#171513]/12 text-[15px] font-medium text-[var(--text-primary)]">
                    <dt>Total</dt>
                    <dd className="tabular-nums">{formatINR(summary.grandTotal)}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full h-12 bg-[#C2411A] text-[#FBF8F2] hover:bg-[#171513] hover:text-[#F6F1E7] transition-colors text-[14px] font-medium inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
                >
                  <span>Place order</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
