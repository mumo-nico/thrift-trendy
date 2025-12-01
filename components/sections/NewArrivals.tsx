"use client";

import Link from "next/link";
import ProductCard from "../ui/ProductCard";
import SectionTitle from "../ui/SectionTitle";

const newArrivals = [
  { id: 17, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=500&fit=crop", name: "Designer Crop Top", price: 59.99, isNew: true, rating: 5 },
  { id: 18, image: "https://images.unsplash.com/photo-1564859228273-274232fdb516?w=400&h=500&fit=crop", name: "High-Waist Trousers", price: 89.00, isNew: true, rating: 4 },
  { id: 19, image: "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?w=400&h=500&fit=crop", name: "Chunky Platform Sneakers", price: 139.99, isNew: true, rating: 5 },
  { id: 20, image: "https://images.unsplash.com/photo-1591348122449-02525d70379b?w=400&h=500&fit=crop", name: "Minimalist Gold Jewelry Set", price: 79.00, isNew: true, rating: 4 },
  { id: 21, image: "https://images.unsplash.com/photo-1622519407650-3df9883f76a5?w=400&h=500&fit=crop", name: "Oversized Blazer", price: 169.99, isNew: true, rating: 5 },
  { id: 22, image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&h=500&fit=crop", name: "Cotton Blend Cardigan", price: 99.00, isNew: true, rating: 4 },
  { id: 23, image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=400&h=500&fit=crop", name: "Retro Sports Jacket", price: 149.99, isNew: true, rating: 5 },
  { id: 24, image: "https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?w=400&h=500&fit=crop", name: "Statement Belt Collection", price: 69.00, isNew: true, rating: 4 },
];

const NewArrivals = () => {
  return (
    <section className="py-12 md:py-16 bg-gray-50">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          <SectionTitle title="New Arrivals" subtitle="Fresh Styles" />
          <Link href="/products" className="text-rose font-medium text-sm flex items-center gap-2 hover:gap-3 transition-all" style={{ fontFamily: "var(--font-body)" }}>
            VIEW ALL NEW ARRIVALS
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {newArrivals.map((product) => (
            <Link key={product.id} href={`/products/${product.id}`}>
              <ProductCard {...product} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;

