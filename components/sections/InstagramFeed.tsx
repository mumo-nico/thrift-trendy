"use client";

import { Instagram } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";

const instagramPosts = [
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=300&h=300&fit=crop",
];

const InstagramFeed = () => {
  return (
    <section className="py-12 md:py-16">
      <div className="container">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Instagram className="w-6 h-6 text-rose" />
            <p className="text-rose text-sm uppercase tracking-widest font-medium" style={{ fontFamily: "var(--font-body)" }}>@thriftytrend</p>
          </div>
          <SectionTitle title="Our Instagram" className="flex flex-col items-center" />
          <p className="text-gray-600 mt-2" style={{ fontFamily: "var(--font-body)" }}>Follow us for daily inspiration and style updates</p>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-4">
          {instagramPosts.map((post, index) => (
            <a key={index} href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="relative aspect-square overflow-hidden group">
              <img src={post} alt={`Instagram post ${index + 1}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-rose/0 group-hover:bg-rose/60 transition-colors duration-300 flex items-center justify-center">
                <Instagram className="w-8 h-8 text-white opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;

