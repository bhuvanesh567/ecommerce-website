'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/context/StoreContext';
import { CreditCard, Truck, Mail, User, ShieldCheck, Sparkles, CheckCircle2, Ticket } from 'lucide-react';
import Link from 'next/link';
import { Order } from '@/lib/mockDb';

export default function CheckoutPage() {
  const router = useRouter();
  const {
    cart,
    appliedCoupon,
    getCartSubtotal,
    getCartDiscount,
    getCartTotal,
    createOrder,
    coupons,
    applyCoupon,
    removeCoupon,
    addToast,
  } = useStore();

  // Form states
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // UI state
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderCompleted, setOrderCompleted] = useState<Order | null>(null);

  // Redirect if cart is empty and order isn't completed
  useEffect(() => {
    if (cart.length === 0 && !orderCompleted) {
      router.push('/shop');
    }
  }, [cart, orderCompleted, router]);

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name || !address || !cardNumber || !cardExpiry || !cardCvv) {
      addToast('Please fill in all checkout fields.', 'error');
      return;
    }

    setIsProcessing(true);

    // Simulate luxury bank clearance processing
    setTimeout(async () => {
      try {
        const order = createOrder(name, email, address);
        setOrderCompleted(order);
        setIsProcessing(false);

        // Fire confetti
        const confetti = (await import('canvas-confetti')).default;
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#D4AF37', '#FAFAFA', '#AEAEB2', '#1C1C1E'],
        });
        
        addToast('Acquisition completed successfully.', 'success');
      } catch {
        setIsProcessing(false);
        addToast('Transaction clearance failed.', 'error');
      }
    }, 2800);
  };

  const handleCouponSelect = (code: string) => {
    applyCoupon(code);
  };

  if (orderCompleted) {
    return (
      <div className="w-full bg-[#050505] min-h-screen text-white flex items-center justify-center py-20 px-6">
        <div className="max-w-2xl w-full glass rounded-lg border border-white/10 p-8 md:p-12 text-center space-y-8 glow-gold">
          <div className="w-16 h-16 bg-gold/10 border border-gold/30 rounded-full flex items-center justify-center mx-auto text-gold animate-bounce">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-3">
            <span className="text-gold text-[10px] font-bold tracking-[0.25em] uppercase font-mono">
              Acquisition Confirmed
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-widest uppercase">
              Thank You For Your Order
            </h1>
            <p className="text-xs text-silver-muted leading-relaxed tracking-wider max-w-md mx-auto">
              Your payment has cleared. An encrypted receipt and digital certificate of authenticity have been sent to <span className="text-white font-semibold">{orderCompleted.email}</span>.
            </p>
          </div>

          {/* Receipt Info */}
          <div className="bg-white/5 border border-white/5 rounded-lg p-6 text-left space-y-4 max-w-md mx-auto font-mono text-xs">
            <div className="flex justify-between border-b border-white/5 pb-2.5">
              <span className="text-silver-muted">Order ID</span>
              <span className="text-white font-bold">{orderCompleted.id}</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-2.5">
              <span className="text-silver-muted">Tracking Code</span>
              <span className="text-gold font-bold">{orderCompleted.trackingNumber}</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-2.5">
              <span className="text-silver-muted">Recipient</span>
              <span className="text-white">{orderCompleted.name}</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-2.5">
              <span className="text-silver-muted">Shipping Service</span>
              <span className="text-white">White-Glove Insured Express</span>
            </div>
            <div className="flex justify-between pt-1 font-bold text-sm">
              <span className="text-silver-muted">Amount Paid</span>
              <span className="text-gold">${orderCompleted.total}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <Link
              href="/admin?tab=orders"
              className="flex-1 py-3.5 bg-white text-black hover:bg-gold hover:text-black font-bold text-xs tracking-widest uppercase transition-all rounded text-center"
            >
              Track Order Status
            </Link>
            <Link
              href="/shop"
              className="flex-1 py-3.5 border border-white/10 hover:border-white/30 text-white font-bold text-xs tracking-widest uppercase transition-all rounded text-center bg-white/5"
            >
              Continue Browsing
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#050505] min-h-screen text-white py-12 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Cart & Summary */}
        <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-24">
          <div className="space-y-2">
            <Link href="/shop" className="text-xs text-silver-muted hover:text-white transition-colors">
              ← Return to bag
            </Link>
            <h1 className="text-2xl font-extrabold tracking-widest uppercase text-white">Order Summary</h1>
          </div>

          {/* Cart item review list */}
          <div className="glass rounded-lg border border-white/5 p-6 space-y-4 max-h-[300px] overflow-y-auto no-scrollbar">
            {cart.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center gap-4 text-xs font-mono border-b border-white/5 pb-3">
                <div className="min-w-0">
                  <p className="text-white font-bold uppercase truncate">{item.product.name}</p>
                  <p className="text-[10px] text-silver-muted mt-0.5">
                    Qty: {item.quantity} {item.selectedSize ? `| Size: ${item.selectedSize}` : ''} {item.selectedColor ? `| Color: ${item.selectedColor}` : ''}
                  </p>
                </div>
                <span className="text-gold shrink-0 font-bold">${item.product.price * item.quantity}</span>
              </div>
            ))}
          </div>

          {/* Luxury coupons prompt list */}
          <div className="glass rounded-lg border border-white/5 p-6 space-y-4">
            <h4 className="text-[10px] font-bold tracking-widest uppercase text-white/50 flex items-center gap-2">
              <Ticket className="w-4 h-4 text-gold" /> Exclusive Incentives
            </h4>
            <div className="grid grid-cols-1 gap-2.5">
              {coupons.map((coupon) => (
                <button
                  type="button"
                  key={coupon.code}
                  onClick={() => handleCouponSelect(coupon.code)}
                  className={`p-3 rounded border text-left flex justify-between items-center transition-all ${
                    appliedCoupon?.code === coupon.code
                      ? 'border-gold bg-gold/10'
                      : 'border-white/5 bg-white/5 hover:border-white/20'
                  }`}
                >
                  <div>
                    <p className="text-xs font-mono font-bold text-white">{coupon.code}</p>
                    <p className="text-[10px] text-silver-muted mt-0.5 font-medium">{coupon.description}</p>
                  </div>
                  <span className="text-xs font-mono font-bold text-gold shrink-0">
                    {coupon.discountPercentage}% OFF
                  </span>
                </button>
              ))}
            </div>

            {appliedCoupon && (
              <div className="flex justify-between items-center border-t border-white/5 pt-4">
                <span className="text-xs text-silver-light font-medium">Applied Code: <span className="font-mono text-gold font-bold">{appliedCoupon.code}</span></span>
                <button
                  type="button"
                  onClick={removeCoupon}
                  className="text-[10px] text-rose-400 font-medium tracking-widest uppercase hover:underline"
                >
                  Remove
                </button>
              </div>
            )}
          </div>

          {/* Cost Totals */}
          <div className="glass rounded-lg border border-white/5 p-6 space-y-3 font-mono text-xs">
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
            <div className="flex justify-between text-silver-muted">
              <span>Shipping (Insured Premium)</span>
              <span className="text-emerald-400">FREE</span>
            </div>
            <div className="flex justify-between text-white font-bold text-base border-t border-white/5 pt-3">
              <span>Order Total</span>
              <span className="text-gold font-bold">${getCartTotal()}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Checkout Form (Stripe Mock) */}
        <form onSubmit={handlePay} className="lg:col-span-7 glass rounded-lg border border-white/10 p-8 space-y-6">
          <div className="border-b border-white/5 pb-4">
            <h2 className="text-lg font-bold tracking-widest uppercase flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-gold" /> Encrypted Payment Details
            </h2>
            <p className="text-[10px] text-silver-muted tracking-wide mt-1">
              Secure payment processing powered by Luxora Vault clearance.
            </p>
          </div>

          {/* Customer & Shipping Details */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold tracking-widest uppercase text-white/50 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" /> Billing & Shipping
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-widest uppercase text-white/50">Email Address</label>
                <input
                  type="email"
                  placeholder="name@exclusive.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-gold rounded px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-widest uppercase text-white/50">Recipient Full Name</label>
                <div className="relative flex items-center">
                  <User className="absolute left-3 w-4 h-4 text-white/40 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Bhuvanesh"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-gold rounded pl-10 pr-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none transition-colors"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest uppercase text-white/50">Shipping Destination Address</label>
              <div className="relative flex items-center">
                <Truck className="absolute left-3 w-4 h-4 text-white/40 pointer-events-none" />
                <input
                  type="text"
                  placeholder="123 Luxury Boulevard, Staging City, 10001"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                  className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-gold rounded pl-10 pr-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Credit Card Details */}
          <div className="space-y-4 border-t border-white/5 pt-6">
            <h3 className="text-xs font-bold tracking-widest uppercase text-white/50 flex items-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5" /> Card Information
            </h3>

            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest uppercase text-white/50">Cardholder Name</label>
              <input
                type="text"
                placeholder="BHUVANESH"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                required
                className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-gold rounded px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none transition-colors uppercase font-mono"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest uppercase text-white/50">Card Number</label>
              <input
                type="text"
                maxLength={19}
                placeholder="4111 2222 3333 4444"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                required
                className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-gold rounded px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none transition-colors font-mono"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-widest uppercase text-white/50">Expiration</label>
                <input
                  type="text"
                  maxLength={5}
                  placeholder="MM/YY"
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                  required
                  className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-gold rounded px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none transition-colors font-mono"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-widest uppercase text-white/50">CVV</label>
                <input
                  type="password"
                  maxLength={4}
                  placeholder="•••"
                  value={cardCvv}
                  onChange={(e) => setCardCvv(e.target.value)}
                  required
                  className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-gold rounded px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none transition-colors font-mono"
                />
              </div>
            </div>
          </div>

          {/* Secure indicator */}
          <div className="flex items-center gap-2 text-[10px] text-white/40 font-medium font-mono border-t border-white/5 pt-4">
            <ShieldCheck className="w-4 h-4 text-gold" />
            <span>256-BIT SSL CLIENT ENCRYPTION SECURE TRANSACTION</span>
          </div>

          {/* Pay Button */}
          <button
            type="submit"
            disabled={isProcessing}
            className="w-full py-4 bg-white text-black hover:bg-gold font-bold text-xs tracking-[0.2em] uppercase transition-all rounded shadow-md flex items-center justify-center gap-2.5 disabled:bg-white/10 disabled:text-white/30 disabled:cursor-not-allowed group cursor-pointer"
          >
            {isProcessing ? (
              <>
                <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                Clearing Transaction...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" /> Pay ${getCartTotal()}
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
