import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Ruler, X } from 'lucide-react';
import type { ColorName, GarmentSize, Product } from '../types/store';
import { formatINR } from '../utils/storeLogic';
import { EditorialImage } from './EditorialImage';

interface QuickViewModalProps {
  product: Product | null;
  initialColor: ColorName;
  onClose: () => void;
  onAddToBag: (product: Product, color: ColorName, size: GarmentSize) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  initialColor,
  onClose,
  onAddToBag,
}) => {
  const [selectedColor, setSelectedColor] = useState<ColorName>(initialColor);
  const [selectedSize, setSelectedSize] = useState<GarmentSize>('L');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedColor(
        product.colors.some((c) => c.name === initialColor)
          ? initialColor
          : product.defaultColor
      );
      setSelectedSize('L');
      setAddedFeedback(false);
    }
  }, [product, initialColor]);

  useEffect(() => {
    if (!product) return;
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
  }, [product, onClose]);

  const handleAdd = () => {
    if (!product) return;
    onAddToBag(product, selectedColor, selectedSize);
    setAddedFeedback(true);
    window.setTimeout(() => {
      setAddedFeedback(false);
      onClose();
    }, 450);
  };

  const activeColor = product?.colors.find((c) => c.name === selectedColor);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quickview-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-[#171513]/55 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[960px] max-h-[92vh] overflow-y-auto bg-[#FBF8F2] border border-[#171513]/16 shadow-[0_28px_80px_rgba(23,21,19,0.22)] grid grid-cols-1 md:grid-cols-12"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-9 h-9 bg-[#FBF8F2] border border-[#171513]/20 text-[var(--text-primary)] hover:border-[#C2411A] hover:text-[#C2411A] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="md:col-span-6 relative bg-[#EFE8DA] aspect-[3/4] md:aspect-auto md:min-h-[540px]">
              <EditorialImage
                src={product.image}
                alt={`${product.name} in ${selectedColor}`}
                objectPosition={product.objectPosition}
                fallbackLabel={product.name}
                fallbackMeta={product.fit}
                style={
                  activeColor?.swatchFilter && selectedColor !== product.defaultColor
                    ? { filter: activeColor.swatchFilter }
                    : undefined
                }
              />
            </div>

            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 text-[13px] text-[var(--text-muted)] mb-2 pr-10">
                  <span className="font-mono text-[12px]">{product.sku}</span>
                  {product.remaining <= 6 && (
                    <span className="text-[#FBF8F2] bg-[#C2411A] px-2 py-0.5 text-[12px] font-medium tabular-nums">
                      {product.remaining} left
                    </span>
                  )}
                </div>

                <h2
                  id="quickview-title"
                  className="font-display font-extrabold text-[26px] sm:text-[30px] leading-[1.08] tracking-[-0.025em] text-[var(--text-primary)]"
                >
                  {product.name}
                </h2>

                <p className="mt-2 text-[20px] font-medium text-[var(--text-primary)] tabular-nums">
                  {formatINR(product.price)}
                </p>

                <p className="mt-4 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                  {product.description}
                </p>

                <p className="mt-3 text-[13px] text-[var(--text-muted)]">
                  {product.modelInfo}
                </p>

                <div className="mt-6 pt-5 border-t border-[#171513]/12">
                  <span className="block text-[13px] font-medium text-[var(--text-primary)] mb-2.5">
                    Color: {selectedColor}
                  </span>
                  <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Choose color">
                    {product.colors.map((color) => {
                      const active = color.name === selectedColor;
                      return (
                        <button
                          key={color.name}
                          type="button"
                          onClick={() => setSelectedColor(color.name)}
                          aria-pressed={active}
                          className={`inline-flex items-center gap-2 px-3 py-1.5 border text-[13px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A] ${
                            active
                              ? 'border-[#171513] text-[var(--text-primary)] bg-[#ECE4D5] font-medium'
                              : 'border-[#171513]/18 text-[var(--text-muted)] bg-[#F6F1E7] hover:border-[#171513]/50 hover:text-[var(--text-primary)]'
                          }`}
                        >
                          <span
                            className="w-3 h-3 rounded-full border border-[#171513]/25"
                            style={{ backgroundColor: color.hex }}
                            aria-hidden="true"
                          />
                          <span>{color.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-[13px] font-medium text-[var(--text-primary)]">
                      Size
                    </span>
                    <a
                      href="#fit-guide"
                      onClick={onClose}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#C2411A] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
                    >
                      <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                      Fit guide
                    </a>
                  </div>
                  <div className="grid grid-cols-4 gap-2" role="group" aria-label="Choose size">
                    {product.sizes.map((size) => {
                      const active = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          aria-pressed={active}
                          className={`h-11 text-[14px] font-medium border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A] ${
                            active
                              ? 'bg-[#171513] text-[#F6F1E7] border-[#171513]'
                              : 'bg-[#F6F1E7] text-[var(--text-primary)] border-[#171513]/18 hover:border-[#171513]'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <dl className="mt-6 pt-5 border-t border-[#171513]/12 space-y-2 text-[13px]">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[var(--text-muted)] shrink-0">Fabric</dt>
                    <dd className="text-[var(--text-primary)] text-right">{product.fabric}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[var(--text-muted)] shrink-0">Collar</dt>
                    <dd className="text-[var(--text-primary)] text-right">{product.collar}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[var(--text-muted)] shrink-0">Care</dt>
                    <dd className="text-[var(--text-secondary)] text-right">{product.care}</dd>
                  </div>
                </dl>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className={`w-full h-12 flex items-center justify-center gap-2 text-[14px] font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A] ${
                  addedFeedback
                    ? 'bg-[#171513] text-[#F6F1E7]'
                    : 'bg-[#C2411A] text-[#FBF8F2] hover:bg-[#171513] hover:text-[#F6F1E7]'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    Added to bag
                  </>
                ) : (
                  <>Add to bag — {formatINR(product.price)}</>
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
