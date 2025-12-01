"use client";

import Link from "next/link";
import SectionTitle from "../ui/SectionTitle";

const categories = [
  { name: "Women's Fashion", count: "250+ Items", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=500&fit=crop" },
  { name: "Men's Fashion", count: "180+ Items", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop" },
  { name: "Footwear", count: "320+ Items", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=500&fit=crop" },
  { name: "Accessories", count: "150+ Items", image: "https://images.unsplash.com/photo-1611923134239-b9be5816e23c?w=400&h=500&fit=crop" },
];

const ShopByCategory = () => {
  return (
    <section className="py-12 md:py-16">
      <div className="container">
        <div className="text-center mb-10">
          <SectionTitle title="Shop By Category" subtitle="Browse Our" className="flex flex-col items-center" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <Link href="/products" key={index} className="relative overflow-hidden rounded-2xl group cursor-pointer card-hover">
              <div className="aspect-[3/4] overflow-hidden">
                <img src={category.image} alt={category.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-1 uppercase" style={{ fontFamily: "var(--font-display)" }}>{category.name}</h3>
                <p className="text-white/70 text-sm" style={{ fontFamily: "var(--font-body)" }}>{category.count}</p>
                <div className="mt-3 flex items-center gap-2 text-gold text-sm font-medium opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <span className="uppercase tracking-wider" style={{ fontFamily: "var(--font-body)" }}>Shop Now</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShopByCategory;

