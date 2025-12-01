import Topbar from "@/components/layout/Topbar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/ui/ProductCard";
import SectionTitle from "@/components/ui/SectionTitle";

const products = [
  { id: 1, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop", name: "Nike Air Max 270 React", price: 89.99, originalPrice: 159.99, discount: 44, rating: 5 },
  { id: 2, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop", name: "Classic Leather Sneakers", price: 65.00, originalPrice: 120.00, discount: 46, rating: 4 },
  { id: 3, image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=500&fit=crop", name: "Slim Fit Denim Jacket", price: 75.00, originalPrice: 140.00, discount: 46, rating: 5, isNew: true },
  { id: 4, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=500&fit=crop", name: "Premium Cotton Hoodie", price: 49.99, originalPrice: 89.99, discount: 44, rating: 4 },
  { id: 5, image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=400&h=500&fit=crop", name: "Adidas Ultra Boost", price: 129.99, originalPrice: 199.99, discount: 35, rating: 5 },
  { id: 6, image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=500&fit=crop", name: "Jordan Retro High", price: 149.99, originalPrice: 220.00, discount: 32, rating: 5 },
  { id: 7, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop", name: "Vintage Bomber Jacket", price: 89.99, originalPrice: 165.00, discount: 45, rating: 4 },
  { id: 8, image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=500&fit=crop", name: "Designer Crossbody Bag", price: 59.99, originalPrice: 110.00, discount: 45, rating: 5, isNew: true },
  { id: 9, image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=500&fit=crop", name: "Elegant Summer Dress", price: 89.99, rating: 5 },
  { id: 10, image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400&h=500&fit=crop", name: "Floral Print Maxi Dress", price: 129.00, rating: 4 },
  { id: 11, image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=500&fit=crop", name: "Designer Evening Gown", price: 199.99, rating: 5, isNew: true },
  { id: 12, image: "https://images.unsplash.com/photo-1562572159-4efc207f5aff?w=400&h=500&fit=crop", name: "Casual Linen Blazer", price: 149.00, rating: 4 },
  { id: 13, image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=500&fit=crop", name: "Vintage Denim Collection", price: 79.99, rating: 5 },
  { id: 14, image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=500&fit=crop", name: "Boho Chic Ensemble", price: 119.00, rating: 4 },
  { id: 15, image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&h=500&fit=crop", name: "Premium Silk Blouse", price: 159.99, rating: 5 },
  { id: 16, image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=400&h=500&fit=crop", name: "Modern Minimalist Set", price: 189.00, rating: 4, isNew: true },
  { id: 17, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=500&fit=crop", name: "Designer Crop Top", price: 59.99, rating: 5 },
  { id: 18, image: "https://images.unsplash.com/photo-1564859228273-274232fdb516?w=400&h=500&fit=crop", name: "High-Waist Trousers", price: 89.00, rating: 4 },
  { id: 19, image: "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?w=400&h=500&fit=crop", name: "Chunky Platform Sneakers", price: 139.99, rating: 5 },
  { id: 20, image: "https://images.unsplash.com/photo-1591348122449-02525d70379b?w=400&h=500&fit=crop", name: "Minimalist Gold Jewelry", price: 79.00, rating: 4 },
  { id: 21, image: "https://images.unsplash.com/photo-1622519407650-3df9883f76a5?w=400&h=500&fit=crop", name: "Oversized Blazer", price: 169.99, rating: 5, isNew: true },
  { id: 22, image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&h=500&fit=crop", name: "Cotton Blend Cardigan", price: 99.00, rating: 4 },
  { id: 23, image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=400&h=500&fit=crop", name: "Retro Sports Jacket", price: 149.99, rating: 5 },
  { id: 24, image: "https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?w=400&h=500&fit=crop", name: "Statement Belt", price: 69.00, rating: 4 },
  { id: 25, image: "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400&h=500&fit=crop", name: "Premium Running Shoes", price: 179.99, originalPrice: 249.99, discount: 28, rating: 5 },
];

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Topbar />
      <Navbar />
      <main className="py-12">
        <div className="container">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-8" style={{ fontFamily: "var(--font-body)" }}>
            <a href="/" className="hover:text-rose">Home</a>
            <span>/</span>
            <span className="text-navy font-medium">Products</span>
          </div>

          <div className="flex items-center justify-between mb-10">
            <SectionTitle title="All Products" subtitle="Our Collection" />
            <div className="flex items-center gap-4">
              <select className="px-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-rose" style={{ fontFamily: "var(--font-body)" }}>
                <option>Sort by: Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest First</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {products.map((product) => (
              <a key={product.id} href={`/products/${product.id}`}>
                <ProductCard {...product} />
              </a>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

