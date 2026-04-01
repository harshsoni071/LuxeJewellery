import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star, Eye, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function ProductCard({ product, skeleton = false }) {
  const [hovered, setHovered] = useState(false);
  const { addToCart } = useCart();
  const { addToWishlist, isInWishlist } = useWishlist();

  if (skeleton) {
    return (
      <div className="group">
        <div className="skeleton aspect-[3/4] w-full mb-3 rounded-none" />
        <div className="skeleton h-4 w-3/4 mb-2 rounded" />
        <div className="skeleton h-3 w-1/2 rounded" />
      </div>
    );
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div
      className="group cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative overflow-hidden bg-cream-100 aspect-[3/4]">
        {/* Image */}
        <Link to={`/products/${product.id}`}>
          <img
            src={hovered && product.images[1] ? product.images[1] : product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="bg-gray-900 text-white text-[9px] font-body font-medium tracking-[0.2em] uppercase px-2 py-1">New</span>
          )}
          {discount > 0 && (
            <span className="bg-gold-500 text-white text-[9px] font-body font-medium tracking-[0.1em] px-2 py-1">−{discount}%</span>
          )}
          {product.isBestSeller && (
            <span className="bg-white text-gray-900 text-[9px] font-body font-medium tracking-[0.1em] uppercase px-2 py-1 border border-gray-200">Bestseller</span>
          )}
        </div>

        {/* Wishlist button */}
        <button
          onClick={() => addToWishlist(product)}
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-white/90 hover:bg-white transition-all duration-200 shadow-sm"
        >
          <Heart
            size={14}
            className={`transition-colors ${isInWishlist(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
          />
        </button>

        {/* Quick actions overlay */}
        <div className={`absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm py-3 px-4 flex gap-3 transition-all duration-300 ${hovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
          <button
            onClick={() => addToCart(product)}
            className="flex-1 flex items-center justify-center gap-2 bg-gray-900 text-white text-[10px] font-body tracking-widest uppercase py-2.5 hover:bg-gold-600 transition-colors"
          >
            <ShoppingBag size={12} />
            Add to Cart
          </button>
          <Link
            to={`/products/${product.id}`}
            className="w-10 flex items-center justify-center border border-gray-200 text-gray-600 hover:border-gold-400 hover:text-gold-600 transition-colors"
          >
            <Eye size={14} />
          </Link>
        </div>
      </div>

      {/* Info */}
      <div className="mt-3 px-0.5">
        <Link to={`/products/${product.id}`}>
          <h3 className="font-display text-base font-light text-gray-900 leading-tight mb-1 group-hover:text-gold-700 transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        
        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-1.5">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={10}
                className={i < Math.floor(product.rating) ? 'fill-gold-500 text-gold-500' : 'text-gray-300'}
              />
            ))}
          </div>
          <span className="text-[10px] font-body text-gray-500">({product.reviews})</span>
        </div>

        <div className="flex items-baseline gap-2">
          <span className="font-body font-medium text-gray-900 text-sm">₹{product.price.toLocaleString()}</span>
          {product.originalPrice && (
            <span className="font-body text-xs text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
          )}
        </div>
      </div>
    </div>
  );
}
