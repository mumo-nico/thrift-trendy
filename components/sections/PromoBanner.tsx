"use client";

import Link from "next/link";

const PromoBanner = () => {
  return (
    <section className="py-12 md:py-16">
      <div className="container">
        <div className="relative overflow-hidden rounded-2xl h-80 md:h-[450px] group">
          <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&h=600&fit=crop" alt="30% Off Sale" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
          <div className="absolute inset-0 flex items-center">
            <div className="container">
              <div className="max-w-xl">
                <span className="inline-block px-4 py-1 bg-gold text-navy text-xs font-bold uppercase tracking-wider rounded-full mb-4" style={{ fontFamily: "var(--font-body)" }}>Limited Time Offer</span>
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 uppercase" style={{ fontFamily: "var(--font-display)" }}>Up to 30% Off</h2>
                <p className="text-white/90 text-lg md:text-xl mb-2 uppercase" style={{ fontFamily: "var(--font-body)" }}>For All Kind of Bag Items</p>
                <p className="text-white/70 text-sm mb-8 max-w-md" style={{ fontFamily: "var(--font-body)" }}>Discover our exclusive collection of premium bags. From casual to luxury, find your perfect style.</p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/products" className="btn-accent px-8 py-3 rounded-full text-sm uppercase tracking-wider font-medium" style={{ fontFamily: "var(--font-body)" }}>Shop Now</Link>
                  <Link href="/products" className="btn-outline-light px-8 py-3 rounded-full text-sm uppercase tracking-wider font-medium" style={{ fontFamily: "var(--font-body)" }}>Learn More</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;

