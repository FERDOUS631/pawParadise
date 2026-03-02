import React, { useState } from 'react';
import { Search, ShoppingCart, Mic, Menu, X, PawPrint } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

export default function Header({ cartCount }: { cartCount: number }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full glass shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-orange-soft p-2 rounded-lg group-hover:bg-white transition-colors duration-300">
              <PawPrint className="w-6 h-6 text-black" />
            </div>
            <span className="text-2xl font-serif font-bold text-white tracking-tight">Mariya.PawParadise</span>
          </Link>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search for treats, toys, or friends..."
                className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-orange-soft transition-all text-white"
              />
              <Search className="absolute left-3 top-2.5 w-5 h-5 text-white/30" />
              <Mic className="absolute right-3 top-2.5 w-5 h-5 text-white/30 cursor-pointer hover:text-orange-soft" />
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/shop" className="text-sm font-medium text-white/70 hover:text-orange-soft transition-colors">Shop</Link>
            <Link to="/adopt" className="text-sm font-medium text-white/70 hover:text-orange-soft transition-colors">Adopt</Link>
            <Link to="/community" className="text-sm font-medium text-white/70 hover:text-orange-soft transition-colors">Community</Link>
            
            <Link to="/cart" className="relative p-2 hover:bg-white/5 rounded-full transition-colors">
              <ShoppingCart className="w-6 h-6 text-white" />
              {cartCount > 0 && (
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="paw-badge"
                >
                  {cartCount}
                </motion.div>
              )}
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-4">
            <Link to="/cart" className="relative p-2">
              <ShoppingCart className="w-6 h-6 text-white" />
              {cartCount > 0 && <div className="paw-badge">{cartCount}</div>}
            </Link>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0A0A0A] border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 focus:outline-none text-white"
                />
                <Search className="absolute left-3 top-2.5 w-5 h-5 text-white/30" />
              </div>
              <Link to="/shop" className="block text-lg font-medium text-white/80" onClick={() => setIsMenuOpen(false)}>Shop</Link>
              <Link to="/adopt" className="block text-lg font-medium text-white/80" onClick={() => setIsMenuOpen(false)}>Adopt</Link>
              <Link to="/community" className="block text-lg font-medium text-white/80" onClick={() => setIsMenuOpen(false)}>Community</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
