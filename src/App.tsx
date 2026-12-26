import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { BagDrawer } from './components/BagDrawer';
import { CraftAnatomy } from './components/CraftAnatomy';
import { DropGrid } from './components/DropGrid';
import { FigmaExportModal } from './components/FigmaExportModal';
import { FitFinder } from './components/FitFinder';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LookbookGallery } from './components/LookbookGallery';
import { QuickViewModal } from './components/QuickViewModal';
import { SocialProofBento } from './components/SocialProofBento';
import { VelocityMarquee } from './components/VelocityMarquee';
import { WaitlistFooter } from './components/WaitlistFooter';
import type { CartItem, ColorName, GarmentSize, Product } from './types/store';
import { PRODUCTS } from './data/catalog';
import {
  addItemToCart,
  removeCartItem,
  updateCartItemQuantity,
} from './utils/storeLogic';

const CART_STORAGE_KEY = 'weft_drop04_bag_v1';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isFigmaExportOpen, setIsFigmaExportOpen] = useState(false);
  const [quickView, setQuickView] = useState<{
    product: Product | null;
    color: ColorName;
  }>({ product: null, color: 'Obsidian' });

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota failures
    }
  }, [cart]);

  const totalBagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToBag = (
    product: Product,
    color: ColorName,
    size: GarmentSize
  ) => {
    setCart((prev) => addItemToCart(prev, product, color, size));
    setIsBagOpen(true);
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setCart((prev) => updateCartItemQuantity(prev, itemId, delta));
  };

  const handleRemoveItem = (itemId: string) => {
    setCart((prev) => removeCartItem(prev, itemId));
  };

  const handleClearBag = () => {
    setCart([]);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleInspectHeroTee = (color: 'Obsidian' | 'Bone' | 'Olive') => {
    const monolith = PRODUCTS.find((p) => p.id === 'monolith-320') ?? PRODUCTS[0];
    setQuickView({ product: monolith, color });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#F6F1E7] text-[#171513] selection:bg-[#C2411A] selection:text-[#FBF8F2]">
        <a
          href="#drop-04"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:bg-[#C2411A] focus:text-[#FBF8F2] focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>

        <Header
          bagCount={totalBagCount}
          onOpenBag={() => setIsBagOpen(true)}
        />

        <main id="main-content">
          {/* Pinned 100svh Full-Garment Hero Showcase */}
          <Hero
            onShopDrop={() => scrollToSection('drop-04')}
            onInspectTee={handleInspectHeroTee}
          />

          {/* Rising Editorial Curtain Sheet gliding over the pinned hero */}
          <div className="relative z-10 bg-[#F6F1E7] rounded-t-[28px] md:rounded-t-[40px] shadow-[0_-24px_60px_rgba(23,21,19,0.08)] border-t border-[#171513]/10 overflow-x-clip">
            <VelocityMarquee />

            <DropGrid
              onSelectProduct={(product, color) =>
                setQuickView({ product, color })
              }
              onQuickAdd={handleAddToBag}
            />

            <CraftAnatomy onOpenFigmaExport={() => setIsFigmaExportOpen(true)} />

            <LookbookGallery
              onShopLook={(product) =>
                setQuickView({ product, color: product.defaultColor })
              }
            />

            <FitFinder />

            <SocialProofBento />

            <WaitlistFooter onOpenFigmaExport={() => setIsFigmaExportOpen(true)} />
          </div>
        </main>

        <QuickViewModal
          product={quickView.product}
          initialColor={quickView.color}
          onClose={() => setQuickView((prev) => ({ ...prev, product: null }))}
          onAddToBag={handleAddToBag}
        />

        <BagDrawer
          open={isBagOpen}
          items={cart}
          onClose={() => setIsBagOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearBag={handleClearBag}
        />

        <FigmaExportModal
          open={isFigmaExportOpen}
          onClose={() => setIsFigmaExportOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
