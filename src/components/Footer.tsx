'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import { ArrowRight, Mail } from 'lucide-react';

export default function Footer() {
  const { addToast } = useStore();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    // Simulate luxury list signup
    addToast('Welcome to the Luxora Circle. You are subscribed.', 'success');
    setEmail('');
  };

  return (
    <footer className="bg-[#050505] border-t border-white/5 text-white/90 pt-16 pb-12 mt-auto">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand Overview */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold tracking-[0.25em] text-white uppercase font-mono">LUXORA</h3>
          <p className="text-xs text-silver-muted leading-relaxed tracking-wider max-w-sm">
            Experience the future of luxury retail. We deliver premium, design-forward products engineered to elevate your daily routine, backed by concierge support and priority shipping.
          </p>
        </div>

        {/* Collections links */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold tracking-widest uppercase text-white/50">Collections</h4>
          <ul className="space-y-2 text-xs font-medium tracking-wide">
            <li>
              <Link href="/shop?category=Fashion" className="text-silver-muted hover:text-gold transition-colors">
                Avant-Garde Fashion
              </Link>
            </li>
            <li>
              <Link href="/shop?category=Tech" className="text-silver-muted hover:text-gold transition-colors">
                Elite Technology
              </Link>
            </li>
            <li>
              <Link href="/shop?category=Lifestyle" className="text-silver-muted hover:text-gold transition-colors">
                Premium Lifestyle
              </Link>
            </li>
            <li>
              <Link href="/shop" className="text-silver-muted hover:text-gold transition-colors">
                All Masterpieces
              </Link>
            </li>
          </ul>
        </div>

        {/* Concierge Support */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold tracking-widest uppercase text-white/50">Concierge</h4>
          <ul className="space-y-2 text-xs font-medium tracking-wide">
            <li>
              <Link href="/admin" className="text-silver-muted hover:text-gold transition-colors">
                Order Tracking
              </Link>
            </li>
            <li>
              <span className="text-silver-muted cursor-pointer hover:text-gold transition-colors">
                Virtual Assistant Chat
              </span>
            </li>
            <li>
              <span className="text-silver-muted cursor-pointer hover:text-gold transition-colors">
                Complimentary Shipping
              </span>
            </li>
            <li>
              <span className="text-silver-muted cursor-pointer hover:text-gold transition-colors">
                Complimentary Returns
              </span>
            </li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold tracking-widest uppercase text-white/50">The Circle</h4>
          <p className="text-xs text-silver-muted leading-relaxed tracking-wider">
            Subscribe to receive exclusive access to limited-edition drops and priority sales.
          </p>
          <form onSubmit={handleSubscribe} className="space-y-2">
            <div className="relative flex items-center">
              <Mail className="absolute left-3 w-4 h-4 text-white/40 pointer-events-none" />
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-gold rounded pl-10 pr-10 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none transition-all"
              />
              <button
                type="submit"
                className="absolute right-2 p-1.5 bg-white text-black hover:bg-gold hover:text-black rounded transition-all"
                aria-label="Subscribe"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-white/5 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-white/40 tracking-wider">
        <p>© {new Date().getFullYear()} Luxora Inc. All rights reserved.</p>
        <div className="flex gap-6 uppercase">
          <span className="cursor-pointer hover:text-white transition-colors">Privacy Policy</span>
          <span className="cursor-pointer hover:text-white transition-colors">Terms of Service</span>
          <span className="cursor-pointer hover:text-white transition-colors">Accessibility</span>
        </div>
      </div>
    </footer>
  );
}
