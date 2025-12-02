"use client";

import { Heart, ShoppingBag, Star } from "lucide-react";

interface ProductCardProps {
  image: string;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  isNew?: boolean;
  rating?: number;
}

const ProductCard = ({ image, name, price, originalPrice, discount, isNew, rating = 4 }: ProductCardProps) => {
  return (
    <div className="group bg-white rounded-xl overflow-hidden card-hover border border-gray-100">
      <div className="relative aspect-[3/4] overflow-hidden">
        <img src={image} alt={name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />

        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isNew && <span className="px-2 py-1 text-xs font-bold uppercase tracking-wider bg-navy text-white rounded" style={{ fontFamily: "var(--font-body)" }}>New</span>}
          {discount && <span className="px-2 py-1 text-xs font-bold uppercase tracking-wider bg-rose text-white rounded" style={{ fontFamily: "var(--font-body)" }}>-{discount}%</span>}
        </div>

        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
          <button className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-rose hover:text-white transition-colors">
            <Heart className="w-4 h-4" />
          </button>
          <button className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-navy hover:text-white transition-colors">
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button className="w-full py-3 bg-navy text-white text-sm font-medium uppercase tracking-wider hover:bg-navy/90 transition-colors rounded-lg" style={{ fontFamily: "var(--font-body)" }}>Add to Cart</button>
        </div>
      </div>

      <div className="p-4">
        {rating && (
          <div className="flex items-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (<Star key={i} className={`w-3 h-3 ${i < rating ? "text-gold fill-gold" : "text-gray-300"}`} />))}
          </div>
        )}
        <h3 className="font-medium text-sm text-gray-800 mb-2 line-clamp-2 group-hover:text-rose transition-colors uppercase" style={{ fontFamily: "var(--font-display)" }}>{name}</h3>
        <div className="flex items-center gap-2">
          <span className="font-bold text-lg text-navy" style={{ fontFamily: "var(--font-body)" }}>Ksh {price.toLocaleString()}</span>
          {originalPrice && <span className="text-sm text-gray-400 line-through" style={{ fontFamily: "var(--font-body)" }}>Ksh {originalPrice.toLocaleString()}</span>}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

