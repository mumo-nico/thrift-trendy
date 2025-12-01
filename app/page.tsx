import Topbar from "@/components/layout/Topbar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroGrid from "@/components/sections/HeroGrid";
import FlashSale from "@/components/sections/FlashSale";
import BagBanner from "@/components/sections/BagBanner";
import ShopByCategory from "@/components/sections/ShopByCategory";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import PromoBanner from "@/components/sections/PromoBanner";
import TopBrands from "@/components/sections/TopBrands";
import SummerBanner from "@/components/sections/SummerBanner";
import SellingProducts from "@/components/sections/SellingProducts";
import GenderExclusive from "@/components/sections/GenderExclusive";
import NewArrivals from "@/components/sections/NewArrivals";
import InstagramFeed from "@/components/sections/InstagramFeed";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* 1. Topbar */}
      <Topbar />

      {/* 2. Navbar - Sticky */}
      <Navbar />

      <main>
        {/* 3. Hero Section with 6 cards */}
        <HeroGrid />

        {/* 4. Flash Sale (8 cards 4x4) */}
        <FlashSale />

        {/* 5. Bag Banner (3 cards) */}
        <BagBanner />

        {/* 6. Shop By Category (4 cards) */}
        <ShopByCategory />

        {/* 7. Featured Products (8 cards 4x4) */}
        <FeaturedProducts />

        {/* 8. 30% Off Promo Banner (1 big card) */}
        <PromoBanner />

        {/* 9. Top Brands (8 cards 4x4) */}
        <TopBrands />

        {/* 10. Summer Sale Banner (22% off) */}
        <SummerBanner />

        {/* 11. Selling Products (9 cards 3x3) */}
        <SellingProducts />

        {/* 12. Women & Men Exclusive (2 cards) */}
        <GenderExclusive />

        {/* 13. New Arrivals (8 cards 4x4) */}
        <NewArrivals />

        {/* 14. Instagram Feed */}
        <InstagramFeed />
      </main>

      {/* 15 & 16. Footer with Copyright */}
      <Footer />
    </div>
  );
}
