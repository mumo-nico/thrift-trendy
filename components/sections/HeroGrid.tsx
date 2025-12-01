"use client";

import Link from "next/link";

const heroItems = [
  {
    title: "MEN'S COLLECTIONS",
    subtitle: "#LATEST_COLLECTION2024",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&h=600&fit=crop",
  },
  {
    title: "NEW SPORTS",
    subtitle: "Up to 30% Off",
    image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=600&h=400&fit=crop",
  },
  {
    title: "DRESS WOMEN",
    subtitle: "New Arrivals",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=400&fit=crop",
  },
  {
    title: "SUNGLASSES",
    subtitle: "50% OFF",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&h=400&fit=crop",
  },
  {
    title: "EXPLORE COUPONS",
    subtitle: "#LATEST_COLLECTION2024",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&h=400&fit=crop",
  },
  {
    title: "EXCLUSIVE GADGETS",
    subtitle: "New Tech Collection",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=600&fit=crop",
  },
];

const HeroGrid = () => {
  return (
    <section className="py-8 md:py-12">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6">
          {/* First Large Card - Left (spans 2 rows) */}
          <div className="md:row-span-2 relative overflow-hidden rounded-xl group cursor-pointer animate-fade-up">
            <img
              src={heroItems[0].image}
              alt={heroItems[0].title}
              className="w-full h-64 md:h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="card-overlay" />
            <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
              <p className="text-white/80 text-xs uppercase tracking-[0.2em] mb-2" style={{ fontFamily: "var(--font-body)" }}>{heroItems[0].subtitle}</p>
              <h3 className="text-2xl md:text-4xl font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>{heroItems[0].title}</h3>
              <Link href="/products" className="mt-4 btn-outline-light px-6 py-2 w-fit text-sm uppercase tracking-wider rounded-lg">
                Shop Now
              </Link>
            </div>
          </div>

          {/* Top Row - 2 Cards (middle columns) */}
          {heroItems.slice(1, 3).map((item, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-xl group cursor-pointer animate-fade-up"
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 md:h-56 object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="card-overlay" />
              <div className="absolute inset-0 flex flex-col justify-end p-5">
                <p className="text-white/80 text-xs uppercase tracking-wider mb-1" style={{ fontFamily: "var(--font-body)" }}>{item.subtitle}</p>
                <h3 className="text-xl md:text-2xl font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>{item.title}</h3>
              </div>
            </div>
          ))}

          {/* Second Large Card - Right (spans 2 rows) */}
          <div className="md:row-span-2 relative overflow-hidden rounded-xl group cursor-pointer animate-fade-up delay-400">
            <img
              src={heroItems[5].image}
              alt={heroItems[5].title}
              className="w-full h-64 md:h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="card-overlay" />
            <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
              <p className="text-white/80 text-xs uppercase tracking-[0.2em] mb-2" style={{ fontFamily: "var(--font-body)" }}>{heroItems[5].subtitle}</p>
              <h3 className="text-2xl md:text-4xl font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>{heroItems[5].title}</h3>
              <Link href="/products" className="mt-4 btn-outline-light px-6 py-2 w-fit text-sm uppercase tracking-wider rounded-lg">
                Shop Now
              </Link>
            </div>
          </div>

          {/* Bottom Row - 2 Cards (middle columns, same width as top row) */}
          {heroItems.slice(3, 5).map((item, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-xl group cursor-pointer animate-fade-up"
              style={{ animationDelay: `${(index + 3) * 100}ms` }}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 md:h-56 object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="card-overlay" />
              <div className="absolute inset-0 flex flex-col justify-end p-5">
                <p className="text-white/80 text-xs uppercase tracking-wider mb-1" style={{ fontFamily: "var(--font-body)" }}>{item.subtitle}</p>
                <h3 className="text-xl md:text-2xl font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroGrid;

