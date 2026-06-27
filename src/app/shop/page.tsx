'use client';

import React, { useState, useEffect, Suspense, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useStore } from '@/context/StoreContext';
import { Product } from '@/lib/mockDb';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Search, SlidersHorizontal, Check, X, ShoppingCart, ArrowLeft, Star } from 'lucide-react';

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { products, addToCart, wishlist, toggleWishlist, isInWishlist } = useStore();

  // Filter states
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<number>(15000);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showInStockOnly, setShowInStockOnly] = useState<boolean>(false);
  const [onlyWishlist, setOnlyWishlist] = useState<boolean>(false);

  // Selected Product for Detail Modal
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [buyQuantity, setBuyQuantity] = useState<number>(1);

  const handleOpenDetails = useCallback((product: Product) => {
    setActiveProduct(product);
    setSelectedSize(product.sizeOptions ? product.sizeOptions[0] : '');
    setSelectedColor(product.colorOptions ? product.colorOptions[0].name : '');
    setBuyQuantity(1);
    
    // Set URL parameter without full refresh
    router.push(`/shop?product=${product.id}`, { scroll: false });
  }, [router]);

  // Read URL parameters (deferred to prevent synchronous setState in effect warning and hoisted below handleOpenDetails)
  useEffect(() => {
    const timer = setTimeout(() => {
      const category = searchParams.get('category');
      if (category) {
        setSelectedCategory(category);
      }

      const search = searchParams.get('search');
      if (search) {
        setSearchQuery(search);
      }

      const filter = searchParams.get('filter');
      if (filter === 'wishlist') {
        setOnlyWishlist(true);
      } else {
        setOnlyWishlist(false);
      }

      const productId = searchParams.get('product');
      if (productId) {
        const prod = products.find((p) => p.id === productId);
        if (prod) {
          handleOpenDetails(prod);
        }
      }
    }, 0);

    return () => clearTimeout(timer);
  }, [searchParams, products, handleOpenDetails]);

  const handleCloseDetails = () => {
    setActiveProduct(null);
    router.push('/shop', { scroll: false });
  };

  const handleAddToCart = () => {
    if (!activeProduct) return;
    addToCart(activeProduct, buyQuantity, selectedSize, selectedColor);
    handleCloseDetails();
  };

  // Filter products
  const filteredProducts = products.filter((p) => {
    // Search query filter
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Category filter
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    
    // Price filter
    const matchesPrice = p.price <= priceRange;
    
    // Stock filter
    const matchesStock = !showInStockOnly || p.stock > 0;
    
    // Wishlist filter
    const matchesWishlist = !onlyWishlist || wishlist.some((item) => item.id === p.id);

    return matchesSearch && matchesCategory && matchesPrice && matchesStock && matchesWishlist;
  });

  return (
    <div className="w-full bg-[#050505] min-h-screen text-white py-12 px-6">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header Title */}
        <div className="border-b border-white/5 pb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="space-y-2">
            <span className="text-gold text-[10px] font-bold tracking-[0.25em] uppercase block">
              Luxora Vault
            </span>
            <h1 className="text-3xl font-extrabold tracking-widest uppercase">
              {onlyWishlist ? 'Your Wishlist' : 'The Curated Collection'}
            </h1>
            <p className="text-xs text-silver-muted tracking-wide font-medium">
              {onlyWishlist
                ? 'Your handpicked selections of premium luxury goods.'
                : 'Browse our collection of timepieces, cashmere, titanium audio, and travel gear.'}
            </p>
          </div>

          {onlyWishlist && (
            <button
              onClick={() => {
                setOnlyWishlist(false);
                router.push('/shop');
              }}
              className="text-xs text-gold hover:underline flex items-center gap-1 border border-gold/20 px-3 py-1.5 rounded bg-gold/5"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to All Products
            </button>
          )}
        </div>

        {/* Catalog Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 items-start">
          {/* Left filter side panel */}
          <div className="glass rounded-lg border border-white/5 p-6 space-y-8 sticky top-24">
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <span className="text-xs font-bold tracking-widest uppercase flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-gold" /> Filter Settings
              </span>
              {(selectedCategory !== 'All' || priceRange < 15000 || searchQuery || showInStockOnly) && (
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setPriceRange(15000);
                    setSearchQuery('');
                    setShowInStockOnly(false);
                  }}
                  className="text-[10px] text-gold tracking-widest uppercase hover:underline"
                >
                  Reset
                </button>
              )}
            </div>

            {/* Live Search */}
            <div className="space-y-3">
              <label className="text-[10px] font-bold tracking-widest uppercase text-white/50">Search</label>
              <div className="relative flex items-center">
                <Search className="absolute left-3 w-3.5 h-3.5 text-white/40 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 hover:border-white/20 focus:border-gold rounded py-2 pl-9 pr-4 text-xs focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Categories list */}
            <div className="space-y-3">
              <label className="text-[10px] font-bold tracking-widest uppercase text-white/50 block">Category</label>
              <div className="flex flex-wrap lg:flex-col gap-2">
                {['All', 'Fashion', 'Tech', 'Lifestyle'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-2 text-left text-xs tracking-wider rounded font-medium transition-all ${
                      selectedCategory === cat
                        ? 'bg-white text-black font-semibold'
                        : 'bg-white/5 hover:bg-white/10 text-white/80'
                    }`}
                  >
                    {cat === 'All' ? 'All Divisions' : cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Price slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-[10px] font-bold tracking-widest uppercase text-white/50">
                <span>Max Price</span>
                <span className="text-gold font-mono font-semibold">${priceRange}</span>
              </div>
              <input
                type="range"
                min="100"
                max="15000"
                step="100"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-gold"
              />
              <div className="flex justify-between text-[9px] text-white/30 font-mono">
                <span>$100</span>
                <span>$15,000</span>
              </div>
            </div>

            {/* Availability */}
            <div className="flex items-center gap-2.5 pt-2">
              <input
                type="checkbox"
                id="inStock"
                checked={showInStockOnly}
                onChange={(e) => setShowInStockOnly(e.target.checked)}
                className="w-4 h-4 bg-white/5 border border-white/10 text-gold rounded focus:ring-0 cursor-pointer accent-gold"
              />
              <label htmlFor="inStock" className="text-xs font-medium tracking-wide text-white/80 cursor-pointer">
                In Stock Only
              </label>
            </div>
          </div>

          {/* Right Product Grid */}
          <div className="lg:col-span-3">
            {filteredProducts.length === 0 ? (
              <div className="p-16 text-center glass rounded-lg border border-white/5 flex flex-col items-center justify-center space-y-4">
                <p className="text-white/40 tracking-wider text-sm">No luxury products match your search criteria.</p>
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setPriceRange(15000);
                    setSearchQuery('');
                    setShowInStockOnly(false);
                    setOnlyWishlist(false);
                  }}
                  className="px-4 py-2 border border-gold hover:bg-gold hover:text-black font-semibold text-xs tracking-widest uppercase transition-all rounded text-gold"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  const liked = isInWishlist(product.id);
                  return (
                    <motion.div
                      layout
                      key={product.id}
                      className="group relative flex flex-col rounded-lg overflow-hidden glass hover:border-white/20 transition-all duration-300"
                    >
                      {/* Image panel */}
                      <div className="h-[240px] bg-white/5 relative overflow-hidden flex items-center justify-center">
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          className="object-cover group-hover:scale-102 transition-transform duration-500 opacity-80 group-hover:opacity-90"
                        />
                        {/* Hearts */}
                        <button
                          onClick={() => toggleWishlist(product)}
                          className={`absolute top-3 right-3 z-10 p-2 rounded-full glass border ${
                            liked ? 'border-rose-500/30 text-rose-500 animate-pulse' : 'border-white/10 text-white/50 hover:text-white'
                          } transition-all`}
                        >
                          <Heart className={`w-3.5 h-3.5 ${liked ? 'fill-current' : ''}`} />
                        </button>
                        {/* Hover Quick view */}
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300 z-10">
                          <button
                            onClick={() => handleOpenDetails(product)}
                            className="px-4 py-2.5 bg-white text-black font-semibold text-xs tracking-widest uppercase hover:bg-gold hover:text-black transition-all rounded"
                          >
                            Quick View
                          </button>
                        </div>
                      </div>

                      {/* Info Panel */}
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div>
                          <div className="flex justify-between items-start gap-3">
                            <h3 className="text-xs font-bold tracking-wide uppercase text-white truncate">
                              {product.name}
                            </h3>
                            <span className="text-xs font-mono text-gold font-bold shrink-0">
                              ${product.price}
                            </span>
                          </div>
                          <p className="text-[10px] text-silver-muted tracking-wide mt-1.5 truncate">
                            {product.tagline}
                          </p>
                        </div>

                        <div className="flex justify-between items-center text-[9px] text-white/40 font-mono">
                          <span>{product.category}</span>
                          <span className={product.stock === 0 ? 'text-rose-400 font-bold' : product.stock < 5 ? 'text-gold' : 'text-emerald-400'}>
                            {product.stock === 0 ? 'Sold Out' : `${product.stock} in vault`}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Immersive Details Dialog Overlay */}
      <AnimatePresence>
        {activeProduct && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseDetails}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
            >
              {/* Card Window */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[#0A0A0A] border border-white/10 w-full max-w-4xl rounded-lg overflow-hidden grid grid-cols-1 md:grid-cols-2 shadow-2xl relative max-h-[90vh] md:max-h-none"
              >
                {/* Close Button */}
                <button
                  onClick={handleCloseDetails}
                  className="absolute right-4 top-4 z-10 p-1.5 bg-black/60 border border-white/10 hover:border-white/30 rounded-full text-white/60 hover:text-white transition-all"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Left product image column */}
                <div className="relative h-[320px] md:h-full bg-white/5 flex items-center justify-center">
                  <Image
                    src={activeProduct.images[0]}
                    alt={activeProduct.name}
                    fill
                    className="object-cover opacity-90"
                  />
                  <div className="absolute bottom-4 left-4 z-10 bg-black/80 px-3 py-1.5 rounded border border-white/10 flex items-center gap-1.5 text-xs text-gold">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span className="font-mono font-bold">{activeProduct.rating}</span>
                    <span className="text-white/40">({activeProduct.reviewsCount} reviews)</span>
                  </div>
                </div>

                {/* Right product details columns */}
                <div className="p-6 md:p-8 flex flex-col justify-between overflow-y-auto max-h-[50vh] md:max-h-[85vh] no-scrollbar space-y-6">
                  <div className="space-y-4">
                    <span className="text-gold text-[9px] font-bold tracking-[0.25em] uppercase border border-gold/20 px-2 py-0.5 rounded-full bg-gold/5 inline-block">
                      {activeProduct.category} Division
                    </span>
                    <h2 className="text-2xl font-bold tracking-wide uppercase text-white">
                      {activeProduct.name}
                    </h2>
                    <p className="text-xs text-gold tracking-wide italic font-medium">
                      {activeProduct.tagline}
                    </p>
                    <p className="text-xs text-silver-muted leading-relaxed tracking-wider">
                      {activeProduct.longDescription}
                    </p>

                    {/* Specs Table */}
                    <div className="border-t border-white/5 pt-4">
                      <h4 className="text-[10px] font-bold tracking-widest uppercase text-white/50 mb-2">Specifications</h4>
                      <table className="w-full text-left text-xs font-mono border-collapse">
                        <tbody>
                          {Object.entries(activeProduct.specs).map(([key, val]) => (
                            <tr key={key} className="border-b border-white/5">
                              <td className="py-2 text-silver-muted pr-4">{key}</td>
                              <td className="py-2 text-white font-medium">{val}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Variants Pickers */}
                    <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-4">
                      {/* Color Options */}
                      {activeProduct.colorOptions && (
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold tracking-widest uppercase text-white/50 block">Color</label>
                          <div className="flex gap-2">
                            {activeProduct.colorOptions.map((opt) => (
                              <button
                                key={opt.name}
                                onClick={() => setSelectedColor(opt.name)}
                                className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all ${
                                  selectedColor === opt.name ? 'border-white scale-110' : 'border-transparent'
                                }`}
                                style={{ backgroundColor: opt.hex }}
                                title={opt.name}
                              >
                                {selectedColor === opt.name && (
                                  <Check className="w-3 h-3 text-black mix-blend-difference" />
                                )}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Size Options */}
                      {activeProduct.sizeOptions && (
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold tracking-widest uppercase text-white/50 block">Size</label>
                          <div className="flex gap-1.5">
                            {activeProduct.sizeOptions.map((sz) => (
                              <button
                                key={sz}
                                onClick={() => setSelectedSize(sz)}
                                className={`w-8 h-8 rounded border text-[10px] font-mono transition-all font-semibold flex items-center justify-center ${
                                  selectedSize === sz
                                    ? 'border-white bg-white text-black'
                                    : 'border-white/10 hover:border-white/35 bg-white/5'
                                }`}
                              >
                                {sz}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Pricing and Action */}
                  <div className="border-t border-white/10 pt-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-silver-muted font-medium">Acquisition Cost</span>
                      <span className="text-2xl font-mono text-gold font-bold">${activeProduct.price}</span>
                    </div>

                    <div className="flex gap-4">
                      {/* Quantity input */}
                      {activeProduct.stock > 0 && (
                        <div className="flex items-center border border-white/20 rounded bg-white/5 shrink-0">
                          <button
                            onClick={() => setBuyQuantity((q) => Math.max(1, q - 1))}
                            className="px-3 py-1 text-white hover:text-gold"
                          >
                            -
                          </button>
                          <span className="px-2 text-xs font-mono font-bold">{buyQuantity}</span>
                          <button
                            onClick={() => setBuyQuantity((q) => Math.min(activeProduct.stock, q + 1))}
                            className="px-3 py-1 text-white hover:text-gold"
                          >
                            +
                          </button>
                        </div>
                      )}

                      {activeProduct.stock > 0 ? (
                        <button
                          onClick={handleAddToCart}
                          className="flex-1 py-3 bg-white hover:bg-gold text-black font-bold text-xs tracking-widest uppercase transition-all rounded shadow-md flex items-center justify-center gap-2 group"
                        >
                          <ShoppingCart className="w-4 h-4" /> Add To Bag
                        </button>
                      ) : (
                        <button
                          disabled
                          className="flex-1 py-3 bg-white/10 text-white/30 border border-white/5 font-bold text-xs tracking-widest uppercase rounded cursor-not-allowed text-center"
                        >
                          Sold Out (In Vault)
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div className="w-full bg-[#050505] min-h-screen flex items-center justify-center text-white font-mono text-xs tracking-widest uppercase">
        Loading collections vault...
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
