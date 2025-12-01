"use client";

import Link from "next/link";

const SummerBanner = () => {
  return (
    <section className="py-12 md:py-16 bg-gradient-to-r from-rose to-pink-500">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 py-8">
          <div className="text-center md:text-left">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 uppercase" style={{ fontFamily: "var(--font-display)" }}>22% Off</h2>
            <p className="text-white/90 text-xl md:text-2xl mb-2 uppercase" style={{ fontFamily: "var(--font-body)" }}>For Summer Items</p>
            <div className="inline-block bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full mt-4">
              <p className="text-white font-mono text-lg tracking-widest" style={{ fontFamily: "var(--font-body)" }}>USE CODE: <span className="font-bold">BASM22</span></p>
            </div>
          </div>
          <div className="flex flex-col items-center md:items-end gap-4">
            <p className="text-white/80 text-sm" style={{ fontFamily: "var(--font-body)" }}>Limited time offer. Don&apos;t miss out!</p>
            <Link href="/products" className="bg-white text-rose px-8 py-3 rounded-full text-sm uppercase tracking-wider font-bold hover:bg-white/90 transition-colors" style={{ fontFamily: "var(--font-body)" }}>Shop Summer Collection</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SummerBanner;

