import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Mail, ArrowRight, Instagram, Twitter, Github } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="relative mt-20">
      {/* Gradient Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-accent-500/30 to-transparent" />

      {/* Newsletter Section */}
      <div className="bg-dark-800/40 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent-500/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-gold-400/5 blur-[120px] rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="glass rounded-[2.5rem] p-10 md:p-16 lg:p-20 relative overflow-hidden group"
          >
            {/* Inner background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-accent-500/3 group-hover:bg-accent-500/5 transition-colors duration-700 pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
              {/* Left Side: Content */}
              <div className="flex-1 text-center lg:text-left">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent-500/10 border border-accent-500/20 mb-8 lg:mb-10 animate-float">
                  <Mail className="w-7 h-7 text-accent-400" />
                </div>

                <h3
                  className="text-4xl md:text-5xl font-bold text-white mb-6 leading-[1.1]"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Stay in the Loop
                </h3>

                <p className="text-dark-300 text-lg md:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Join our exclusive community for first access to new collections, seasonal events, and curated style inspiration.
                </p>
              </div>
              {/* Right Side: Form */}
              <div className="mt-8 space-y-4 w-full lg:max-w-md shrink-0">
                  <form 
                    onSubmit={handleSubscribe} 
                    className="flex flex-col gap-4 p-2 rounded-4xl bg-white/3 border border-white/5 backdrop-blur-sm sm:flex-row sm:bg-transparent sm:border-0 sm:p-0"
                  >
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email address"
                      className="flex-1 px-8 py-5 rounded-2xl bg-dark-700/60 border border-dark-500/30 text-white placeholder:text-dark-400 focus:outline-none focus:border-accent-500/50 focus:ring-4 focus:ring-accent-500/10 transition-all text-base font-medium shadow-inner"
                      required
                    />
                    <motion.button
                      whileHover={{ scale: 1.02, boxShadow: '0 20px 40px rgba(168, 85, 247, 0.4)' }}
                      whileTap={{ scale: 0.96 }}
                      type="submit"
                      className="px-10 py-5 rounded-2xl bg-accent-500 text-white font-bold hover:bg-accent-600 transition-all duration-300 flex items-center justify-center gap-3 shadow-2xl shadow-accent-500/30 shrink-0"
                    >
                      {subscribed ? (
                        <span className="flex items-center gap-2">Joined! ✨</span>
                      ) : (
                        <>
                          Join Now
                          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </motion.button>
                  </form>
                  <p className="text-dark-400 text-[11px] text-center lg:text-left opacity-50 tracking-wide uppercase font-semibold">
                    By joining, you agree to our <a href="#" className="text-white/60 hover:text-accent-300 transition-colors underline underline-offset-4">Privacy Policy</a>
                  </p>
                </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="bg-dark-800/60">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 lg:py-20">

          {/* Footer Links Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16">

            {/* Brand Column */}
            <div className="sm:col-span-2 lg:col-span-1">
              <Link to="/" className="flex items-center gap-3 mb-5 group">
                <div className="relative">
                  <Sparkles className="w-6 h-6 text-accent-400 group-hover:text-accent-300 transition-colors" />
                  <div className="absolute inset-0 blur-lg bg-accent-500/25" />
                </div>
                <span
                  className="text-xl font-bold gradient-text"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  LUXE
                </span>
              </Link>
              <p className="text-dark-300 text-sm leading-[1.8] max-w-[260px] mb-6">
                Premium fashion curated for the modern individual. Discover your unique style with us.
              </p>
              <div className="flex items-center gap-3">
                {[
                  { icon: Instagram, label: 'Instagram' },
                  { icon: Twitter, label: 'Twitter' },
                  { icon: Github, label: 'GitHub' },
                ].map(({ icon: Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    className="p-2.5 rounded-xl bg-dark-700/40 border border-dark-600/30 text-dark-400 hover:text-accent-400 hover:border-accent-500/30 hover:bg-accent-500/10 transition-all duration-300"
                    aria-label={label}
                  >
                    <Icon className="w-[18px] h-[18px]" />
                  </a>
                ))}
              </div>
            </div>

            {/* Shop */}
            <div>
              <h4 className="text-dark-100 font-semibold mb-5 text-xs uppercase tracking-[0.15em]">
                Shop
              </h4>
              <ul className="space-y-3.5">
                <li>
                  <Link to="/catalog" className="text-dark-300 text-sm hover:text-accent-400 transition-colors duration-200 inline-flex items-center gap-1 group">
                    <span className="group-hover:translate-x-0.5 transition-transform duration-200">All Products</span>
                  </Link>
                </li>
                <li>
                  <Link to="/catalog?category=men's clothing" className="text-dark-300 text-sm hover:text-accent-400 transition-colors duration-200 inline-flex items-center gap-1 group">
                    <span className="group-hover:translate-x-0.5 transition-transform duration-200">Men's Fashion</span>
                  </Link>
                </li>
                <li>
                  <Link to="/catalog?category=women's clothing" className="text-dark-300 text-sm hover:text-accent-400 transition-colors duration-200 inline-flex items-center gap-1 group">
                    <span className="group-hover:translate-x-0.5 transition-transform duration-200">Women's Fashion</span>
                  </Link>
                </li>
                <li>
                  <Link to="/catalog" className="text-dark-300 text-sm hover:text-accent-400 transition-colors duration-200 inline-flex items-center gap-1 group">
                    <span className="group-hover:translate-x-0.5 transition-transform duration-200">New Arrivals</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-dark-100 font-semibold mb-5 text-xs uppercase tracking-[0.15em]">
                Company
              </h4>
              <ul className="space-y-3.5">
                <li><a href="#" className="text-dark-300 text-sm hover:text-accent-400 transition-colors duration-200 inline-block hover:translate-x-0.5">About Us</a></li>
                <li><a href="#" className="text-dark-300 text-sm hover:text-accent-400 transition-colors duration-200 inline-block hover:translate-x-0.5">Careers</a></li>
                <li><a href="#" className="text-dark-300 text-sm hover:text-accent-400 transition-colors duration-200 inline-block hover:translate-x-0.5">Press</a></li>
                <li><a href="#" className="text-dark-300 text-sm hover:text-accent-400 transition-colors duration-200 inline-block hover:translate-x-0.5">Contact</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="text-dark-100 font-semibold mb-5 text-xs uppercase tracking-[0.15em]">
                Support
              </h4>
              <ul className="space-y-3.5">
                <li><a href="#" className="text-dark-300 text-sm hover:text-accent-400 transition-colors duration-200 inline-block hover:translate-x-0.5">Help Center</a></li>
                <li><a href="#" className="text-dark-300 text-sm hover:text-accent-400 transition-colors duration-200 inline-block hover:translate-x-0.5">Shipping Info</a></li>
                <li><a href="#" className="text-dark-300 text-sm hover:text-accent-400 transition-colors duration-200 inline-block hover:translate-x-0.5">Returns & Exchanges</a></li>
                <li><a href="#" className="text-dark-300 text-sm hover:text-accent-400 transition-colors duration-200 inline-block hover:translate-x-0.5">Size Guide</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="h-px bg-gradient-to-r from-transparent via-dark-600/50 to-transparent mb-8" />
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-dark-400 text-sm">
              © 2026 LUXE. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-dark-400 text-xs hover:text-dark-200 transition-colors">Privacy Policy</a>
              <a href="#" className="text-dark-400 text-xs hover:text-dark-200 transition-colors">Terms of Service</a>
              <a href="#" className="text-dark-400 text-xs hover:text-dark-200 transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
