import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Truck, Shield, RotateCcw, Sparkles } from 'lucide-react';
import ProductCard from '../components/ui/ProductCard';
import { ProductCardSkeleton } from '../components/ui/Skeleton';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFeatured() {
      try {
        const [menRes, womenRes] = await Promise.all([
          fetch('https://fakestoreapi.com/products/category/men\'s clothing'),
          fetch('https://fakestoreapi.com/products/category/women\'s clothing'),
        ]);
        const men = await menRes.json();
        const women = await womenRes.json();
        // Pick top 4 by rating
        const all = [...men, ...women]
          .sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
          .slice(0, 8);
        setFeaturedProducts(all);
      } catch (err) {
        console.error('Failed to fetch featured products:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchFeatured();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-600/10 rounded-full blur-3xl" style={{ animationDelay: '1.5s', animation: 'float 4s ease-in-out infinite' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-500/5 rounded-full blur-3xl" />
        </div>

        {/* Grid Pattern Overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(rgba(168,85,247,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.3) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
              <Sparkles className="w-4 h-4 text-accent-400" />
              <span className="text-sm font-medium text-dark-200">New Collection 2026</span>
            </div>

            <h1
              className="text-5xl sm:text-6xl lg:text-8xl font-bold mb-6 leading-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              <span className="text-dark-100">Discover</span>
              <br />
              <span className="gradient-text">Premium Fashion</span>
            </h1>

            <p className="text-lg sm:text-xl text-dark-300 max-w-2xl mx-auto mb-10 leading-relaxed">
              Curated collections of men's and women's clothing. Where elegance meets contemporary style.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/catalog">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-5 rounded-xl bg-accent-500 text-white font-semibold text-lg hover:bg-accent-600 transition-all duration-300 shadow-xl shadow-accent-500/30 flex items-center gap-2"
                >
                  Shop Now
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
              <Link to="/catalog">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-xl glass text-dark-100 font-semibold text-lg hover:border-accent-500/30 transition-all duration-300 flex items-center gap-2"
                >
                  Browse Collection
                </motion.button>
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-3 gap-8 max-w-lg mx-auto mt-20"
          >
            {[
              { value: '500+', label: 'Products' },
              { value: '10K+', label: 'Customers' },
              { value: '4.9', label: 'Rating' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold gradient-text">{stat.value}</div>
                <div className="text-dark-400 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-dark-400 flex items-start justify-center p-1">
            <motion.div
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-accent-400 rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Features Banner */}
      <section className="py-12 border-y border-dark-600/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Truck, title: 'Free Shipping', desc: 'On orders over $50' },
              { icon: Shield, title: 'Secure Payments', desc: '100% protected' },
              { icon: RotateCcw, title: 'Easy Returns', desc: '30-day return policy' },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex items-center gap-4 justify-center"
              >
                <div className="p-3 rounded-xl bg-accent-500/10">
                  <feature.icon className="w-5 h-5 text-accent-400" />
                </div>
                <div>
                  <h4 className="text-dark-100 font-semibold text-sm">{feature.title}</h4>
                  <p className="text-dark-400 text-xs">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-accent-500/10 text-accent-400 border border-accent-500/20 mb-4">
              Curated Selection
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold text-dark-100"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Featured Products
            </h2>
            <p className="text-dark-300 mt-3 max-w-md mx-auto">
              Handpicked items from our latest collection, rated highest by our community.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {loading
              ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
              : featuredProducts.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/catalog">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 rounded-xl glass text-dark-100 font-medium hover:border-accent-500/30 transition-all duration-300 inline-flex items-center gap-2"
              >
                View All Products
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* Category Showcase */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: "Men's Fashion", category: "men's clothing", desc: 'Sophisticated styles for the modern man' },
              { title: "Women's Fashion", category: "women's clothing", desc: 'Elegant designs for every occasion' },
            ].map((cat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
              >
                <Link to={`/catalog?category=${encodeURIComponent(cat.category)}`}>
                  <div className="glass rounded-2xl p-8 md:p-12 group cursor-pointer hover:border-accent-500/30 transition-all duration-500 relative overflow-hidden min-h-[250px] flex flex-col justify-end">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-accent-500/5 rounded-full blur-3xl group-hover:bg-accent-500/10 transition-all duration-500" />
                    <span className="inline-block text-xs font-semibold uppercase tracking-wider text-accent-400 mb-2">
                      Shop Collection
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold text-dark-100 mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                      {cat.title}
                    </h3>
                    <p className="text-dark-300 mb-4">{cat.desc}</p>
                    <div className="flex items-center gap-2 text-accent-400 font-medium group-hover:gap-3 transition-all duration-300">
                      <span>Explore</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
