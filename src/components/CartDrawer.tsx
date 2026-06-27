'use client';

import React, { useState } from 'react';
import { useStore } from '@/context/StoreContext';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const {
    cart,
    removeFromCart,
    updateCartQuantity,
    applyCoupon,
    removeCoupon,
    appliedCoupon,
    getCartSubtotal,
    getCartDiscount,
    getCartTotal,
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    if (res.success) {
      setCouponInput('');
      setErrorMsg('');
    } else {
      setErrorMsg(res.message);
    }
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: 'easeInOut' }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-[#0F0F0F] border-l border-white/10 flex flex-col shadow-2xl text-white"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-gold" />
                <h2 className="text-lg font-bold tracking-widest uppercase">Your Bag</h2>
                <span className="text-xs bg-white/10 px-2 py-0.5 rounded-full font-mono">
                  {totalItems}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1 text-white/50 hover:text-white hover:bg-white/5 rounded-full transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <ShoppingBag className="w-12 h-12 text-white/20 stroke-[1]" />
                  <p className="text-white/40 tracking-wider text-sm">Your luxury bag is empty.</p>
                  <button
                    onClick={onClose}
                    className="px-5 py-2.5 bg-white text-black font-semibold text-xs tracking-widest uppercase hover:bg-white/90 transition-all rounded"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                cart.map((item, idx) => (
                  <div
                    key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}-${idx}`}
                    className="flex gap-4 p-4 rounded-lg bg-white/5 border border-white/5 hover:border-white/10 transition-all"
                  >
                    {/* Product Image placeholder or color block if none */}
                    <div className="w-20 h-20 bg-white/10 rounded relative overflow-hidden shrink-0 flex items-center justify-center">
                      {/* We'll use product category icons as quick illustrations before full image generation */}
                      <span className="text-xs font-mono text-white/50">{item.product.name.split(' ')[0]}</span>
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="text-sm font-semibold tracking-wide text-white">
                            {item.product.name}
                          </h3>
                          <span className="text-sm font-mono text-gold font-semibold">
                            ${item.product.price * item.quantity}
                          </span>
                        </div>
                        <p className="text-xs text-silver-muted mt-0.5 tracking-wide line-clamp-1">
                          {item.product.tagline}
                        </p>
                        
                        {/* Selected Variants */}
                        {(item.selectedSize || item.selectedColor) && (
                          <div className="flex gap-2 mt-1.5">
                            {item.selectedSize && (
                              <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded font-mono text-white/70">
                                Size: {item.selectedSize}
                              </span>
                            )}
                            {item.selectedColor && (
                              <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded font-mono text-white/70 flex items-center gap-1">
                                Color: {item.selectedColor}
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Quantity & Delete */}
                      <div className="flex justify-between items-center mt-3">
                        <div className="flex items-center border border-white/20 rounded bg-black/40">
                          <button
                            onClick={() =>
                              updateCartQuantity(
                                item.product.id,
                                item.quantity - 1,
                                item.selectedSize,
                                item.selectedColor
                              )
                            }
                            className="p-1 hover:text-gold transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-xs font-mono font-medium">{item.quantity}</span>
                          <button
                            onClick={() =>
                              updateCartQuantity(
                                item.product.id,
                                item.quantity + 1,
                                item.selectedSize,
                                item.selectedColor
                              )
                            }
                            className="p-1 hover:text-gold transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <button
                          onClick={() =>
                            removeFromCart(item.product.id, item.selectedSize, item.selectedColor)
                          }
                          className="text-white/40 hover:text-rose-400 p-1 transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer summary */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-[#0A0A0A] space-y-6">
                {/* Coupon Code Input */}
                <form onSubmit={handleApplyCoupon} className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="PROMO CODE"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="flex-1 bg-white/5 border border-white/10 rounded px-3 py-2 text-xs tracking-widest uppercase focus:outline-none focus:border-gold transition-colors"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 border border-gold hover:bg-gold hover:text-black font-semibold text-xs tracking-widest uppercase transition-all rounded text-gold"
                    >
                      Apply
                    </button>
                  </div>
                  {errorMsg && <p className="text-[10px] text-rose-400 font-medium">{errorMsg}</p>}

                  {/* Active Coupons Helper List */}
                  {appliedCoupon ? (
                    <div className="flex justify-between items-center bg-gold/10 border border-gold/20 px-3 py-1.5 rounded text-xs">
                      <span className="text-gold font-semibold tracking-wider">
                        Applied: {appliedCoupon.code} (-{appliedCoupon.discountPercentage}%)
                      </span>
                      <button
                        type="button"
                        onClick={removeCoupon}
                        className="text-white/50 hover:text-white"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="text-[10px] text-white/40 flex gap-2 overflow-x-auto py-1 no-scrollbar">
                      <span className="shrink-0">Try coupons:</span>
                      <span className="text-gold font-mono font-semibold">LUX20 (20% off)</span>
                      <span>|</span>
                      <span className="text-gold font-mono font-semibold">ELITE50 (50% off)</span>
                    </div>
                  )}
                </form>

                {/* Subtotals */}
                <div className="space-y-2.5 font-mono text-sm border-t border-white/5 pt-4">
                  <div className="flex justify-between text-silver-muted">
                    <span>Subtotal</span>
                    <span>${getCartSubtotal()}</span>
                  </div>
                  {appliedCoupon && (
                    <div className="flex justify-between text-emerald-400">
                      <span>Discount ({appliedCoupon.discountPercentage}%)</span>
                      <span>-${getCartDiscount()}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-white font-bold text-base border-t border-white/5 pt-2.5">
                    <span>Total</span>
                    <span className="text-gold">${getCartTotal()}</span>
                  </div>
                </div>

                {/* Checkout Link */}
                <Link
                  href="/checkout"
                  onClick={onClose}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-white text-black font-bold text-xs tracking-widest uppercase hover:bg-gold hover:text-black transition-all rounded shadow-md group"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
