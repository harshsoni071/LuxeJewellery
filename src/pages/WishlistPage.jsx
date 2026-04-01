import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import WishlistItem from '../components/WishlistItem';
import { useWishlist } from '../context/WishlistContext';

export default function WishlistPage() {
  const { wishlist } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <div className="pt-32 min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <div className="w-20 h-20 rounded-full bg-cream-200 flex items-center justify-center mb-6">
          <Heart size={32} className="text-gray-300" />
        </div>
        <h2 className="font-display text-3xl text-gray-900 mb-2">Your wishlist is empty</h2>
        <p className="font-body text-sm text-gray-500 mb-8">Save pieces you love to discover them later</p>
        <Link to="/products" className="btn-gold inline-flex items-center gap-2">
          Explore Collection <ArrowRight size={14} />
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="section-subtitle">Saved</p>
            <h1 className="section-title">
              My Wishlist <span className="font-body text-xl text-gray-400 font-light">({wishlist.length} items)</span>
            </h1>
          </div>
          <Link to="/products" className="hidden sm:flex items-center gap-2 font-body text-xs tracking-widest uppercase text-gold-600 hover:gap-3 transition-all">
            Continue Shopping <ArrowRight size={12} />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {wishlist.map(product => (
            <WishlistItem key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
