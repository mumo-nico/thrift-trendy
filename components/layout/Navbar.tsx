"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, User, Heart, ShoppingBag, Menu, X, ChevronDown } from "lucide-react";
import AuthModal from "../ui/AuthModal";

const categories = [
  {
    name: "WOMEN",
    subcategories: [
      { title: "Clothing", items: ["Dresses", "Tops", "Jeans", "Skirts", "Jackets", "Activewear"] },
      { title: "Shoes", items: ["Heels", "Sneakers", "Boots", "Sandals", "Flats"] },
      { title: "Accessories", items: ["Bags", "Jewelry", "Sunglasses", "Watches", "Belts"] },
    ],
  },
  {
    name: "MEN",
    subcategories: [
      { title: "Clothing", items: ["Shirts", "T-Shirts", "Pants", "Suits", "Jackets", "Activewear"] },
      { title: "Shoes", items: ["Sneakers", "Boots", "Loafers", "Sandals", "Formal"] },
      { title: "Accessories", items: ["Watches", "Bags", "Sunglasses", "Belts", "Ties"] },
    ],
  },
  {
    name: "KIDS",
    subcategories: [
      { title: "Girls", items: ["Dresses", "Tops", "Pants", "Shoes", "Accessories"] },
      { title: "Boys", items: ["Shirts", "Pants", "Shoes", "Jackets", "Accessories"] },
      { title: "Baby", items: ["Bodysuits", "Rompers", "Sets", "Shoes", "Accessories"] },
    ],
  },
  {
    name: "BRANDS",
    subcategories: [
      { title: "Popular", items: ["Nike", "Adidas", "Gucci", "Prada", "Zara", "H&M"] },
      { title: "Luxury", items: ["Louis Vuitton", "Chanel", "Dior", "Balenciaga", "Versace"] },
      { title: "Streetwear", items: ["Supreme", "Off-White", "Bape", "Stussy", "Palace"] },
    ],
  },
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="container">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Logo */}
            <div className="flex items-center gap-6">
              <Link href="/" className="flex-shrink-0">
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
                  THRIFT<span className="text-rose">TRENDY</span>
                </h1>
              </Link>
              <Link href="/dashboard" className="hidden md:flex items-center gap-2 px-4 py-2 bg-navy text-white text-xs font-semibold uppercase tracking-wider rounded-lg hover:bg-navy/90 transition-colors" style={{ fontFamily: "var(--font-body)" }}>
                Dashboard
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              {categories.map((category) => (
                <div
                  key={category.name}
                  className="relative group"
                  onMouseEnter={() => setActiveDropdown(category.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button className="nav-link flex items-center gap-1 py-6 text-xs font-semibold tracking-wider" style={{ fontFamily: "var(--font-body)" }}>
                    {category.name}
                    <ChevronDown className="w-3 h-3 transition-transform group-hover:rotate-180" />
                  </button>

                  {/* Mega Dropdown */}
                  <div
                    className={`mega-dropdown ${
                      activeDropdown === category.name ? "opacity-100 visible" : ""
                    }`}
                  >
                    <div className="container py-8">
                      <div className="grid grid-cols-4 gap-8">
                        {category.subcategories.map((sub) => (
                          <div key={sub.title}>
                            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-navy" style={{ fontFamily: "var(--font-display)" }}>
                              {sub.title}
                            </h4>
                            <ul className="space-y-2">
                              {sub.items.map((item) => (
                                <li key={item}>
                                  <Link
                                    href="/products"
                                    className="text-gray-600 hover:text-rose transition-colors text-sm"
                                    style={{ fontFamily: "var(--font-body)" }}
                                  >
                                    {item}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                        <div className="relative overflow-hidden rounded-lg">
                          <img
                            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=300&fit=crop"
                            alt="Featured"
                            className="w-full h-48 object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                            <div className="text-white">
                              <p className="text-xl font-semibold" style={{ fontFamily: "var(--font-display)" }}>NEW COLLECTION</p>
                              <p className="text-sm opacity-80" style={{ fontFamily: "var(--font-body)" }}>Up to 40% Off</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <Link href="/products" className="nav-link text-rose font-semibold text-xs tracking-wider" style={{ fontFamily: "var(--font-body)" }}>SALE</Link>
              <Link href="/products" className="nav-link text-xs font-semibold tracking-wider" style={{ fontFamily: "var(--font-body)" }}>NEW ARRIVALS</Link>
              <Link href="/blog" className="nav-link text-xs font-semibold tracking-wider" style={{ fontFamily: "var(--font-body)" }}>BLOG</Link>
              <Link href="/about" className="nav-link text-xs font-semibold tracking-wider" style={{ fontFamily: "var(--font-body)" }}>ABOUT</Link>
              <Link href="/contact" className="nav-link text-xs font-semibold tracking-wider" style={{ fontFamily: "var(--font-body)" }}>CONTACT US</Link>
            </div>

            {/* Icons */}
            <div className="flex items-center gap-4">
              <button className="p-2 hover:text-rose transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <button
                className="hidden sm:block p-2 hover:text-rose transition-colors"
                onClick={() => setAuthModalOpen(true)}
              >
                <User className="w-5 h-5" />
              </button>
              <button className="hidden sm:block p-2 hover:text-rose transition-colors relative">
                <Heart className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose text-white text-xs rounded-full flex items-center justify-center">
                  2
                </span>
              </button>
              <button className="p-2 hover:text-rose transition-colors relative">
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose text-white text-xs rounded-full flex items-center justify-center">
                  3
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 animate-slide-down">
            <div className="container py-4 space-y-4">
              {categories.map((category) => (
                <div key={category.name} className="border-b border-gray-200 pb-4">
                  <button className="w-full flex items-center justify-between py-2 font-medium text-sm uppercase tracking-wider" style={{ fontFamily: "var(--font-body)" }}>
                    {category.name}
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <Link href="/products" className="block py-2 font-medium text-rose text-sm uppercase tracking-wider">SALE</Link>
              <Link href="/products" className="block py-2 font-medium text-sm uppercase tracking-wider">NEW ARRIVALS</Link>
              <Link href="/blog" className="block py-2 font-medium text-sm uppercase tracking-wider">BLOG</Link>
              <Link href="/about" className="block py-2 font-medium text-sm uppercase tracking-wider">ABOUT</Link>
              <Link href="/contact" className="block py-2 font-medium text-sm uppercase tracking-wider">CONTACT US</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Auth Modal */}
      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </>
  );
};

export default Navbar;

