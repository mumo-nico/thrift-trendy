"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ProductCard from "../ui/ProductCard";
import SectionTitle from "../ui/SectionTitle";

const flashProducts = [
  { id: 1, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop", name: "Nike Air Max 270 React", price: 89.99, originalPrice: 159.99, discount: 44 },
  { id: 2, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop", name: "Classic Leather Sneakers", price: 65.00, originalPrice: 120.00, discount: 46 },
  { id: 3, image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=500&fit=crop", name: "Slim Fit Denim Jacket", price: 75.00, originalPrice: 140.00, discount: 46 },
  { id: 4, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=500&fit=crop", name: "Premium Cotton Hoodie", price: 49.99, originalPrice: 89.99, discount: 44 },
  { id: 5, image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=400&h=500&fit=crop", name: "Adidas Ultra Boost", price: 129.99, originalPrice: 199.99, discount: 35 },
  { id: 6, image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=500&fit=crop", name: "Jordan Retro High", price: 149.99, originalPrice: 220.00, discount: 32 },
  { id: 7, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop", name: "Vintage Bomber Jacket", price: 89.99, originalPrice: 165.00, discount: 45 },
  { id: 8, image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=500&fit=crop", name: "Designer Crossbody Bag", price: 59.99, originalPrice: 110.00, discount: 45 },
];

const FlashSale = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 12, minutes: 45, seconds: 30 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) { hours = 23; }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-12 md:py-16 bg-blush">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          <SectionTitle title="Flash Sale" subtitle="Limited Time Deals" />
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-500" style={{ fontFamily: "var(--font-body)" }}>Ends in:</span>
            <div className="flex items-center gap-2">
              {Object.entries(timeLeft).map(([unit, value], index) => (
                <div key={unit} className="flex items-center gap-2">
                  <div className="w-14 h-14 bg-navy text-white rounded-lg flex flex-col items-center justify-center">
                    <span className="text-xl font-bold">{String(value).padStart(2, "0")}</span>
                    <span className="text-[10px] uppercase tracking-wider opacity-70">{unit}</span>
                  </div>
                  {index < 2 && <span className="text-2xl font-bold text-navy">:</span>}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {flashProducts.map((product) => (
            <Link key={product.id} href={`/products/${product.id}`}>
              <ProductCard {...product} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FlashSale;

