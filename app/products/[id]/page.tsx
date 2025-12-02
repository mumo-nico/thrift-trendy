"use client";

import { useState } from "react";
import Link from "next/link";
import Topbar from "@/components/layout/Topbar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Heart, ShoppingBag, Star, Minus, Plus, Truck, RotateCcw, Shield } from "lucide-react";

const product = {
  id: 1,
  name: "Premium Leather Sneakers",
  price: 3800,
  originalPrice: 4800,
  discount: 21,
  rating: 4.8,
  reviews: 128,
  description: "Crafted with premium leather and designed for ultimate comfort. These sneakers feature a cushioned insole, durable rubber outsole, and timeless design that pairs perfectly with any outfit.",
  images: [
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop",
    "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=800&fit=crop",
    "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=800&h=800&fit=crop",
    "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop",
  ],
  sizes: ["EU 38", "EU 39", "EU 40", "EU 41", "EU 42", "EU 43"],
  colors: ["Black", "White", "Red", "Navy"],
  category: "Footwear",
};

export default function ProductPage() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="min-h-screen bg-background">
      <Topbar />
      <Navbar />
      <main className="py-12">
        <div className="container">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-8" style={{ fontFamily: "var(--font-body)" }}>
            <Link href="/" className="hover:text-rose">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-rose">Products</Link>
            <span>/</span>
            <span className="text-navy font-medium">{product.name}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="aspect-square overflow-hidden rounded-2xl bg-gray-100">
                <img src={product.images[selectedImage]} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((img, idx) => (
                  <button key={idx} onClick={() => setSelectedImage(idx)}
                    className={`aspect-square overflow-hidden rounded-lg border-2 transition-all ${selectedImage === idx ? "border-rose" : "border-transparent hover:border-gray-300"}`}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wider mb-2" style={{ fontFamily: "var(--font-body)" }}>{product.category}</p>
                <h1 className="text-3xl md:text-4xl font-bold text-navy uppercase" style={{ fontFamily: "var(--font-display)" }}>{product.name}</h1>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (<Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? "text-gold fill-gold" : "text-gray-300"}`} />))}
                </div>
                <span className="text-sm text-gray-600" style={{ fontFamily: "var(--font-body)" }}>{product.rating} ({product.reviews} reviews)</span>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-3xl font-bold text-navy" style={{ fontFamily: "var(--font-body)" }}>Ksh {product.price.toLocaleString()}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-gray-400 line-through">Ksh {product.originalPrice.toLocaleString()}</span>
                    <span className="px-3 py-1 bg-rose text-white text-sm font-bold rounded-full">-{product.discount}%</span>
                  </>
                )}
              </div>

              <p className="text-gray-600 leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>{product.description}</p>

              {/* Size Selection */}
              <div>
                <p className="font-semibold mb-3 uppercase tracking-wider text-sm" style={{ fontFamily: "var(--font-body)" }}>Select Size</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button key={size} onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 border rounded-lg text-sm font-medium transition-all ${selectedSize === size ? "border-rose bg-rose text-white" : "border-gray-200 hover:border-rose"}`}>
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selection */}
              <div>
                <p className="font-semibold mb-3 uppercase tracking-wider text-sm" style={{ fontFamily: "var(--font-body)" }}>Select Color</p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button key={color} onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 border rounded-lg text-sm font-medium transition-all ${selectedColor === color ? "border-rose bg-rose text-white" : "border-gray-200 hover:border-rose"}`}>
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <p className="font-semibold mb-3 uppercase tracking-wider text-sm" style={{ fontFamily: "var(--font-body)" }}>Quantity</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-gray-200 rounded-lg">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:bg-gray-100"><Minus className="w-4 h-4" /></button>
                    <span className="w-12 text-center font-medium">{quantity}</span>
                    <button onClick={() => setQuantity(quantity + 1)} className="p-3 hover:bg-gray-100"><Plus className="w-4 h-4" /></button>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 pt-4">
                <button className="flex-1 flex items-center justify-center gap-2 py-4 bg-navy text-white font-semibold uppercase tracking-wider rounded-lg hover:bg-navy/90 transition-colors">
                  <ShoppingBag className="w-5 h-5" /> Add to Cart
                </button>
                <button className="p-4 border border-gray-200 rounded-lg hover:border-rose hover:text-rose transition-colors">
                  <Heart className="w-6 h-6" />
                </button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
                <div className="text-center">
                  <Truck className="w-6 h-6 mx-auto mb-2 text-rose" />
                  <p className="text-xs text-gray-600" style={{ fontFamily: "var(--font-body)" }}>Free Shipping</p>
                </div>
                <div className="text-center">
                  <RotateCcw className="w-6 h-6 mx-auto mb-2 text-rose" />
                  <p className="text-xs text-gray-600" style={{ fontFamily: "var(--font-body)" }}>30 Day Returns</p>
                </div>
                <div className="text-center">
                  <Shield className="w-6 h-6 mx-auto mb-2 text-rose" />
                  <p className="text-xs text-gray-600" style={{ fontFamily: "var(--font-body)" }}>Secure Payment</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

