'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useStore } from '@/context/StoreContext';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Truck, Sparkles, Heart } from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: 'easeOut' },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

export default function HomePage() {
  const { products, toggleWishlist, isInWishlist } = useStore();
  const featuredProducts = products.filter((p) => p.featured);

  return (
    <div className="w-full bg-[#050505] overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[92vh] flex items-center justify-center text-center px-6 overflow-hidden">
        {/* Abstract background gradient details */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] bg-white/5 rounded-full blur-[100px]" />
        </div>

        <motion.div
          className="relative z-10 max-w-4xl mx-auto space-y-6"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <motion.div
            variants={fadeInUp}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-gold text-[10px] font-bold tracking-[0.2em] uppercase"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Autumn/Winter Collection Launch
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-tight uppercase font-sans"
          >
            Luxury Redefined <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-silver-light via-gold to-silver-muted font-light italic tracking-normal">
              Shopping Elevated
            </span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-xs sm:text-sm md:text-base text-silver-muted max-w-2xl mx-auto leading-relaxed tracking-wider font-medium"
          >
            Discover curated premium products with AI-guided shopping and one-click checkout.
            Experience the absolute future of luxury retail.
          </motion.p>

          <motion.div variants={fadeInUp} className="pt-6 flex justify-center gap-4">
            <Link
              href="/shop"
              className="px-8 py-3.5 bg-white text-black hover:bg-gold hover:text-black font-bold text-xs tracking-[0.2em] uppercase transition-all duration-300 rounded shadow-lg flex items-center gap-2 group"
            >
              Explore Collections
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll helper indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30 text-[10px] tracking-[0.25em] uppercase flex flex-col items-center gap-2">
          <span>Scroll to Discover</span>
          <div className="w-0.5 h-10 bg-white/15 relative overflow-hidden">
            <div className="absolute inset-0 bg-gold animate-bounce" />
          </div>
        </div>
      </section>

      {/* Category Grid Section */}
      <section className="py-24 max-w-7xl mx-auto px-6 border-t border-white/5">
        <div className="text-center space-y-3 mb-16">
          <span className="text-gold text-[10px] font-bold tracking-[0.25em] uppercase block">
            Curated Divisions
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-widest uppercase text-white">
            Shop By Department
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: 'Avant-Garde Fashion',
              desc: 'Cashmere outerwear & carbon optics frames.',
              image: '/images/luxury_apparel.png',
              link: '/shop?category=Fashion',
            },
            {
              name: 'Elite Technology',
              desc: 'High-fidelity audio & personal hardware.',
              image: '/images/luxury_audio.png',
              link: '/shop?category=Tech',
            },
            {
              name: 'Premium Lifestyle',
              desc: 'Platinum timepieces & full-grain luggage.',
              image: '/images/luxury_bag.png',
              link: '/shop?category=Lifestyle',
            },
          ].map((cat, idx) => (
            <Link href={cat.link} key={idx} className="group block relative h-[420px] rounded-lg overflow-hidden border border-white/5 hover:border-gold/30 transition-all duration-500">
              {/* Background Cover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
              
              {/* Image Container */}
              <div className="absolute inset-0">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-60 group-hover:opacity-80"
                />
              </div>

              {/* Copy */}
              <div className="absolute bottom-0 left-0 right-0 p-8 z-20 space-y-2">
                <h3 className="text-lg font-bold tracking-wide uppercase text-white group-hover:text-gold transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-silver-muted tracking-wide font-medium">{cat.desc}</p>
                <div className="flex items-center gap-1 text-[10px] font-bold text-gold tracking-widest uppercase pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Explore <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Masterpieces Show */}
      <section className="py-24 bg-[#0A0A0A] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
            <div className="space-y-3">
              <span className="text-gold text-[10px] font-bold tracking-[0.25em] uppercase block">
                The Crown Jewels
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-widest uppercase text-white">
                Featured Showpieces
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs font-bold text-gold tracking-widest uppercase hover:underline flex items-center gap-1 shrink-0"
            >
              View Full Vault <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product) => {
              const liked = isInWishlist(product.id);
              return (
                <div
                  key={product.id}
                  className="group relative flex flex-col rounded-lg overflow-hidden glass hover:border-white/20 transition-all duration-300"
                >
                  {/* Image wrapper */}
                  <div className="h-[280px] bg-white/5 relative overflow-hidden flex items-center justify-center">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-102 transition-transform duration-500 opacity-80 group-hover:opacity-90"
                    />
                    
                    {/* Top pill badges */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="bg-black/85 text-gold text-[9px] font-mono tracking-widest uppercase px-2.5 py-1.5 rounded-full border border-white/10 font-bold">
                        {product.category}
                      </span>
                    </div>

                    {/* Heart button */}
                    <button
                      onClick={() => toggleWishlist(product)}
                      className={`absolute top-4 right-4 z-10 p-2.5 rounded-full glass border ${
                        liked ? 'border-rose-500/30 text-rose-500' : 'border-white/10 text-white/50 hover:text-white'
                      } transition-all`}
                    >
                      <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
                    </button>

                    {/* Quick Discover button */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300 z-10">
                      <Link
                        href={`/shop?product=${product.id}`}
                        className="px-5 py-2.5 bg-white text-black font-semibold text-xs tracking-widest uppercase hover:bg-gold hover:text-black transition-all rounded"
                      >
                        Discover Details
                      </Link>
                    </div>
                  </div>

                  {/* Body copy */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex justify-between items-start gap-4">
                        <h3 className="text-sm font-bold tracking-wide uppercase text-white">
                          {product.name}
                        </h3>
                        <span className="text-sm font-mono text-gold font-bold">
                          ${product.price}
                        </span>
                      </div>
                      <p className="text-xs text-silver-muted tracking-wide mt-2 line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 text-[10px] text-silver-light font-mono font-medium">
                      <span>Stock:</span>
                      <span className={product.stock < 10 ? 'text-gold' : 'text-emerald-400'}>
                        {product.stock} left in vault
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust & Exclusivity Pillars */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col items-center text-center space-y-4 max-w-sm mx-auto">
            <div className="p-4 rounded-full bg-gold/10 border border-gold/20">
              <Truck className="w-6 h-6 text-gold" />
            </div>
            <h3 className="text-sm font-bold tracking-widest uppercase text-white">
              Insured Express Delivery
            </h3>
            <p className="text-xs text-silver-muted leading-relaxed tracking-wider font-medium">
              We offer complimentary white-glove shipping worldwide, double-boxed, tracked, and fully insured.
            </p>
          </div>

          <div className="flex flex-col items-center text-center space-y-4 max-w-sm mx-auto">
            <div className="p-4 rounded-full bg-gold/10 border border-gold/20">
              <ShieldCheck className="w-6 h-6 text-gold" />
            </div>
            <h3 className="text-sm font-bold tracking-widest uppercase text-white">
              Vault Guarantee
            </h3>
            <p className="text-xs text-silver-muted leading-relaxed tracking-wider font-medium">
              Every masterpiece includes an NFC-backed certificate of authenticity, physical inspection documentation, and 2-year warranty coverage.
            </p>
          </div>

          <div className="flex flex-col items-center text-center space-y-4 max-w-sm mx-auto">
            <div className="p-4 rounded-full bg-gold/10 border border-gold/20">
              <Sparkles className="w-6 h-6 text-gold" />
            </div>
            <h3 className="text-sm font-bold tracking-widest uppercase text-white">
              AI Concierge Stylist
            </h3>
            <p className="text-xs text-silver-muted leading-relaxed tracking-wider font-medium">
              Need styling suggestions, size verification, or gifting guides? Open the chat concierge anytime for personalized support.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
