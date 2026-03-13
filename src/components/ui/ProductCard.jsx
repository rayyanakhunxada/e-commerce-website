import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Star, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

export default function ProductCard({ product, index = 0 }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const { addItem } = useCart();
  const { addToast } = useToast();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    addToast(`${product.title.substring(0, 30)}... added to cart!`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link to={`/product/${product.id}`} className="block group">
        <div className="glass rounded-2xl overflow-hidden transition-all duration-500 hover:border-accent-500/30 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]">
          {/* Product Image */}
          <div className="relative h-72 overflow-hidden bg-dark-700/50">
            {!imageLoaded && (
              <div className="absolute inset-0 skeleton-shimmer" />
            )}
            <img
              src={product.image}
              alt={product.title}
              loading="lazy"
              onLoad={() => setImageLoaded(true)}
              className={`w-full h-full object-contain p-6 transition-all duration-700 group-hover:scale-110 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />

            {/* Overlay on Hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Quick View Button */}
            <motion.div
              className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
            >
              <span className="glass flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-dark-100">
                <Eye className="w-4 h-4" />
                Quick View
              </span>
            </motion.div>

            {/* Category Tag */}
            <span className="absolute top-3 left-3 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-accent-500/20 text-accent-300 border border-accent-500/20">
              {product.category}
            </span>
          </div>

          {/* Product Info */}
          <div className="p-5">
            <h3 className="text-dark-100 font-semibold text-sm leading-snug line-clamp-2 mb-2 group-hover:text-accent-300 transition-colors duration-300">
              {product.title}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-1.5 mb-3">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < Math.round(product.rating?.rate || 0)
                        ? 'text-gold-400 fill-gold-400'
                        : 'text-dark-400'
                    }`}
                  />
                ))}
              </div>
              <span className="text-dark-300 text-xs">
                ({product.rating?.count || 0})
              </span>
            </div>

            {/* Price & Add to Cart */}
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold gradient-text">
                ${product.price?.toFixed(2)}
              </span>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleAddToCart}
                className="p-2.5 rounded-xl bg-accent-500/20 text-accent-400 hover:bg-accent-500 hover:text-white transition-all duration-300"
                aria-label="Add to cart"
              >
                <ShoppingBag className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
