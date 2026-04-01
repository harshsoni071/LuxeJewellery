import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, Search, Menu, X, ChevronDown, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { products } from '../data/products';

const categories = [
  { name: 'Rings', path: '/products?category=rings' },
  { name: 'Earrings', path: '/products?category=earrings' },
  { name: 'Necklaces', path: '/products?category=necklaces' },
  { name: 'Bracelets', path: '/products?category=bracelets' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [scrolled, setScrolled] = useState(false);
  const { cartCount } = useCart();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();
  const searchRef = useRef();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const results = products.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
        setSearchQuery('');
        setSearchResults([]);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery('');
      setSearchResults([]);
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-white/90 backdrop-blur-sm'}`}>
      {/* Top bar */}
      <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-center py-2 px-4">
        <p className="text-xs font-body tracking-[0.2em] uppercase text-gold-400">Free shipping on orders above ₹5,000 | BIS Hallmarked Jewellery</p>
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Mobile menu button */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-gray-700 p-1">
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* Logo */}
          <Link to="/" className="flex flex-col items-center">
            <span className="font-accent text-xl md:text-2xl tracking-[0.3em] text-gray-900">LUXE</span>
            <span className="font-body text-[8px] tracking-[0.5em] uppercase text-gold-600 -mt-1">JEWELS</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="nav-link">Home</Link>
            
            {/* Categories dropdown */}
            <div className="relative" onMouseEnter={() => setCatOpen(true)} onMouseLeave={() => setCatOpen(false)}>
              <button className="nav-link flex items-center gap-1">
                Collections <ChevronDown size={13} className={`transition-transform ${catOpen ? 'rotate-180' : ''}`} />
              </button>
              {catOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white border border-gray-100 shadow-xl rounded-none w-48 animate-fade-in">
                  {categories.map(cat => (
                    <Link
                      key={cat.name}
                      to={cat.path}
                      className="block px-5 py-3 text-xs font-body tracking-widest uppercase text-gray-700 hover:text-gold-600 hover:bg-cream-100 transition-colors border-b border-gray-50 last:border-0"
                      onClick={() => setCatOpen(false)}
                    >
                      {cat.name}
                    </Link>
                  ))}
                  <Link to="/products" className="block px-5 py-3 text-xs font-body tracking-widest uppercase text-gold-600 hover:bg-cream-100 transition-colors font-medium" onClick={() => setCatOpen(false)}>
                    All Jewellery →
                  </Link>
                </div>
              )}
            </div>
            
            <Link to="/products" className="nav-link">Shop</Link>
            <Link to="/products?occasion=Wedding" className="nav-link">Bridal</Link>
          </div>

          {/* Right icons */}
          <div className="flex items-center gap-3 md:gap-4">
            {/* Search */}
            <div className="relative" ref={searchRef}>
              <button onClick={() => { setSearchOpen(!searchOpen); }} className="text-gray-700 hover:text-gold-600 transition-colors p-1">
                <Search size={18} />
              </button>
              {searchOpen && (
                <div className="absolute right-0 top-10 w-72 bg-white shadow-2xl border border-gray-100 z-50 animate-fade-in">
                  <form onSubmit={handleSearchSubmit} className="flex items-center border-b border-gray-100">
                    <Search size={14} className="ml-3 text-gray-400 flex-shrink-0" />
                    <input
                      autoFocus
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      placeholder="Search jewellery..."
                      className="w-full px-3 py-3 text-sm font-body outline-none text-gray-800 placeholder-gray-400"
                    />
                  </form>
                  {searchResults.length > 0 && (
                    <div>
                      {searchResults.map(p => (
                        <Link
                          key={p.id}
                          to={`/products/${p.id}`}
                          className="flex items-center gap-3 px-4 py-2 hover:bg-cream-100 transition-colors"
                          onClick={() => { setSearchOpen(false); setSearchQuery(''); setSearchResults([]); }}
                        >
                          <img src={p.images[0]} alt={p.name} className="w-10 h-10 object-cover" />
                          <div>
                            <p className="text-xs font-body font-medium text-gray-800">{p.name}</p>
                            <p className="text-xs text-gold-600">₹{p.price.toLocaleString()}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Wishlist */}
            <Link to="/wishlist" className="relative text-gray-700 hover:text-gold-600 transition-colors p-1">
              <Heart size={18} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-gold-500 text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center font-body font-bold">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link to="/cart" className="relative text-gray-700 hover:text-gold-600 transition-colors p-1">
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gold-500 text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center font-body font-bold">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Login */}
            <Link to="/login" className="hidden sm:flex items-center gap-1 text-gray-700 hover:text-gold-600 transition-colors">
              <User size={16} />
              <span className="text-xs font-body tracking-widest uppercase">Login</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg animate-fade-in">
          <div className="px-6 py-4 space-y-1">
            <Link to="/" className="block py-3 text-sm font-body tracking-widest uppercase text-gray-700 border-b border-gray-50" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link to="/products" className="block py-3 text-sm font-body tracking-widest uppercase text-gray-700 border-b border-gray-50" onClick={() => setMobileOpen(false)}>All Jewellery</Link>
            {categories.map(cat => (
              <Link key={cat.name} to={cat.path} className="block py-2 pl-4 text-xs font-body tracking-widest uppercase text-gray-500 border-b border-gray-50 hover:text-gold-600" onClick={() => setMobileOpen(false)}>
                — {cat.name}
              </Link>
            ))}
            <Link to="/login" className="block py-3 text-sm font-body tracking-widest uppercase text-gold-600" onClick={() => setMobileOpen(false)}>Login / Signup</Link>
          </div>
        </div>
      )}
    </header>
  );
}
