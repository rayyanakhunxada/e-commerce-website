import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, X, ChevronDown, Star, AlertCircle, RefreshCw } from 'lucide-react';
import ProductCard from '../components/ui/ProductCard';
import { ProductCardSkeleton } from '../components/ui/Skeleton';

const PRICE_RANGES = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under $25', min: 0, max: 25 },
  { label: '$25 - $50', min: 25, max: 50 },
  { label: '$50 - $100', min: 50, max: 100 },
  { label: 'Over $100', min: 100, max: Infinity },
];

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'name', label: 'Name: A-Z' },
];

export default function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [selectedPriceRange, setSelectedPriceRange] = useState(0);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('featured');
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setSelectedCategory(cat);
  }, [searchParams]);

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      setError(null);
      try {
        const [menRes, womenRes] = await Promise.all([
          fetch("https://fakestoreapi.com/products/category/men's clothing"),
          fetch("https://fakestoreapi.com/products/category/women's clothing"),
        ]);
        if (!menRes.ok || !womenRes.ok) throw new Error('Failed to fetch products');
        const men = await menRes.json();
        const women = await womenRes.json();
        setProducts([...men, ...women]);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    // Price range filter
    const priceRange = PRICE_RANGES[selectedPriceRange];
    result = result.filter(p => p.price >= priceRange.min && p.price < priceRange.max);

    // Rating filter
    if (minRating > 0) {
      result = result.filter(p => (p.rating?.rate || 0) >= minRating);
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
        break;
      case 'name':
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        break;
    }

    return result;
  }, [products, selectedCategory, searchQuery, selectedPriceRange, minRating, sortBy]);

  const activeFilterCount = [
    selectedCategory !== 'all',
    selectedPriceRange !== 0,
    minRating > 0,
  ].filter(Boolean).length;

  const clearFilters = () => {
    setSelectedCategory('all');
    setSelectedPriceRange(0);
    setMinRating(0);
    setSearchQuery('');
    setSortBy('featured');
    setSearchParams({});
  };

  return (
    <div className="min-h-screen pt-48 pb-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-14"
        >
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            .
          </h1>
          <p className="text-dark-300 text-lg">
            {loading ? 'Curating the finest pieces...' : `${filteredProducts.length} premium products discovered`}
          </p>
        </motion.div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col lg:flex-row gap-5 mb-12">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="What are you looking for?"
              className="w-full pl-14 pr-6 p-7 rounded-xl bg-dark-800/50 border border-dark-500/30 text-white placeholder:text-dark-400 focus:outline-none focus:border-accent-500/50 focus:ring-4 focus:ring-accent-500/10 transition-all text-base"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-xl text-dark-400 hover:text-white hover:bg-white/5 transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            {/* Sort */}
            <div className="relative min-w-[220px]">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full appearance-none px-6 py-4.5 pr-12 rounded-2xl bg-dark-800/50 border border-dark-500/30 text-white focus:outline-none focus:border-accent-500/50 focus:ring-4 focus:ring-accent-500/10 transition-all cursor-pointer font-medium"
              >
                {SORT_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400 pointer-events-none" />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className={`flex items-center justify-center gap-3 px-8 py-4.5 rounded-2xl border transition-all duration-300 font-bold ${
                filtersOpen || activeFilterCount > 0
                  ? 'bg-accent-500/20 border-accent-500/40 text-accent-400 shadow-[0_0_20px_rgba(168,85,247,0.15)]'
                  : 'bg-dark-800/50 border-dark-500/30 text-dark-200 hover:border-dark-400/50 hover:text-white'
              }`}
            >
              <SlidersHorizontal className="w-5 h-5" />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className="w-6 h-6 flex items-center justify-center bg-accent-500 text-white text-[10px] font-black rounded-full shadow-lg shadow-accent-500/40">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Filters Panel */}
        <AnimatePresence>
          {filtersOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-8"
            >
              <div className="glass rounded-2xl p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Category */}
                  <div>
                    <h4 className="text-sm font-semibold text-dark-100 uppercase tracking-wider mb-3">Category</h4>
                    <div className="space-y-2">
                      {['all', "men's clothing", "women's clothing"].map(cat => (
                        <button
                          key={cat}
                          onClick={() => {
                            setSelectedCategory(cat);
                            if (cat === 'all') {
                              setSearchParams({});
                            } else {
                              setSearchParams({ category: cat });
                            }
                          }}
                          className={`block w-full text-left px-4 py-2.5 rounded-lg text-sm transition-all ${
                            selectedCategory === cat
                              ? 'bg-accent-500/20 text-accent-400 font-medium'
                              : 'text-dark-300 hover:bg-dark-600/50 hover:text-dark-100'
                          }`}
                        >
                          {cat === 'all' ? 'All Categories' : cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div>
                    <h4 className="text-sm font-semibold text-dark-100 uppercase tracking-wider mb-3">Price Range</h4>
                    <div className="space-y-2">
                      {PRICE_RANGES.map((range, i) => (
                        <button
                          key={i}
                          onClick={() => setSelectedPriceRange(i)}
                          className={`block w-full text-left px-4 py-2.5 rounded-lg text-sm transition-all ${
                            selectedPriceRange === i
                              ? 'bg-accent-500/20 text-accent-400 font-medium'
                              : 'text-dark-300 hover:bg-dark-600/50 hover:text-dark-100'
                          }`}
                        >
                          {range.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Min Rating */}
                  <div>
                    <h4 className="text-sm font-semibold text-dark-100 uppercase tracking-wider mb-3">Minimum Rating</h4>
                    <div className="space-y-2">
                      {[0, 3, 3.5, 4, 4.5].map(rating => (
                        <button
                          key={rating}
                          onClick={() => setMinRating(rating)}
                          className={`flex items-center gap-2 w-full text-left px-4 py-2.5 rounded-lg text-sm transition-all ${
                            minRating === rating
                              ? 'bg-accent-500/20 text-accent-400 font-medium'
                              : 'text-dark-300 hover:bg-dark-600/50 hover:text-dark-100'
                          }`}
                        >
                          {rating === 0 ? (
                            'All Ratings'
                          ) : (
                            <>
                              <div className="flex items-center gap-0.5">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-3.5 h-3.5 ${
                                      i < Math.floor(rating) ? 'text-gold-400 fill-gold-400' : 'text-dark-500'
                                    }`}
                                  />
                                ))}
                              </div>
                              <span>{rating}+ stars</span>
                            </>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {activeFilterCount > 0 && (
                  <div className="mt-6 pt-4 border-t border-dark-600/30">
                    <button
                      onClick={clearFilters}
                      className="text-sm text-dark-300 hover:text-accent-400 transition-colors flex items-center gap-2"
                    >
                      <X className="w-4 h-4" />
                      Clear all filters
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error State */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-2xl p-8 text-center mb-8"
          >
            <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-dark-100 mb-2">Oops! Something went wrong</h3>
            <p className="text-dark-300 mb-6">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent-500 text-white font-medium hover:bg-accent-600 transition-all"
            >
              <RefreshCw className="w-4 h-4" />
              Try Again
            </button>
          </motion.div>
        )}

        {/* Products Grid */}
        {!error && (
          <>
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {Array.from({ length: 8 }).map((_, i) => (
                  <ProductCardSkeleton key={i} />
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <Search className="w-16 h-16 text-dark-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-dark-200 mb-2">No products found</h3>
                <p className="text-dark-400 mb-6">Try adjusting your search or filters.</p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-3 rounded-xl glass text-dark-100 font-medium hover:border-accent-500/30 transition-all"
                >
                  Clear Filters
                </button>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
