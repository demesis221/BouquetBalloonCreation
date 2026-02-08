import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Flower2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const leftLinks = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' }
  ];

  const rightLinks = [
    { to: '/customize', label: 'Customize' },
    { to: '/about', label: 'About' }
  ];

  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'translate-y-0 bg-white/80 backdrop-blur-md shadow-sm' : '-translate-y-full'}`}>
      <nav className="max-w-7xl mx-auto px-6 py-3">
        <div className="flex justify-between items-center">
          {/* Left Navigation */}
          <div className="hidden md:flex items-center gap-12">
            {leftLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm uppercase tracking-widest font-light transition-colors ${
                  isActive(link.to) ? 'text-gray-900 font-normal' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Center Logo */}
          <Link to="/" className="flex flex-col items-center group">
            <Flower2 className="w-8 h-8 text-gray-900 mb-1 transition-transform group-hover:rotate-12" strokeWidth={1.5} />
            <span className="text-xs uppercase tracking-[0.2em] font-light text-gray-900">
              Petal & Stem
            </span>
          </Link>

          {/* Right Navigation */}
          <div className="hidden md:flex items-center gap-12">
            {rightLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm uppercase tracking-widest font-light transition-colors ${
                  isActive(link.to) ? 'text-gray-900 font-normal' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-900"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white border-t border-gray-100"
          >
            <div className="max-w-7xl mx-auto px-6 py-6 space-y-2">
              {[...leftLinks, ...rightLinks].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 text-sm uppercase tracking-widest transition-colors ${
                    isActive(link.to)
                      ? 'text-gray-900 font-normal'
                      : 'text-gray-600 font-light'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
