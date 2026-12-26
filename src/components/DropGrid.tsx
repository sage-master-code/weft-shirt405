import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CATEGORY_FILTERS, PRODUCTS } from '../data/catalog';
import type { CategoryFilter, ColorName, GarmentSize, Product } from '../types/store';
import { formatINR } from '../utils/storeLogic';
import { EditorialImage } from './EditorialImage';
import { MaskedLines } from './MaskedText';

interface DropGridProps {
  onSelectProduct: (product: Product, color: ColorName) => void;
  onQuickAdd: (product: Product, color: ColorName, size: GarmentSize) => void;
}

function getInitialCategory(): CategoryFilter {
  if (typeof window === 'undefined') return 'ALL';
  const param = new URLSearchParams(window.location.search).get('category');
  const match = CATEGORY_FILTERS.find(
    (c) => c.id.toLowerCase() === param?.toLowerCase()
  );
  return match ? match.id : 'ALL';
}

export const DropGrid: React.FC<DropGridProps> = ({
  onSelectProduct,
  onQuickAdd,
}) => {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>(getInitialCategory);
  const [selectedColors, setSelectedColors] = useState<Record<string, ColorName>>(() =>
    Object.fromEntries(PRODUCTS.map((p) => [p.id, p.defaultColor]))
  );
  const [justAddedKey, setJustAddedKey] = useState<string | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Persist active filter in URL so filtered views are shareable & survive refresh
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if (activeCategory === 'ALL') {
      url.searchParams.delete('category');
    } else {
      url.searchParams.set('category', activeCategory.toLowerCase());
    }
    window.history.replaceState({}, '', url.toString());
  }, [activeCategory]);

  const filteredProducts =
    activeCategory === 'ALL'
      ? PRODUCTS
      : PRODUCTS.filter(
          (product) =>
            product.category === activeCategory ||
            product.tags.includes(activeCategory)
        );

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex = index;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % CATEGORY_FILTERS.length;
    else if (e.key === 'ArrowLeft')
      nextIndex = (index - 1 + CATEGORY_FILTERS.length) % CATEGORY_FILTERS.length;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = CATEGORY_FILTERS.length - 1;
    else return;

    e.preventDefault();
    const nextCat = CATEGORY_FILTERS[nextIndex].id;
    setActiveCategory(nextCat);
    tabRefs.current[nextIndex]?.focus();
  };

  const handleQuickAdd = (product: Product, size: GarmentSize) => {
    const color = selectedColors[product.id] ?? product.defaultColor;
    onQuickAdd(product, color, size);
    const key = `${product.id}-${size}`;
    setJustAddedKey(key);
    window.setTimeout(() => {
      setJustAddedKey((curr) => (curr === key ? null : curr));
    }, 900);
  };

  const handleSwatchSelect = (productId: string, colorName: ColorName) => {
    setSelectedColors((prev) => ({ ...prev, [productId]: colorName }));
  };

  return (
    <section
      id="drop-04"
      className="relative w-full bg-[#F6F1E7] border-b border-[#171513]/12 py-20 md:py-28 scroll-mt-16"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        {/* Header + Keyboard-Accessible Tablist */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#171513]/12">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#C2411A] mb-2">
              Limited Batch · 300 Pieces
            </p>
            <MaskedLines
              as="h2"
              lines={['Drop 04']}
              className="font-display font-extrabold text-[#171513] tracking-[-0.03em] leading-[1.0] text-[clamp(2rem,3.4vw,3.1rem)]"
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter collection by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#EFE8DA] border border-[#171513]/12 self-start lg:self-end"
          >
            {CATEGORY_FILTERS.map((cat, idx) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`drop-tab-${cat.id.toLowerCase().replace(/\s+/g, '-')}`}
                  aria-selected={isActive}
                  aria-controls="drop-products-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveCategory(cat.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`relative px-4 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A] ${
                    isActive
                      ? 'text-[#F6F1E7]'
                      : 'text-[#524C44] hover:text-[#171513]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="drop-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 bg-[#171513]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Product Grid (native sibling buttons — zero nested interactive elements) */}
        <motion.div
          id="drop-products-panel"
          role="tabpanel"
          aria-labelledby={`drop-tab-${activeCategory.toLowerCase().replace(/\s+/g, '-')}`}
          tabIndex={0}
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 pt-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2411A]"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => {
              const activeColorName =
                selectedColors[product.id] ?? product.defaultColor;
              const activeColor =
                product.colors.find((c) => c.name === activeColorName) ??
                product.colors[0];

              return (
                <motion.article
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.18 } }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  aria-labelledby={`product-title-${product.id}`}
                  data-testid={`product-card-${product.id}`}
                  className="group flex flex-col bg-[#FBF8F2] border border-[#171513]/12 hover:border-[#171513]/30 transition-colors duration-200"
                >
                  {/* Primary clickable product image button */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EFE8DA]">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product, activeColorName)}
                      aria-label={`View details for ${product.name}`}
                      className="block w-full h-full cursor-pointer text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#C2411A]"
                    >
                      <EditorialImage
                        src={product.image}
                        alt={`${product.name} in ${activeColorName}`}
                        objectPosition={product.objectPosition}
                        fallbackLabel={product.name}
                        fallbackMeta={product.fit}
                        imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        style={
                          activeColor.swatchFilter && activeColorName !== product.defaultColor
                            ? { filter: activeColor.swatchFilter }
                            : undefined
                        }
                      />
                    </button>

                    {/* Badge shown only as low-stock exception (<= 6 remaining) */}
                    {product.remaining <= 6 && (
                      <span className="absolute top-3.5 right-3.5 font-mono text-[11px] font-medium text-[#FBF8F2] bg-[#C2411A] px-2.5 py-1 tabular-nums pointer-events-none">
                        {product.remaining} left
                      </span>
                    )}
                  </div>

                  {/* Card Details + Sibling Interactive Controls */}
                  <div className="p-5 flex flex-col flex-1 justify-between gap-4 border-t border-[#171513]/10">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product, activeColorName)}
                      aria-label={`View details for ${product.name}`}
                      className="text-left w-full cursor-pointer group/title focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <h3
                          id={`product-title-${product.id}`}
                          className="text-[16px] font-semibold text-[#171513] group-hover/title:text-[#C2411A] transition-colors truncate"
                        >
                          {product.name}
                        </h3>
                        <span className="font-mono text-[14px] font-medium text-[#171513] tabular-nums shrink-0">
                          {formatINR(product.price)}
                        </span>
                      </div>
                      <p className="text-[14px] text-[#524C44] mt-1 line-clamp-1">
                        {product.subtitle}
                      </p>
                    </button>

                    {/* Color swatches */}
                    <div
                      className="flex items-center gap-2.5"
                      role="group"
                      aria-label={`Select color for ${product.name}`}
                    >
                      {product.colors.map((color) => {
                        const selected = color.name === activeColorName;
                        return (
                          <button
                            key={color.name}
                            type="button"
                            onClick={() => handleSwatchSelect(product.id, color.name)}
                            aria-label={`${color.name} color for ${product.name}`}
                            aria-pressed={selected}
                            title={color.name}
                            className={`w-6 h-6 rounded-full cursor-pointer transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A] ${
                              selected
                                ? 'ring-2 ring-[#171513] ring-offset-2 ring-offset-[#FBF8F2]'
                                : 'ring-1 ring-[#171513]/28'
                            }`}
                            style={{ backgroundColor: color.hex }}
                          />
                        );
                      })}
                      <span className="ml-1 text-[13px] text-[#524C44]">
                        {activeColorName}
                      </span>
                    </div>

                    {/* Always-accessible quick-add size row */}
                    <div className="pt-3 border-t border-[#171513]/10">
                      <div
                        className="grid grid-cols-4 gap-2"
                        role="group"
                        aria-label={`Quick add size for ${product.name}`}
                      >
                        {product.sizes.map((size) => {
                          const isJustAdded = justAddedKey === `${product.id}-${size}`;
                          return (
                            <button
                              key={size}
                              type="button"
                              onClick={() => handleQuickAdd(product, size)}
                              aria-label={`Add ${product.name}, size ${size} to bag`}
                              className={`h-9 font-mono text-[12px] font-medium border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A] ${
                                isJustAdded
                                  ? 'bg-[#C2411A] border-[#C2411A] text-[#FBF8F2]'
                                  : 'bg-[#F6F1E7] border-[#171513]/18 text-[#171513] hover:bg-[#171513] hover:text-[#F6F1E7]'
                              }`}
                            >
                              {isJustAdded ? 'ADDED' : size}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
