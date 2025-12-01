"use client";

import Link from "next/link";

const GenderExclusive = () => {
  return (
    <section className="py-12 md:py-16">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/products" className="relative overflow-hidden rounded-2xl h-80 md:h-[500px] group cursor-pointer">
            <img src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&h=600&fit=crop" alt="Women Exclusive" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12">
              <span className="text-gold text-sm uppercase tracking-widest mb-2" style={{ fontFamily: "var(--font-body)" }}>Exclusive Collection</span>
              <h3 className="text-3xl md:text-5xl font-bold text-white mb-4 uppercase" style={{ fontFamily: "var(--font-display)" }}>Women</h3>
              <p className="text-white/80 text-sm md:text-base mb-6 max-w-sm" style={{ fontFamily: "var(--font-body)" }}>Discover elegance redefined. From casual chic to evening glamour.</p>
              <span className="btn-outline-light w-fit px-8 py-3 text-sm uppercase tracking-wider rounded-lg" style={{ fontFamily: "var(--font-body)" }}>Shop Women</span>
            </div>
          </Link>

          <Link href="/products" className="relative overflow-hidden rounded-2xl h-80 md:h-[500px] group cursor-pointer">
            <img src="https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?w=800&h=600&fit=crop" alt="Men Exclusive" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12">
              <span className="text-gold text-sm uppercase tracking-widest mb-2" style={{ fontFamily: "var(--font-body)" }}>Exclusive Collection</span>
              <h3 className="text-3xl md:text-5xl font-bold text-white mb-4 uppercase" style={{ fontFamily: "var(--font-display)" }}>Men</h3>
              <p className="text-white/80 text-sm md:text-base mb-6 max-w-sm" style={{ fontFamily: "var(--font-body)" }}>Sophisticated style for the modern gentleman. Timeless pieces, contemporary fits.</p>
              <span className="btn-outline-light w-fit px-8 py-3 text-sm uppercase tracking-wider rounded-lg" style={{ fontFamily: "var(--font-body)" }}>Shop Men</span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default GenderExclusive;

