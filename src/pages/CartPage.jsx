import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Lock } from 'lucide-react';
import CartItem from '../components/CartItem';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

export default function CartPage() {
  const { cart, cartTotal, cartCount } = useCart();
  
  const shipping = cartTotal >= 5000 ? 0 : 299;
  const tax = Math.round(cartTotal * 0.03);
  const total = cartTotal + shipping + tax;
  
  const suggestions = products.filter(p => !cart.find(c => c.id === p.id)).slice(0, 4);

  if (cart.length === 0) {
    return (
      <div className="pt-32 min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <div className="w-20 h-20 rounded-full bg-cream-200 flex items-center justify-center mb-6">
          <ShoppingBag size={32} className="text-gray-300" />
        </div>
        <h2 className="font-display text-3xl text-gray-900 mb-2">Your cart is empty</h2>
        <p className="font-body text-sm text-gray-500 mb-8">Discover our exquisite jewellery collection</p>
        <Link to="/products" className="btn-gold inline-flex items-center gap-2">
          Explore Collection <ArrowRight size={14} />
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="mb-8">
          <p className="section-subtitle">Shopping</p>
          <h1 className="section-title">Your Cart <span className="font-body text-xl text-gray-400 font-light">({cartCount} items)</span></h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="divide-y divide-gray-100">
              {cart.map(item => (
                <CartItem key={`${item.id}-${item.selectedSize}`} item={item} />
              ))}
            </div>
            
            <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-100">
              <Link to="/products" className="flex items-center gap-2 font-body text-xs tracking-widest uppercase text-gray-500 hover:text-gold-600 transition-colors">
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-cream-100 p-6 sticky top-24">
              <h3 className="font-accent text-xs tracking-[0.3em] uppercase text-gray-900 mb-5">Order Summary</h3>
              
              <div className="space-y-3 mb-5">
                <div className="flex justify-between font-body text-sm text-gray-600">
                  <span>Subtotal ({cartCount} items)</span>
                  <span>₹{cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-body text-sm text-gray-600">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-green-600' : ''}>
                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                  </span>
                </div>
                <div className="flex justify-between font-body text-sm text-gray-600">
                  <span>GST (3%)</span>
                  <span>₹{tax.toLocaleString()}</span>
                </div>
              </div>

              {shipping > 0 && (
                <p className="font-body text-[10px] text-gray-500 mb-4 bg-white p-2 text-center">
                  Add ₹{(5000 - cartTotal).toLocaleString()} more for free shipping
                </p>
              )}

              <div className="flex justify-between font-body text-sm font-semibold text-gray-900 pt-4 border-t border-gray-200 mb-6">
                <span>Total</span>
                <span className="text-base">₹{total.toLocaleString()}</span>
              </div>

              <Link to="/checkout" className="btn-gold w-full flex items-center justify-center gap-2 text-center">
                <Lock size={12} />
                Proceed to Checkout
              </Link>

              <div className="mt-4 flex justify-center gap-4">
                {['VISA', 'MC', 'UPI', 'COD'].map(m => (
                  <span key={m} className="font-body text-[9px] tracking-widest text-gray-400 uppercase border border-gray-200 px-2 py-0.5">{m}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Suggestions */}
        <div className="mt-16">
          <div className="mb-8">
            <p className="section-subtitle">You Might Love</p>
            <h2 className="font-display text-3xl font-light text-gray-900">Complete Your Look</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {suggestions.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
