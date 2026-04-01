import { useState } from 'react';
import { ChevronDown, ChevronUp, X } from 'lucide-react';

const metals = ['Gold', 'Silver', 'Diamond'];
const occasions = ['Wedding', 'Festive', 'Daily', 'Party', 'Formal', 'Casual', 'Anniversary', 'Engagement'];
const categories = ['rings', 'earrings', 'necklaces', 'bracelets'];

export default function FilterSidebar({ filters, setFilters, onClose }) {
  const [openSections, setOpenSections] = useState({ category: true, price: true, metal: true, rating: true, occasion: false });

  const toggle = (section) => setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));

  const toggleMetal = (metal) => {
    setFilters(prev => ({
      ...prev,
      metals: prev.metals.includes(metal) ? prev.metals.filter(m => m !== metal) : [...prev.metals, metal]
    }));
  };

  const toggleOccasion = (occ) => {
    setFilters(prev => ({
      ...prev,
      occasions: prev.occasions.includes(occ) ? prev.occasions.filter(o => o !== occ) : [...prev.occasions, occ]
    }));
  };

  const resetFilters = () => {
    setFilters({ category: '', minPrice: 0, maxPrice: 150000, metals: [], rating: 0, occasions: [] });
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-accent text-xs tracking-[0.3em] uppercase text-gray-900">Filters</h2>
        <div className="flex items-center gap-3">
          <button onClick={resetFilters} className="text-[10px] font-body tracking-widest uppercase text-gold-600 hover:text-gold-700">Clear All</button>
          {onClose && <button onClick={onClose} className="lg:hidden"><X size={16} /></button>}
        </div>
      </div>

      {/* Category */}
      <div className="mb-5 border-b border-gray-100 pb-5">
        <button onClick={() => toggle('category')} className="flex items-center justify-between w-full mb-3">
          <span className="font-body text-xs tracking-widest uppercase font-medium text-gray-800">Category</span>
          {openSections.category ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
        </button>
        {openSections.category && (
          <div className="space-y-2">
            {categories.map(cat => (
              <label key={cat} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="radio"
                  name="category"
                  checked={filters.category === cat}
                  onChange={() => setFilters(prev => ({ ...prev, category: prev.category === cat ? '' : cat }))}
                  className="accent-yellow-600 w-3 h-3"
                />
                <span className="font-body text-sm capitalize text-gray-600 group-hover:text-gold-600 transition-colors">{cat}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price Range */}
      <div className="mb-5 border-b border-gray-100 pb-5">
        <button onClick={() => toggle('price')} className="flex items-center justify-between w-full mb-3">
          <span className="font-body text-xs tracking-widest uppercase font-medium text-gray-800">Price Range</span>
          {openSections.price ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
        </button>
        {openSections.price && (
          <div>
            <div className="flex justify-between mb-2">
              <span className="font-body text-xs text-gray-500">₹{filters.minPrice.toLocaleString()}</span>
              <span className="font-body text-xs text-gray-500">₹{filters.maxPrice.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="0"
              max="150000"
              step="1000"
              value={filters.maxPrice}
              onChange={e => setFilters(prev => ({ ...prev, maxPrice: parseInt(e.target.value) }))}
              style={{ '--value': `${(filters.maxPrice / 150000) * 100}%` }}
              className="w-full"
            />
            <div className="flex gap-2 mt-3">
              <input
                type="number"
                placeholder="Min"
                value={filters.minPrice || ''}
                onChange={e => setFilters(prev => ({ ...prev, minPrice: parseInt(e.target.value) || 0 }))}
                className="w-1/2 border border-gray-200 px-2 py-1.5 text-xs font-body outline-none focus:border-gold-400"
              />
              <input
                type="number"
                placeholder="Max"
                value={filters.maxPrice || ''}
                onChange={e => setFilters(prev => ({ ...prev, maxPrice: parseInt(e.target.value) || 150000 }))}
                className="w-1/2 border border-gray-200 px-2 py-1.5 text-xs font-body outline-none focus:border-gold-400"
              />
            </div>
          </div>
        )}
      </div>

      {/* Metal Type */}
      <div className="mb-5 border-b border-gray-100 pb-5">
        <button onClick={() => toggle('metal')} className="flex items-center justify-between w-full mb-3">
          <span className="font-body text-xs tracking-widest uppercase font-medium text-gray-800">Metal Type</span>
          {openSections.metal ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
        </button>
        {openSections.metal && (
          <div className="space-y-2">
            {metals.map(metal => (
              <label key={metal} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.metals.includes(metal)}
                  onChange={() => toggleMetal(metal)}
                  className="accent-yellow-600 w-3 h-3"
                />
                <span className="font-body text-sm text-gray-600 group-hover:text-gold-600 transition-colors">{metal}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Rating */}
      <div className="mb-5 border-b border-gray-100 pb-5">
        <button onClick={() => toggle('rating')} className="flex items-center justify-between w-full mb-3">
          <span className="font-body text-xs tracking-widest uppercase font-medium text-gray-800">Min Rating</span>
          {openSections.rating ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
        </button>
        {openSections.rating && (
          <div className="space-y-2">
            {[4.5, 4, 3.5, 3].map(r => (
              <label key={r} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="radio"
                  name="rating"
                  checked={filters.rating === r}
                  onChange={() => setFilters(prev => ({ ...prev, rating: prev.rating === r ? 0 : r }))}
                  className="accent-yellow-600 w-3 h-3"
                />
                <span className="font-body text-sm text-gray-600 group-hover:text-gold-600 transition-colors">{r}+ Stars</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Occasion */}
      <div className="mb-5">
        <button onClick={() => toggle('occasion')} className="flex items-center justify-between w-full mb-3">
          <span className="font-body text-xs tracking-widest uppercase font-medium text-gray-800">Occasion</span>
          {openSections.occasion ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
        </button>
        {openSections.occasion && (
          <div className="space-y-2">
            {occasions.map(occ => (
              <label key={occ} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.occasions.includes(occ)}
                  onChange={() => toggleOccasion(occ)}
                  className="accent-yellow-600 w-3 h-3"
                />
                <span className="font-body text-sm text-gray-600 group-hover:text-gold-600 transition-colors">{occ}</span>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
