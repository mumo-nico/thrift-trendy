"use client";

import Link from "next/link";
import SectionTitle from "../ui/SectionTitle";

const BagBanner = () => {
  return (
    <section className="py-12 md:py-16">
      <div className="container">
        <div className="text-center mb-8">
          <SectionTitle title="Up to 25% Off For All Kind of Bag Items" subtitle="Limited Time Offer" className="flex flex-col items-center" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 items-stretch">
          <Link href="/products" className="relative overflow-hidden rounded-xl group cursor-pointer h-80 md:h-96">
            <img src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=600&fit=crop" alt="Leather Backpack" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="card-overlay" />
            <div className="absolute inset-0 flex flex-col justify-end p-6">
              <span className="text-gold text-sm font-semibold mb-2" style={{ fontFamily: "var(--font-body)" }}>25% OFF</span>
              <h3 className="text-2xl font-bold text-white uppercase" style={{ fontFamily: "var(--font-display)" }}>Leather Backpacks</h3>
              <span className="mt-4 text-white text-sm font-medium underline underline-offset-4 hover:text-gold transition-colors uppercase tracking-wider" style={{ fontFamily: "var(--font-body)" }}>Shop Now →</span>
            </div>
          </Link>

          <Link href="/products" className="md:col-span-2 relative overflow-hidden rounded-xl group cursor-pointer h-80 md:h-96">
            <img src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=600&fit=crop" alt="Designer Bags" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="card-overlay" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
              <span className="text-gold text-sm font-semibold uppercase tracking-widest mb-2" style={{ fontFamily: "var(--font-body)" }}>Premium Collection</span>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 uppercase" style={{ fontFamily: "var(--font-display)" }}>Designer Handbags</h3>
              <p className="text-white/80 text-sm mb-6 max-w-md" style={{ fontFamily: "var(--font-body)" }}>Discover our exclusive collection of luxury bags crafted with premium materials</p>
              <span className="btn-outline-light px-8 py-3 text-sm uppercase tracking-wider rounded-lg" style={{ fontFamily: "var(--font-body)" }}>Explore Collection</span>
            </div>
          </Link>

          <Link href="/products" className="relative overflow-hidden rounded-xl group cursor-pointer h-80 md:h-96">
            <img src="https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=600&fit=crop" alt="Crossbody Bags" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="card-overlay" />
            <div className="absolute inset-0 flex flex-col justify-end p-6">
              <span className="text-gold text-sm font-semibold mb-2" style={{ fontFamily: "var(--font-body)" }}>NEW IN</span>
              <h3 className="text-2xl font-bold text-white uppercase" style={{ fontFamily: "var(--font-display)" }}>Crossbody Bags</h3>
              <span className="mt-4 text-white text-sm font-medium underline underline-offset-4 hover:text-gold transition-colors uppercase tracking-wider" style={{ fontFamily: "var(--font-body)" }}>Shop Now →</span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BagBanner;

