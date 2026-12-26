import type {
  CartItem,
  ColorName,
  DrapePreference,
  FitRecommendation,
  GarmentSize,
  Product,
} from '../types/store';

export const HEIGHT_OPTIONS = [
  { id: '5-5', label: "5'5\" – 5'6\"", cm: 166 },
  { id: '5-7', label: "5'7\" – 5'8\"", cm: 171 },
  { id: '5-9', label: "5'9\" – 5'10\"", cm: 177 },
  { id: '5-11', label: "5'11\" – 6'0\"", cm: 182 },
  { id: '6-1', label: "6'1\" – 6'2\"", cm: 187 },
] as const;

export type HeightId = (typeof HEIGHT_OPTIONS)[number]['id'];

export const SIZE_SPECS: Record<
  GarmentSize,
  { chestCm: number; lengthCm: number; shoulderCm: number; sleeveCm: number }
> = {
  S: { chestCm: 112, lengthCm: 67, shoulderCm: 54, sleeveCm: 22 },
  M: { chestCm: 118, lengthCm: 70, shoulderCm: 57, sleeveCm: 23.5 },
  L: { chestCm: 124, lengthCm: 73, shoulderCm: 60, sleeveCm: 25 },
  XL: { chestCm: 130, lengthCm: 76, shoulderCm: 63, sleeveCm: 26.5 },
};

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function makeCartItemId(
  productId: string,
  color: ColorName,
  size: GarmentSize
): string {
  return `${productId}::${color}::${size}`;
}

export function addItemToCart(
  cart: CartItem[],
  product: Product,
  color: ColorName,
  size: GarmentSize
): CartItem[] {
  const id = makeCartItemId(product.id, color, size);
  const existing = cart.find((item) => item.id === id);

  if (existing) {
    return cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
  }

  return [
    ...cart,
    {
      id,
      productId: product.id,
      name: product.name,
      image: product.image,
      color,
      size,
      price: product.price,
      quantity: 1,
      gsm: product.gsm,
    },
  ];
}

export function updateCartItemQuantity(
  cart: CartItem[],
  itemId: string,
  delta: number
): CartItem[] {
  return cart
    .map((item) =>
      item.id === itemId
        ? { ...item, quantity: item.quantity + delta }
        : item
    )
    .filter((item) => item.quantity > 0);
}

export function removeCartItem(cart: CartItem[], itemId: string): CartItem[] {
  return cart.filter((item) => item.id !== itemId);
}

export function calculateCartSummary(
  cart: CartItem[],
  freeShippingThreshold: number
) {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const freeShippingProgress = Math.min(
    100,
    Math.round((subtotal / freeShippingThreshold) * 100)
  );
  const qualifiesForFreeShipping = subtotal >= freeShippingThreshold && subtotal > 0;
  const shippingFee = subtotal === 0 || qualifiesForFreeShipping ? 0 : 149;
  const grandTotal = subtotal + shippingFee;

  return {
    totalItems,
    subtotal,
    remainingForFreeShipping,
    freeShippingProgress,
    qualifiesForFreeShipping,
    shippingFee,
    grandTotal,
  };
}

export function calculateFitRecommendation(
  heightId: HeightId,
  drape: DrapePreference
): FitRecommendation {
  const table: Record<HeightId, Record<DrapePreference, GarmentSize>> = {
    '5-5': { tailored: 'S', oversized: 'M' },
    '5-7': { tailored: 'S', oversized: 'M' },
    '5-9': { tailored: 'M', oversized: 'L' },
    '5-11': { tailored: 'L', oversized: 'XL' },
    '6-1': { tailored: 'L', oversized: 'XL' },
  };

  const size = table[heightId][drape];
  const specs = SIZE_SPECS[size];
  const note =
    drape === 'tailored'
      ? 'Clean boxy width hitting mid-hip with structured shoulder drop.'
      : 'Maximum architectural volume with elbow-skimming sleeves.';

  return {
    size,
    ...specs,
    note,
  };
}

export function validateWaitlistEmail(email: string): {
  valid: boolean;
  error?: string;
} {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Enter an email address to join Drop 05.' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(trimmed)) {
    return { valid: false, error: 'Enter a valid email address.' };
  }
  return { valid: true };
}
