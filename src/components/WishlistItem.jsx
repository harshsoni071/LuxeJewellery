import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, Star } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

export default function WishlistItem({ product }) {
  const { removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="group bg-white border border-gray-100 hover:border-gold-200 hover:shadow-md transition-all duration-300">
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-cream-100">
        <Link to={`/products/${product.id}`}>
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
        {discount > 0 && (
          <span className="absolute top-2 left-2 bg-gold-500 text-white text-[9px] font-body tracking-wide px-2 py-0.5">−{discount}%</span>
        )}
        <button
          onClick={() => removeFromWishlist(product.id)}
          className="absolute top-2 right-2 w-7 h-7 bg-white/90 flex items-center justify-center hover:bg-red-50 transition-colors shadow-sm opacity-0 group-hover:opacity-100"
        >
          <Trash2 size={12} className="text-gray-500 hover:text-red-500" />
        </button>
      </div>

      {/* Info */}
      <div className="p-4">
        <Link to={`/products/${product.id}`}>
          <h3 className="font-display text-base font-light text-gray-900 hover:text-gold-700 transition-colors line-clamp-1 mb-1">
            {product.name}
          </h3>
        </Link>
        
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={9} className={i < Math.floor(product.rating) ? 'fill-gold-500 text-gold-500' : 'text-gray-200'} />
          ))}
          <span className="text-[10px] font-body text-gray-400 ml-0.5">({product.reviews})</span>
        </div>

        <div className="flex items-baseline gap-2 mb-3">
          <span className="font-body font-medium text-gray-900">₹{product.price.toLocaleString()}</span>
          {product.originalPrice && (
            <span className="font-body text-xs text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
          )}
        </div>

        <button
          onClick={() => addToCart(product)}
          className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white text-[10px] font-body tracking-widest uppercase py-2.5 hover:bg-gold-600 transition-colors"
        >
          <ShoppingBag size={11} />
          Move to Cart
        </button>
      </div>
    </div>
  );
}
