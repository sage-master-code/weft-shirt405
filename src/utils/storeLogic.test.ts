import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addItemToCart,
  calculateCartSummary,
  calculateFitRecommendation,
  formatINR,
  removeCartItem,
  updateCartItemQuantity,
  validateWaitlistEmail,
} from './storeLogic';
import { FREE_SHIPPING_THRESHOLD, PRODUCTS } from '../data/catalog';

test('formatINR formats Indian rupee prices cleanly', () => {
  assert.equal(formatINR(1899), '₹1,899');
  assert.equal(formatINR(2999), '₹2,999');
  assert.equal(formatINR(0), '₹0');
});

test('addItemToCart adds new line items and increments identical variant quantity', () => {
  const p = PRODUCTS[0];
  let cart = addItemToCart([], p, 'Obsidian', 'L');
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 1);

  cart = addItemToCart(cart, p, 'Obsidian', 'L');
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 2);

  cart = addItemToCart(cart, p, 'Bone', 'M');
  assert.equal(cart.length, 2);
});

test('updateCartItemQuantity and removeCartItem mutate immutably', () => {
  const p = PRODUCTS[0];
  let cart = addItemToCart([], p, 'Obsidian', 'L');
  const id = cart[0].id;

  cart = updateCartItemQuantity(cart, id, 2);
  assert.equal(cart[0].quantity, 3);

  cart = updateCartItemQuantity(cart, id, -3);
  assert.equal(cart.length, 0);

  cart = addItemToCart([], p, 'Obsidian', 'M');
  cart = removeCartItem(cart, cart[0].id);
  assert.equal(cart.length, 0);
});

test('calculateCartSummary computes free shipping threshold accurately', () => {
  const p = PRODUCTS[0]; // 1899
  let cart = addItemToCart([], p, 'Obsidian', 'L');
  let summary = calculateCartSummary(cart, FREE_SHIPPING_THRESHOLD);

  assert.equal(summary.subtotal, 1899);
  assert.equal(summary.remainingForFreeShipping, 1100);
  assert.equal(summary.qualifiesForFreeShipping, false);
  assert.equal(summary.shippingFee, 149);
  assert.equal(summary.grandTotal, 2048);

  cart = addItemToCart(cart, p, 'Obsidian', 'L'); // 3798
  summary = calculateCartSummary(cart, FREE_SHIPPING_THRESHOLD);
  assert.equal(summary.subtotal, 3798);
  assert.equal(summary.remainingForFreeShipping, 0);
  assert.equal(summary.qualifiesForFreeShipping, true);
  assert.equal(summary.shippingFee, 0);
  assert.equal(summary.grandTotal, 3798);
});

test('calculateFitRecommendation returns expected WĒFT® sizes and measurements', () => {
  const rec1 = calculateFitRecommendation('5-9', 'tailored');
  assert.equal(rec1.size, 'M');
  assert.equal(rec1.chestCm, 118);

  const rec2 = calculateFitRecommendation('5-9', 'oversized');
  assert.equal(rec2.size, 'L');
  assert.equal(rec2.lengthCm, 73);

  const rec3 = calculateFitRecommendation('6-1', 'oversized');
  assert.equal(rec3.size, 'XL');
});

test('validateWaitlistEmail rejects invalid inputs and accepts valid emails', () => {
  assert.equal(validateWaitlistEmail('').valid, false);
  assert.equal(validateWaitlistEmail('not-an-email').valid, false);
  assert.equal(validateWaitlistEmail('creator@weft.studio').valid, true);
});
