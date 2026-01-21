import { Heart } from "lucide-react";
import { useWishlist } from "@/contexts/WishlistContext";

interface ProductCardProps {
  id: number;
  brand: string;
  name: string;
  image: string;
  price: number;
  originalPrice: number;
  discount: number;
  rating?: number;
  reviews?: number;
}

export const ProductCard = ({
  id,
  brand,
  name,
  image,
  price,
  originalPrice,
  discount,
  rating,
  reviews,
}: ProductCardProps) => {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const wishlisted = isWishlisted(id);

  return (
    <div className="group bg-card rounded-lg overflow-hidden shadow-card hover-lift cursor-pointer animate-fade-in">
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={image}
          alt={`${brand} ${name}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(id);
          }}
          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:scale-110 transition-transform"
        >
          <Heart
            className={`h-5 w-5 transition-colors ${
              wishlisted ? "fill-primary text-primary" : "text-muted-foreground"
            }`}
          />
        </button>

        {/* Rating Badge */}
        {rating && (
          <div className="absolute bottom-3 left-3 bg-white/95 px-2 py-1 rounded text-xs font-semibold flex items-center gap-1">
            <span>{rating}</span>
            <span className="text-myntra-success">★</span>
            {reviews && <span className="text-muted-foreground">| {reviews}</span>}
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-3">
        <h3 className="font-bold text-foreground text-sm truncate">{brand}</h3>
        <p className="text-muted-foreground text-sm truncate mt-0.5">{name}</p>
        
        <div className="flex items-center gap-2 mt-2">
          <span className="font-bold text-foreground">Rs. {price}</span>
          <span className="text-price-strike">Rs. {originalPrice}</span>
          <span className="text-discount text-sm font-semibold">({discount}% OFF)</span>
        </div>
      </div>
    </div>
  );
};
