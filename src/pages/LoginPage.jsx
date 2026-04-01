import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = loginSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors = {};
      result.error.errors.forEach(e => { fieldErrors[e.path[0]] = e.message; });
      setErrors(fieldErrors);
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    toast.success('Welcome back to LUXE Jewels!', { style: { fontFamily: 'Jost', fontSize: '13px' } });
    navigate('/');
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2">
      {/* Left — image */}
      <div className="hidden md:block relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1573408301185-9519f94815b2?w=1000&q=90"
          alt="Luxury jewellery"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/30" />
        <div className="absolute bottom-12 left-12">
          <h2 className="font-accent text-2xl tracking-[0.3em] text-white">LUXE</h2>
          <p className="font-body text-xs tracking-[0.4em] uppercase text-gold-400 mt-0.5">Fine Jewels Since 1985</p>
        </div>
      </div>

      {/* Right — form */}
      <div className="flex flex-col items-center justify-center px-8 py-16 bg-white">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <Link to="/" className="inline-block">
              <h1 className="font-accent text-3xl tracking-[0.4em] text-gray-900">LUXE</h1>
              <p className="font-body text-[9px] tracking-[0.5em] uppercase text-gold-600 -mt-1">JEWELS</p>
            </Link>
            <h2 className="font-display text-3xl font-light text-gray-900 mt-8 mb-2">Welcome Back</h2>
            <p className="font-body text-sm text-gray-500">Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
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
              <div className="flex justify-between mb-1.5">
                <label className="font-body text-[10px] tracking-[0.2em] uppercase text-gray-500">Password</label>
                <Link to="#" className="font-body text-[10px] text-gold-600 hover:text-gold-700 tracking-wide">Forgot password?</Link>
              </div>
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className={`w-full border px-4 py-3.5 text-sm font-body outline-none transition-colors pr-12 ${errors.password ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-gold-400'}`}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.password && <p className="font-body text-xs text-red-500 mt-1">{errors.password}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-gold w-full py-4 flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? (
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
              ) : (
                <><span>Sign In</span> <ArrowRight size={14} /></>
              )}
            </button>
          </form>

          <div className="divider-gold my-6">
            <span className="font-body text-[10px] tracking-widest uppercase text-gray-400 px-3">Or</span>
          </div>

          <p className="text-center font-body text-sm text-gray-600">
            New to LUXE Jewels?{' '}
            <Link to="/signup" className="text-gold-600 hover:text-gold-700 font-medium">Create Account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
