import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, Star, ArrowLeft, Truck, Shield, RotateCcw, ChevronRight, Heart, Package, Minus, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import Skeleton from '../components/ui/Skeleton';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const { addItem, cart } = useCart();
  const { addToast } = useToast();

  const cartItem = cart.find(item => item.id === Number(id));
  const isInCart = !!cartItem;

  useEffect(() => {
    async function fetchProduct() {
      setLoading(true);
      setError(null);
      setImageLoaded(false);
      setQuantity(1);
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!res.ok) throw new Error('Product not found');
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      for (let i = 0; i < quantity; i++) {
        addItem(product);
      }
      addToast(`${product.title.substring(0, 35)}... added to cart!`);
    }
  };

  if (error) {
    return (
      <div className="min-h-screen pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="glass rounded-3xl p-16 text-center max-w-xl mx-auto">
            <Package className="w-16 h-16 text-dark-400 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-dark-100 mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              Product Not Found
            </h2>
            <p className="text-dark-300 mb-8 text-lg">{error}</p>
            <Link
              to="/catalog"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-accent-500 text-white font-semibold hover:bg-accent-600 transition-all duration-300 shadow-lg shadow-accent-500/25"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Catalog
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-48 pb-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">

        {/* Breadcrumb */}
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-2 text-sm text-dark-400 mb-12"
        >
          <Link to="/" className="hover:text-accent-400 transition-colors duration-200">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/catalog" className="hover:text-accent-400 transition-colors duration-200">Catalog</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-dark-200 line-clamp-1 max-w-[250px]">
            {loading ? 'Loading...' : product?.title}
          </span>
        </motion.nav>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

          {/* ─── Product Image ─── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <div className="glass rounded-3xl overflow-hidden relative group sticky top-32">
              {loading ? (
                <div className="skeleton-shimmer aspect-square w-full" />
              ) : (
                <>
                  {!imageLoaded && (
                    <div className="absolute inset-0 skeleton-shimmer" />
                  )}
                  <div className="aspect-square flex items-center justify-center p-16 bg-dark-700/20">
                    <img
                      src={product?.image}
                      alt={product?.title}
                      loading="lazy"
                      onLoad={() => setImageLoaded(true)}
                      className={`max-w-full max-h-full object-contain transition-all duration-700 group-hover:scale-110 ${
                        imageLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </div>

                  {/* Wishlist Button */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setWishlisted(!wishlisted)}
                    className="absolute top-5 right-5 p-3.5 rounded-2xl glass text-dark-200 hover:text-red-400 transition-all duration-300"
                    aria-label="Toggle wishlist"
                  >
                    <Heart
                      className={`w-6 h-6 transition-all duration-300 ${wishlisted ? 'text-red-400 fill-red-400' : ''}`}
                    />
                  </motion.button>

                  {/* Category Float Tag */}
                  <div className="absolute bottom-5 left-5">
                    <span className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider bg-accent-500/20 text-accent-300 border border-accent-500/20 backdrop-blur-md">
                      {product?.category}
                    </span>
                  </div>
                </>
              )}
            </div>
          </motion.div>

          {/* ─── Product Details ─── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            className="flex flex-col py-2"
          >
            {loading ? (
              <div className="space-y-6">
                <Skeleton className="h-6 w-36" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-3/4" />
                <Skeleton className="h-10 w-28" />
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-40 w-full" />
                <Skeleton className="h-16 w-full" />
              </div>
            ) : product && (
              <>
                {/* Title */}
                <h1
                  className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-dark-100 leading-tight tracking-tight"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {product.title}
                </h1>

                {/* Rating */}
                <div className="flex items-center gap-4 mt-5 mb-8">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.round(product.rating?.rate || 0)
                            ? 'text-gold-400 fill-gold-400'
                            : 'text-dark-500'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-dark-100 font-semibold">{product.rating?.rate}</span>
                  <span className="text-dark-400 text-sm">({product.rating?.count} reviews)</span>
                </div>

                {/* Divider */}
                <div className="h-px bg-dark-600/40 mb-8" />

                {/* Price */}
                <div className="mb-8">
                  <span className="text-5xl font-extrabold gradient-text tracking-tight">
                    ${product.price.toFixed(2)}
                  </span>
                  <p className="text-dark-400 text-sm mt-2">Tax included. Shipping calculated at checkout.</p>
                </div>

                {/* Description */}
                <div className="mb-10">
                  <h3 className="text-xs font-bold text-dark-200 uppercase tracking-[0.15em] mb-4">
                    About this product
                  </h3>
                  <p className="text-dark-300 leading-[1.8] text-[15px]">
                    {product.description}
                  </p>
                </div>

                {/* Divider */}
                <div className="h-px bg-dark-600/40 mb-8" />

                {/* Quantity Selector */}
                <div className="mb-10">
                  <h3 className="text-xs font-bold text-dark-200 uppercase tracking-[0.2em] mb-5">
                    Select Quantity
                  </h3>
                  <div className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-dark-800/60 border border-dark-500/30 shadow-inner">
                    <motion.button
                      whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.05)' }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3.5 rounded-xl text-dark-300 hover:text-white transition-all duration-200"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-4 h-4" />
                    </motion.button>
                    <span className="w-14 text-center text-white font-bold text-xl tabular-nums">
                      {quantity}
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.05)' }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-3.5 rounded-xl text-dark-300 hover:text-white transition-all duration-200"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-5 mb-12">
                  <motion.button
                    whileHover={{ scale: 1.02, boxShadow: '0 20px 40px rgba(168, 85, 247, 0.4)' }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleAddToCart}
                    className="flex-2 py-5 px-10 rounded-2xl bg-accent-500 text-white font-bold text-lg hover:bg-accent-600 transition-all duration-300 shadow-2xl shadow-accent-500/30 flex items-center justify-center gap-4 group"
                  >
                    <ShoppingBag className="w-6 h-6 group-hover:scale-110 transition-transform" />
                    <span>{isInCart ? 'Add More to Cart' : 'Add to Cart'}</span>
                    <div className="w-px h-6 bg-white/20 mx-1" />
                    <span className="text-white/90">
                      ${(product.price * quantity).toFixed(2)}
                    </span>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setWishlisted(!wishlisted)}
                    className={`p-5 rounded-2xl border-2 transition-all duration-300 flex items-center justify-center min-w-[76px] ${
                      wishlisted
                        ? 'border-red-500/50 bg-red-500/10 text-red-400 shadow-[0_0_20px_rgba(239,68,68,0.15)]'
                        : 'border-dark-500/30 text-dark-300 hover:border-dark-400/50 hover:text-white hover:bg-white/5'
                    }`}
                    aria-label="Wishlist"
                  >
                    <Heart className={`w-6 h-6 transition-all duration-300 ${wishlisted ? 'fill-red-400 scale-110' : ''}`} />
                  </motion.button>
                </div>

                {/* Cart Status */}
                {isInCart && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 text-sm text-accent-400 mb-8 px-4 py-3 rounded-xl bg-accent-500/10 border border-accent-500/15"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Already in your cart ({cartItem.quantity} {cartItem.quantity === 1 ? 'item' : 'items'})</span>
                  </motion.div>
                )}

                {/* Features Card */}
                <div className="glass rounded-2xl p-7 space-y-5">
                  {[
                    { icon: Truck, title: 'Free Shipping', text: 'On all orders over $50' },
                    { icon: Shield, title: 'Secure Payment', text: 'Encrypted & protected checkout' },
                    { icon: RotateCcw, title: 'Easy Returns', text: '30-day hassle-free return policy' },
                  ].map((feature, i) => (
                    <div key={i} className={`flex items-start gap-4 ${i < 2 ? 'pb-5 border-b border-dark-600/30' : ''}`}>
                      <div className="p-2.5 rounded-xl bg-accent-500/10 shrink-0">
                        <feature.icon className="w-5 h-5 text-accent-400" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-dark-100 mb-0.5">{feature.title}</h4>
                        <p className="text-xs text-dark-400">{feature.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
