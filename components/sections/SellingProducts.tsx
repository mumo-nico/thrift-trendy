"use client";

import Link from "next/link";
import SectionTitle from "../ui/SectionTitle";

const sellingProducts = [
  { image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=200&h=200&fit=crop", name: "Silver High Neck Sweater", price: 210.00, category: "Men's Fashion" },
  { image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=200&h=200&fit=crop", name: "Yellow Casual Sweater", price: 110.00, category: "Women's Fashion" },
  { image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=200&h=200&fit=crop", name: "Denim Blue Jeans", price: 140.00, category: "Men's Fashion" },
  { image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=200&h=200&fit=crop", name: "Black White Sweater", price: 180.00, category: "Men's Fashion" },
  { image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=200&h=200&fit=crop", name: "Gray Overcoat Women", price: 110.00, category: "Women's Fashion" },
  { image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=200&h=200&fit=crop", name: "Women's Fashion", price: 140.00, category: "Fashion" },
  { image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop", name: "Nike Red", price: 210.00, category: "Men's Fashion" },
  { image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=200&h=200&fit=crop", name: "North Star Blue", price: 110.00, category: "Women's Fashion" },
  { image: "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=200&h=200&fit=crop", name: "North Star Blue", price: 110.00, category: "Women's Fashion" },
];

const SellingProducts = () => {
  return (
    <section className="py-12 md:py-16">
      <div className="container">
        <div className="flex items-center justify-between mb-10">
          <SectionTitle title="Selling Products" subtitle="Best Sellers" />
          <Link href="/products" className="text-sm font-medium text-gray-600 hover:text-rose flex items-center gap-2 transition-colors">
            View All
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Banner Card */}
          <div className="lg:row-span-3 relative overflow-hidden rounded-xl group cursor-pointer h-full min-h-[400px]">
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&h=800&fit=crop"
              alt="50% Off Sale"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="text-5xl font-bold text-white mb-2" style={{ fontFamily: "var(--font-display)" }}>50% OFF</p>
              <p className="text-white/90 text-sm uppercase tracking-widest" style={{ fontFamily: "var(--font-body)" }}>Limited Time Offer!</p>
            </div>
          </div>

          {/* Right Grid - 3x3 Product Cards */}
          {sellingProducts.map((product, index) => (
            <Link
              href={`/products/${index + 1}`}
              key={index}
              className="flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-100 hover:border-rose hover:shadow-md transition-all group"
            >
              <div className="w-20 h-20 flex-shrink-0 overflow-hidden rounded-lg bg-gray-50">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-400 mb-1" style={{ fontFamily: "var(--font-body)" }}>{product.category}</p>
                <h3 className="font-medium text-sm text-gray-800 truncate group-hover:text-rose transition-colors" style={{ fontFamily: "var(--font-body)" }}>
                  {product.name}
                </h3>
                <p className="font-bold text-navy mt-1" style={{ fontFamily: "var(--font-body)" }}>${product.price.toFixed(2)}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SellingProducts;

