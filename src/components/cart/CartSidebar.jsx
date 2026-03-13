import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { Link } from 'react-router-dom';

export default function CartSidebar({ isOpen, onClose }) {
  const { cart, removeItem, updateQuantity, totalPrice, totalItems, clearCart } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-dark-900/70 backdrop-blur-sm z-[60]"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-dark-800 border-l border-dark-600/50 z-[70] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-dark-600/50">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-accent-400" />
                <h2 className="text-lg font-bold text-dark-100">
                  Your Cart
                  {totalItems > 0 && (
                    <span className="ml-2 text-sm font-normal text-dark-300">
                      ({totalItems} {totalItems === 1 ? 'item' : 'items'})
                    </span>
                  )}
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl text-dark-300 hover:text-dark-100 hover:bg-dark-700/50 transition-all"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag className="w-16 h-16 text-dark-400 mb-4" />
                  <h3 className="text-lg font-semibold text-dark-200 mb-2">Your cart is empty</h3>
                  <p className="text-dark-300 text-sm mb-6">Looks like you haven't added anything yet.</p>
                  <Link
                    to="/catalog"
                    onClick={onClose}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl bg-accent-500 text-white font-medium hover:bg-accent-600 transition-all"
                  >
                    Start Shopping
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ) : (
                <AnimatePresence>
                  {cart.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20, height: 0 }}
                      className="glass rounded-xl p-4 flex gap-4"
                    >
                      {/* Item Image */}
                      <div className="w-20 h-20 rounded-lg bg-dark-700/50 shrink-0 overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-contain p-2"
                        />
                      </div>

                      {/* Item Details */}
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-dark-100 line-clamp-2 mb-1">
                          {item.title}
                        </h4>
                        <p className="text-accent-400 font-semibold">
                          ${item.price.toFixed(2)}
                        </p>

                        {/* Quantity Controls */}
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-1 rounded-lg bg-dark-600/50 text-dark-200 hover:bg-dark-500/50 hover:text-dark-100 transition-all"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-sm font-medium text-dark-100 w-6 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-1 rounded-lg bg-dark-600/50 text-dark-200 hover:bg-dark-500/50 hover:text-dark-100 transition-all"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-1.5 rounded-lg text-dark-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-dark-600/50 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-dark-200 font-medium">Subtotal</span>
                  <span className="text-xl font-bold gradient-text">${totalPrice.toFixed(2)}</span>
                </div>
                <p className="text-xs text-dark-300">Shipping and taxes calculated at checkout.</p>
                <button className="w-full py-3.5 rounded-xl bg-accent-500 text-white font-semibold hover:bg-accent-600 transition-all duration-300 shadow-lg shadow-accent-500/25">
                  Checkout
                </button>
                <button
                  onClick={clearCart}
                  className="w-full py-2.5 rounded-xl text-dark-300 text-sm hover:text-red-400 hover:bg-red-500/10 transition-all"
                >
                  Clear Cart
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
