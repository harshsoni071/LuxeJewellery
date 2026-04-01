import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';

const signupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters').regex(/[A-Z]/, 'Must contain at least one uppercase letter').regex(/[0-9]/, 'Must contain at least one number'),
  confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export default function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = signupSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors = {};
      result.error.errors.forEach(e => { fieldErrors[e.path[0]] = e.message; });
      setErrors(fieldErrors);
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    toast.success('Account created! Welcome to LUXE Jewels 💎', { style: { fontFamily: 'Jost', fontSize: '13px' }, duration: 4000 });
    navigate('/');
  };

  const getPasswordStrength = () => {
    const p = form.password;
    if (!p) return { level: 0, label: '', color: '' };
    if (p.length < 6) return { level: 1, label: 'Weak', color: 'bg-red-400' };
    if (p.length < 8) return { level: 2, label: 'Fair', color: 'bg-yellow-400' };
    if (/[A-Z]/.test(p) && /[0-9]/.test(p)) return { level: 4, label: 'Strong', color: 'bg-green-500' };
    return { level: 3, label: 'Good', color: 'bg-blue-400' };
  };

  const strength = getPasswordStrength();

  return (
    <div className="min-h-screen grid md:grid-cols-2">
      {/* Left — image */}
      <div className="hidden md:block relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1000&q=90"
          alt="Luxury jewellery"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/30" />
        <div className="absolute bottom-12 left-12">
          <p className="font-body text-sm text-white/70 max-w-xs leading-relaxed font-light">Join thousands of jewellery lovers who trust LUXE for life's most precious moments.</p>
        </div>
      </div>

      {/* Right — form */}
      <div className="flex flex-col items-center justify-center px-8 py-12 bg-white overflow-y-auto">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Link to="/" className="inline-block">
              <h1 className="font-accent text-3xl tracking-[0.4em] text-gray-900">LUXE</h1>
              <p className="font-body text-[9px] tracking-[0.5em] uppercase text-gold-600 -mt-1">JEWELS</p>
            </Link>
            <h2 className="font-display text-3xl font-light text-gray-900 mt-8 mb-2">Create Account</h2>
            <p className="font-body text-sm text-gray-500">Join the world of fine jewellery</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block font-body text-[10px] tracking-[0.2em] uppercase text-gray-500 mb-1.5">Full Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                className={`w-full border px-4 py-3.5 text-sm font-body outline-none transition-colors ${errors.name ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-gold-400'}`}
              />
              {errors.name && <p className="font-body text-xs text-red-500 mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block font-body text-[10px] tracking-[0.2em] uppercase text-gray-500 mb-1.5">Email Address</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={`w-full border px-4 py-3.5 text-sm font-body outline-none transition-colors ${errors.email ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-gold-400'}`}
              />
              {errors.email && <p className="font-body text-xs text-red-500 mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block font-body text-[10px] tracking-[0.2em] uppercase text-gray-500 mb-1.5">Password</label>
              <div className="relative">
                <input
                  name="password"
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Min. 8 characters"
                  className={`w-full border px-4 py-3.5 text-sm font-body outline-none transition-colors pr-12 ${errors.password ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-gold-400'}`}
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {form.password && (
                <div className="flex gap-1 mt-2">
                  {[1,2,3,4].map(i => (
                    <div key={i} className={`flex-1 h-1 rounded-full transition-colors ${i <= strength.level ? strength.color : 'bg-gray-200'}`} />
                  ))}
                  <span className="font-body text-[10px] text-gray-500 ml-2">{strength.label}</span>
                </div>
              )}
              {errors.password && <p className="font-body text-xs text-red-500 mt-1">{errors.password}</p>}
            </div>

            <div>
              <label className="block font-body text-[10px] tracking-[0.2em] uppercase text-gray-500 mb-1.5">Confirm Password</label>
              <div className="relative">
                <input
                  name="confirmPassword"
                  type={showConfirm ? 'text' : 'password'}
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter your password"
                  className={`w-full border px-4 py-3.5 text-sm font-body outline-none transition-colors pr-12 ${errors.confirmPassword ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-gold-400'}`}
                />
                <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                  {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.confirmPassword && <p className="font-body text-xs text-red-500 mt-1">{errors.confirmPassword}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-gold w-full py-4 flex items-center justify-center gap-2 mt-2 disabled:opacity-60"
            >
              {loading ? (
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
              ) : (
                <><span>Create Account</span><ArrowRight size={14} /></>
              )}
            </button>
          </form>

          <p className="text-center font-body text-sm text-gray-600 mt-5">
            Already a member?{' '}
            <Link to="/login" className="text-gold-600 hover:text-gold-700 font-medium">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
