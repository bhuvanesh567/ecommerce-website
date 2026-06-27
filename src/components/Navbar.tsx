'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useStore } from '@/context/StoreContext';
import { Search, Heart, ShoppingBag, Settings, X } from 'lucide-react';
import CartDrawer from './CartDrawer';
import { AnimatePresence, motion } from 'framer-motion';

export default function Navbar() {
  const pathname = usePathname();
  const { cart, wishlist, products } = useStore();
  
  const [isCartOpen, setCartOpen] = useState(false);
  const [isSearchFocused, setSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);

  // Detect scroll to style navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Compute search results dynamically to avoid setState in effect
  const searchResults = searchQuery.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlist.length;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'py-3.5 bg-black/80 backdrop-blur-md border-b border-white/5'
            : 'py-5 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            className="text-xl font-bold tracking-[0.25em] text-white hover:text-gold transition-colors font-mono"
          >
            LUXORA
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-widest uppercase">
            <Link
              href="/"
              className={`hover:text-gold transition-colors ${
                pathname === '/' ? 'text-white border-b border-white/40 pb-0.5' : 'text-silver-muted'
              }`}
            >
              Home
            </Link>
            <Link
              href="/shop"
              className={`hover:text-gold transition-colors ${
                pathname === '/shop' ? 'text-white border-b border-white/40 pb-0.5' : 'text-silver-muted'
              }`}
            >
              Collections
            </Link>
            <Link
              href="/admin"
              className={`hover:text-gold transition-colors flex items-center gap-1 ${
                pathname === '/admin' ? 'text-white border-b border-white/40 pb-0.5' : 'text-silver-muted'
              }`}
            >
              Dashboard
              <Settings className="w-3.5 h-3.5 opacity-60" />
            </Link>
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-4 flex-1 md:flex-initial justify-end max-w-sm">
            {/* Expanded Search Bar */}
            <div className="relative flex-1 max-w-[180px] md:max-w-[240px]">
              <div className="relative flex items-center">
                <Search className="absolute left-3 w-4 h-4 text-white/40 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search collections..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-gold rounded-full pl-9 pr-8 py-1.5 text-xs text-white placeholder-white/30 focus:outline-none transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 text-white/40 hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Search Results Dropdown */}
              <AnimatePresence>
                {isSearchFocused && searchQuery && (
                  <>
                    {/* Click backdrop to blur search */}
                    <div
                      className="fixed inset-0 z-40 bg-transparent"
                      onClick={() => setSearchFocused(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute left-0 right-0 mt-2 z-50 glass rounded-lg overflow-hidden shadow-2xl p-2 w-[280px] md:w-[320px]"
                    >
                      <div className="max-h-[300px] overflow-y-auto space-y-1 no-scrollbar">
                        {searchResults.length === 0 ? (
                          <div className="p-3 text-center text-xs text-white/40 tracking-wider">
                            No products found.
                          </div>
                        ) : (
                          searchResults.map((product) => (
                            <Link
                              key={product.id}
                              href={`/shop?product=${product.id}`}
                              onClick={() => {
                                setSearchFocused(false);
                                setSearchQuery('');
                              }}
                              className="flex items-center gap-3 p-2 rounded hover:bg-white/5 transition-colors text-left group"
                            >
                              <div className="w-10 h-10 bg-white/10 rounded flex items-center justify-center text-[10px] font-mono shrink-0">
                                {product.category[0]}
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="text-xs font-semibold text-white group-hover:text-gold transition-colors truncate">
                                  {product.name}
                                </h4>
                                <p className="text-[10px] text-silver-muted truncate">
                                  {product.tagline}
                                </p>
                              </div>
                              <span className="text-xs font-mono font-medium text-gold shrink-0">
                                ${product.price}
                              </span>
                            </Link>
                          ))
                        )}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Wishlist Link */}
            <Link
              href="/shop?filter=wishlist"
              className="relative p-1.5 text-white/80 hover:text-rose-400 transition-colors"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-rose-500 text-white font-mono text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart trigger */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-1.5 text-white/80 hover:text-gold transition-colors"
              title="Cart Bag"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-gold text-black font-mono text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                  {totalCartItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
