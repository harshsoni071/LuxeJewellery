import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import { products } from '../data/products';

const sortOptions = [
  { value: 'popular', label: 'Popular' },
  { value: 'newest', label: 'New Arrivals' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
];

export default function ProductsPage() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    minPrice: 0,
    maxPrice: 150000,
    metals: [],
    rating: 0,
    occasions: searchParams.get('occasion') ? [searchParams.get('occasion')] : [],
  });
  const [sort, setSort] = useState('popular');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const searchQuery = searchParams.get('search') || '';

  useEffect(() => {
    const cat = searchParams.get('category');
    const occ = searchParams.get('occasion');
    const sort = searchParams.get('sort');
    if (cat) setFilters(f => ({ ...f, category: cat }));
    if (occ) setFilters(f => ({ ...f, occasions: [occ] }));
    if (sort) setSort(sort);
    
    setIsLoading(true);
    const t = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(t);
  }, [searchParams]);

  const filtered = useMemo(() => {
    let result = [...products];
    if (searchQuery) result = result.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase()));
    if (filters.category) result = result.filter(p => p.category === filters.category);
    if (filters.metals.length) result = result.filter(p => filters.metals.includes(p.metal));
    if (filters.occasions.length) result = result.filter(p => filters.occasions.includes(p.occasion));
    if (filters.rating) result = result.filter(p => p.rating >= filters.rating);
    result = result.filter(p => p.price >= filters.minPrice && p.price <= filters.maxPrice);

    switch (sort) {
      case 'price-asc': return result.sort((a, b) => a.price - b.price);
      case 'price-desc': return result.sort((a, b) => b.price - a.price);
      case 'newest': return result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      case 'rating': return result.sort((a, b) => b.rating - a.rating);
      default: return result.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
    }
  }, [filters, sort, searchQuery]);

  const activeFilterCount = [
    filters.category ? 1 : 0,
    filters.metals.length,
    filters.occasions.length,
    filters.rating ? 1 : 0,
    filters.maxPrice < 150000 ? 1 : 0,
  ].reduce((a, b) => a + b, 0);

  const categoryLabel = filters.category
    ? filters.category.charAt(0).toUpperCase() + filters.category.slice(1)
    : searchQuery
    ? `"${searchQuery}"`
    : 'All Jewellery';

  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Page header */}
      <div className="bg-cream-200 py-10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="font-accent text-xs tracking-[0.3em] uppercase text-gold-600 mb-2">Shop</p>
          <h1 className="font-display text-4xl md:text-5xl font-light text-gray-900">{categoryLabel}</h1>
          <p className="font-body text-sm text-gray-500 mt-2">{filtered.length} pieces curated for you</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-56 flex-shrink-0">
            <div className="sticky top-24">
              <FilterSidebar filters={filters} setFilters={setFilters} />
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
              <div className="flex items-center gap-3">
                {/* Mobile filter button */}
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden flex items-center gap-2 border border-gray-200 px-3 py-2 text-xs font-body tracking-widest uppercase hover:border-gold-400 transition-colors"
                >
                  <SlidersHorizontal size={12} />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="bg-gold-500 text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center">{activeFilterCount}</span>
                  )}
                </button>

                {/* Active filter chips */}
                <div className="hidden md:flex flex-wrap gap-2">
                  {filters.category && (
                    <span className="flex items-center gap-1 bg-gold-50 border border-gold-200 text-gold-700 text-[10px] font-body tracking-wide px-2 py-1 capitalize">
                      {filters.category}
                      <button onClick={() => setFilters(f => ({ ...f, category: '' }))}><X size={9} /></button>
                    </span>
                  )}
                  {filters.metals.map(m => (
                    <span key={m} className="flex items-center gap-1 bg-gold-50 border border-gold-200 text-gold-700 text-[10px] font-body px-2 py-1">
                      {m}<button onClick={() => setFilters(f => ({ ...f, metals: f.metals.filter(x => x !== m) }))}><X size={9} /></button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Sort */}
              <div className="relative">
                <button
                  onClick={() => setSortOpen(!sortOpen)}
                  className="flex items-center gap-2 border border-gray-200 px-4 py-2 text-xs font-body tracking-wide hover:border-gold-400 transition-colors"
                >
                  Sort: {sortOptions.find(s => s.value === sort)?.label}
                  <ChevronDown size={12} className={`transition-transform ${sortOpen ? 'rotate-180' : ''}`} />
                </button>
                {sortOpen && (
                  <div className="absolute right-0 top-full mt-1 bg-white border border-gray-100 shadow-xl z-20 w-48 animate-fade-in">
                    {sortOptions.map(opt => (
                      <button
                        key={opt.value}
                        onClick={() => { setSort(opt.value); setSortOpen(false); }}
                        className={`block w-full text-left px-4 py-2.5 text-xs font-body tracking-wide hover:bg-cream-100 transition-colors ${sort === opt.value ? 'text-gold-600 font-medium' : 'text-gray-700'}`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Products Grid */}
            {isLoading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                {[...Array(8)].map((_, i) => <ProductCard key={i} skeleton />)}
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="font-display text-3xl text-gray-300 mb-3">No pieces found</p>
                <p className="font-body text-sm text-gray-400">Try adjusting your filters</p>
                <button onClick={() => setFilters({ category: '', minPrice: 0, maxPrice: 150000, metals: [], rating: 0, occasions: [] })} className="btn-outline-gold mt-6 inline-block">
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                {filtered.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-72 bg-white p-6 overflow-y-auto animate-fade-in">
            <FilterSidebar filters={filters} setFilters={setFilters} onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
