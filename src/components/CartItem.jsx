import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex gap-4 py-5 border-b border-gray-100 group">
      {/* Image */}
      <Link to={`/products/${item.id}`} className="flex-shrink-0">
        <img src={item.images[0]} alt={item.name} className="w-20 h-24 md:w-24 md:h-28 object-cover bg-cream-100" />
      </Link>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start gap-2">
          <div>
            <Link to={`/products/${item.id}`}>
              <h3 className="font-display text-base font-light text-gray-900 hover:text-gold-700 transition-colors line-clamp-2 leading-tight">
                {item.name}
              </h3>
            </Link>
            <p className="font-body text-xs text-gray-400 mt-1 tracking-wide capitalize">{item.metal} • {item.selectedSize}</p>
          </div>
          <button
            onClick={() => removeFromCart(item.id, item.selectedSize)}
            className="text-gray-300 hover:text-red-400 transition-colors flex-shrink-0 p-1"
          >
            <Trash2 size={14} />
          </button>
        </div>

        <div className="flex items-center justify-between mt-3">
          {/* Quantity */}
          <div className="flex items-center border border-gray-200">
            <button
              onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)}
              disabled={item.quantity <= 1}
              className="w-7 h-7 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-30 transition-colors"
            >
              <Minus size={11} />
            </button>
            <span className="w-8 text-center font-body text-sm font-medium text-gray-800">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
              className="w-7 h-7 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors"
            >
              <Plus size={11} />
            </button>
          </div>

          {/* Price */}
          <div className="text-right">
            <p className="font-body font-medium text-gray-900">₹{(item.price * item.quantity).toLocaleString()}</p>
            {item.quantity > 1 && (
              <p className="font-body text-xs text-gray-400">₹{item.price.toLocaleString()} each</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
