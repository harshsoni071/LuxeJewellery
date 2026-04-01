import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { CreditCard, Truck, Lock, ChevronRight, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';

const checkoutSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit mobile number'),
  address: z.string().min(10, 'Please enter your full address'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  pincode: z.string().regex(/^\d{6}$/, 'Please enter a valid 6-digit pincode'),
  payment: z.enum(['cod', 'online'], { required_error: 'Please select a payment method' }),
});

const indianStates = ['Andhra Pradesh', 'Delhi', 'Goa', 'Gujarat', 'Karnataka', 'Kerala', 'Maharashtra', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal'];

export default function CheckoutPage() {
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', address: '', city: '', state: '', pincode: '', payment: '' });
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [ordered, setOrdered] = useState(false);
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart } = useCart();

  const shipping = cartTotal >= 5000 ? 0 : 299;
  const tax = Math.round(cartTotal * 0.03);
  const total = cartTotal + shipping + tax;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async () => {
    const result = checkoutSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors = {};
      result.error.errors.forEach(e => { fieldErrors[e.path[0]] = e.message; });
      setErrors(fieldErrors);
      toast.error('Please fix the errors below', { style: { fontFamily: 'Jost', fontSize: '13px' } });
      return;
    }

    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setOrdered(true);
    clearCart();
    
    toast.success('🎉 Order placed successfully! Thank you for shopping with LUXE.', {
      duration: 5000,
      style: { fontFamily: 'Jost', fontSize: '13px', maxWidth: '400px' }
    });
  };

  if (ordered) {
    return (
      <div className="pt-32 min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mb-6 animate-float">
          <CheckCircle size={40} className="text-green-500" />
        </div>
        <h2 className="font-display text-4xl text-gray-900 mb-3">Order Confirmed!</h2>
        <p className="font-body text-sm text-gray-500 mb-2">Your order has been placed successfully.</p>
        <p className="font-body text-sm text-gray-500 mb-8">A confirmation email has been sent to <strong>{form.email}</strong></p>
        <div className="flex gap-4">
          <button onClick={() => navigate('/')} className="btn-gold inline-flex items-center gap-2">Back to Home</button>
          <button onClick={() => navigate('/products')} className="btn-outline-gold inline-flex items-center gap-2">Continue Shopping</button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-8">
          <p className="section-subtitle">Secure</p>
          <h1 className="section-title">Checkout</h1>
        </div>

        {/* Steps */}
        <div className="flex items-center gap-3 mb-10">
          {['Shipping', 'Payment', 'Review'].map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-body font-medium ${step >= i + 1 ? 'bg-gold-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                {i + 1}
              </div>
              <span className={`font-body text-xs tracking-widest uppercase ${step >= i + 1 ? 'text-gray-800' : 'text-gray-400'}`}>{s}</span>
              {i < 2 && <ChevronRight size={12} className="text-gray-300" />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2 bg-white p-8">
            {/* Shipping Info */}
            <div className="mb-8">
              <h2 className="font-accent text-xs tracking-[0.3em] uppercase text-gray-900 mb-5 flex items-center gap-2">
                <Truck size={14} className="text-gold-500" /> Shipping Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="md:col-span-2">
                  <label className="block font-body text-xs tracking-widest uppercase text-gray-500 mb-1.5">Full Name *</label>
                  <input
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="As on shipping label"
                    className={`w-full border px-4 py-3 text-sm font-body outline-none transition-colors ${errors.fullName ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-gold-400'}`}
                  />
                  {errors.fullName && <p className="font-body text-xs text-red-500 mt-1">{errors.fullName}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block font-body text-xs tracking-widest uppercase text-gray-500 mb-1.5">Email *</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@email.com"
                    className={`w-full border px-4 py-3 text-sm font-body outline-none transition-colors ${errors.email ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-gold-400'}`}
                  />
                  {errors.email && <p className="font-body text-xs text-red-500 mt-1">{errors.email}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label className="block font-body text-xs tracking-widest uppercase text-gray-500 mb-1.5">Phone *</label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    className={`w-full border px-4 py-3 text-sm font-body outline-none transition-colors ${errors.phone ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-gold-400'}`}
                  />
                  {errors.phone && <p className="font-body text-xs text-red-500 mt-1">{errors.phone}</p>}
                </div>

                {/* Address */}
                <div className="md:col-span-2">
                  <label className="block font-body text-xs tracking-widest uppercase text-gray-500 mb-1.5">Address *</label>
                  <textarea
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    rows={2}
                    placeholder="House no., Street, Area, Landmark"
                    className={`w-full border px-4 py-3 text-sm font-body outline-none transition-colors resize-none ${errors.address ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-gold-400'}`}
                  />
                  {errors.address && <p className="font-body text-xs text-red-500 mt-1">{errors.address}</p>}
                </div>

                {/* City */}
                <div>
                  <label className="block font-body text-xs tracking-widest uppercase text-gray-500 mb-1.5">City *</label>
                  <input
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="City"
                    className={`w-full border px-4 py-3 text-sm font-body outline-none transition-colors ${errors.city ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-gold-400'}`}
                  />
                  {errors.city && <p className="font-body text-xs text-red-500 mt-1">{errors.city}</p>}
                </div>

                {/* State */}
                <div>
                  <label className="block font-body text-xs tracking-widest uppercase text-gray-500 mb-1.5">State *</label>
                  <select
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    className={`w-full border px-4 py-3 text-sm font-body outline-none transition-colors bg-white ${errors.state ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-gold-400'}`}
                  >
                    <option value="">Select State</option>
                    {indianStates.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {errors.state && <p className="font-body text-xs text-red-500 mt-1">{errors.state}</p>}
                </div>

                {/* Pincode */}
                <div>
                  <label className="block font-body text-xs tracking-widest uppercase text-gray-500 mb-1.5">Pincode *</label>
                  <input
                    name="pincode"
                    value={form.pincode}
                    onChange={handleChange}
                    placeholder="6-digit pincode"
                    maxLength={6}
                    className={`w-full border px-4 py-3 text-sm font-body outline-none transition-colors ${errors.pincode ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-gold-400'}`}
                  />
                  {errors.pincode && <p className="font-body text-xs text-red-500 mt-1">{errors.pincode}</p>}
                </div>
              </div>
            </div>

            {/* Payment */}
            <div>
              <h2 className="font-accent text-xs tracking-[0.3em] uppercase text-gray-900 mb-5 flex items-center gap-2">
                <CreditCard size={14} className="text-gold-500" /> Payment Method
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { value: 'cod', label: 'Cash on Delivery', desc: 'Pay when delivered', icon: '💵' },
                  { value: 'online', label: 'Online Payment', desc: 'UPI / Cards / Net Banking', icon: '📱' },
                ].map(opt => (
                  <label
                    key={opt.value}
                    className={`flex items-center gap-4 p-4 border-2 cursor-pointer transition-all ${form.payment === opt.value ? 'border-gold-500 bg-gold-50' : 'border-gray-200 hover:border-gray-300'}`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={opt.value}
                      checked={form.payment === opt.value}
                      onChange={handleChange}
                      className="accent-yellow-600"
                    />
                    <span className="text-xl">{opt.icon}</span>
                    <div>
                      <p className="font-body text-sm font-medium text-gray-800">{opt.label}</p>
                      <p className="font-body text-xs text-gray-500">{opt.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
              {errors.payment && <p className="font-body text-xs text-red-500 mt-2">{errors.payment}</p>}
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white p-6 sticky top-24">
              <h3 className="font-accent text-xs tracking-[0.3em] uppercase text-gray-900 mb-5">Order Summary</h3>
              
              <div className="space-y-3 max-h-48 overflow-y-auto mb-4">
                {cart.map(item => (
                  <div key={`${item.id}-${item.selectedSize}`} className="flex gap-3">
                    <img src={item.images[0]} alt={item.name} className="w-12 h-14 object-cover bg-cream-100 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-body text-xs text-gray-800 line-clamp-1">{item.name}</p>
                      <p className="font-body text-[10px] text-gray-400 mt-0.5">Qty: {item.quantity}</p>
                      <p className="font-body text-xs font-medium text-gray-900">₹{(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2 pt-4 border-t border-gray-100 text-sm font-body">
                <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>₹{cartTotal.toLocaleString()}</span></div>
                <div className="flex justify-between text-gray-600"><span>Shipping</span><span className={shipping === 0 ? 'text-green-600' : ''}>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span></div>
                <div className="flex justify-between text-gray-600"><span>GST (3%)</span><span>₹{tax.toLocaleString()}</span></div>
                <div className="flex justify-between font-semibold text-gray-900 pt-3 border-t border-gray-100 text-base">
                  <span>Total</span><span>₹{total.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={handleSubmit}
                disabled={loading}
                className="btn-gold w-full mt-5 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed py-4"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Placing Order...
                  </span>
                ) : (
                  <><Lock size={12} /> Place Order — ₹{total.toLocaleString()}</>
                )}
              </button>

              <p className="font-body text-[10px] text-gray-400 text-center mt-3 flex items-center justify-center gap-1">
                <Lock size={9} /> Secured by SSL Encryption
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
