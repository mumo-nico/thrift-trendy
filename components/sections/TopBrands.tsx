"use client";

import Link from "next/link";
import SectionTitle from "../ui/SectionTitle";

const brands = [
  { name: "Nike", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop", tagline: "Just Do It" },
  { name: "Adidas", image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400&h=300&fit=crop", tagline: "Impossible Is Nothing" },
  { name: "Puma", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=300&fit=crop", tagline: "Forever Faster" },
  { name: "Gucci", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=300&fit=crop", tagline: "Luxury Fashion" },
  { name: "Zara", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=300&fit=crop", tagline: "Love Your Style" },
  { name: "H&M", image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&h=300&fit=crop", tagline: "Fashion Forward" },
  { name: "Versace", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=300&fit=crop", tagline: "Italian Elegance" },
  { name: "Chanel", image: "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=400&h=300&fit=crop", tagline: "Timeless Beauty" },
];

const TopBrands = () => {
  return (
    <section className="py-12 md:py-16">
      <div className="container">
        <div className="text-center mb-10">
          <SectionTitle title="Top Brands" subtitle="Our Partners" className="flex flex-col items-center" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {brands.map((brand, index) => (
            <Link
              href="/products"
              key={index}
              className="relative overflow-hidden rounded-xl group cursor-pointer h-48 md:h-64 card-hover"
            >
              <img
                src={brand.image}
                alt={brand.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent group-hover:from-rose/80 transition-colors duration-300" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-wider" style={{ fontFamily: "var(--font-display)" }}>
                  {brand.name}
                </h3>
                <p className="text-white/70 text-xs mt-2 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ fontFamily: "var(--font-body)" }}>
                  {brand.tagline}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopBrands;

