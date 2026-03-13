import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X, Search, Sparkles } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export default function Navbar({ onCartOpen }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/catalog', label: 'Catalog' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-100 transition-all duration-500 ${
        scrolled
          ? 'bg-dark-900/90 backdrop-blur-2xl shadow-2xl shadow-dark-900/80 border-b border-white/5'
          : 'bg-dark-900/40 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between h-20">

          {/* Left: Logo */}
          <Link to="/" className="flex items-center gap-3.5 group shrink-0 relative z-10">
            <div className="relative">
              <Sparkles className="w-8 h-8 text-accent-400 group-hover:text-accent-300 transition-all duration-500" />
              <div className="absolute inset-0 blur-2xl bg-accent-500/40 group-hover:bg-accent-400/60 transition-all duration-500" />
            </div>
            <span
              className="text-2xl font-bold tracking-tight gradient-text"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              LUXE
            </span>
          </Link>

          {/* Center: Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-12">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-[15px] font-semibold tracking-wider transition-all duration-500 relative py-2 group ${
                  location.pathname === link.to
                    ? 'text-white'
                    : 'text-dark-300 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-[2.5px] rounded-full bg-gradient-to-r from-accent-500 to-accent-300 transition-all duration-500 ease-out shadow-[0_0_10px_rgba(168,85,247,0.4)] ${
                    location.pathname === link.to ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            ))}
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-3 relative z-10">
            <Link
              to="/catalog"
              className="p-3.5 rounded-2xl text-dark-300 hover:text-white hover:bg-white/10 transition-all duration-500 group"
              aria-label="Search products"
            >
              <Search className="w-[22px] h-[22px] group-hover:scale-110 transition-transform duration-300" />
            </Link>

            {/* Separator */}
            <div className="hidden sm:block w-px h-7 bg-white/10 mx-1.5" />

            {/* Cart Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
              onClick={onCartOpen}
              className="relative p-3.5 rounded-2xl text-dark-300 hover:text-white hover:bg-white/10 transition-all duration-500 group"
              aria-label="Open cart"
            >
              <ShoppingBag className="w-[22px] h-[22px] group-hover:scale-110 transition-transform duration-300" />
              <AnimatePresence>
                {totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute top-1.5 right-1.5 min-w-[22px] h-[22px] px-1 bg-accent-500 text-white text-[11px] font-black rounded-full flex items-center justify-center shadow-lg shadow-accent-500/50 border border-dark-900/20"
                  >
                    {totalItems > 99 ? '99+' : totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-3.5 rounded-2xl text-dark-300 hover:text-white hover:bg-white/10 transition-all duration-500 ml-1.5"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 animate-in fade-in zoom-in duration-300" />
              ) : (
                <Menu className="w-6 h-6 animate-in fade-in zoom-in duration-300" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-dark-800/95 backdrop-blur-2xl border-t border-dark-600/30"
          >
            <div className="px-6 py-6 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`block px-5 py-4 rounded-2xl text-[15px] font-medium transition-all duration-300 ${
                    location.pathname === link.to
                      ? 'bg-accent-500/15 text-accent-400 border border-accent-500/20'
                      : 'text-dark-200 hover:bg-white/5 hover:text-dark-100'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
