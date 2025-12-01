"use client";

import Link from "next/link";
import ProductCard from "../ui/ProductCard";
import SectionTitle from "../ui/SectionTitle";

const featuredProducts = [
  { id: 9, image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=500&fit=crop", name: "Elegant Summer Dress", price: 89.99, isNew: true, rating: 5 },
  { id: 10, image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400&h=500&fit=crop", name: "Floral Print Maxi Dress", price: 129.00, rating: 4 },
  { id: 11, image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=500&fit=crop", name: "Designer Evening Gown", price: 199.99, rating: 5 },
  { id: 12, image: "https://images.unsplash.com/photo-1562572159-4efc207f5aff?w=400&h=500&fit=crop", name: "Casual Linen Blazer", price: 149.00, isNew: true, rating: 4 },
  { id: 13, image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=500&fit=crop", name: "Vintage Denim Collection", price: 79.99, rating: 5 },
  { id: 14, image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=500&fit=crop", name: "Boho Chic Ensemble", price: 119.00, rating: 4 },
  { id: 15, image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&h=500&fit=crop", name: "Premium Silk Blouse", price: 159.99, isNew: true, rating: 5 },
  { id: 16, image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=400&h=500&fit=crop", name: "Modern Minimalist Set", price: 189.00, rating: 4 },
];

const FeaturedProducts = () => {
  return (
    <section className="py-12 md:py-16 bg-gray-50">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          <SectionTitle title="Featured Products" subtitle="Handpicked for You" />
          <div className="flex items-center gap-2">
            {["ALL", "WOMEN", "MEN", "ACCESSORIES"].map((filter, index) => (
              <button
                key={filter}
                className={`px-4 py-2 text-xs font-semibold tracking-wider rounded-full transition-all ${
                  index === 0 ? "bg-navy text-white" : "bg-white text-gray-700 hover:bg-navy hover:text-white"
                }`}
                style={{ fontFamily: "var(--font-body)" }}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {featuredProducts.map((product) => (
            <Link key={product.id} href={`/products/${product.id}`}>
              <ProductCard {...product} />
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/products" className="btn-primary px-8 py-3 rounded-full text-sm uppercase tracking-wider font-medium inline-block" style={{ fontFamily: "var(--font-body)" }}>
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;

