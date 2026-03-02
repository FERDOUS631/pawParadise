import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Eye, Filter } from 'lucide-react';
import { PRODUCTS, Product } from '@/src/constants';
import { cn } from '@/src/lib/utils';

export default function ProductGrid({ onAddToCart }: { onAddToCart: (p: Product) => void }) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const categories = ['All', 'Dog', 'Cat', 'Bird', 'Small Pets'];

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h2 className="text-4xl font-bold text-white mb-4">Curated for Your Best Friends</h2>
          <p className="text-white/50 max-w-xl">Only the highest quality products, tested and approved by our community of pet lovers.</p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-medium transition-all duration-300",
                activeCategory === cat 
                  ? "bg-orange-soft text-black shadow-md" 
                  : "bg-white/5 text-white/70 hover:bg-white/10 border border-white/10"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode='popLayout'>
          {filteredProducts.map((product) => (
            <motion.div
              layout
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="group bg-[#121212] rounded-3xl overflow-hidden border border-white/5 hover:shadow-2xl hover:shadow-orange-soft/10 transition-all duration-500"
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <button 
                    onClick={() => onAddToCart(product)}
                    className="p-3 bg-white rounded-full text-black hover:bg-orange-soft hover:text-white transition-colors shadow-lg"
                  >
                    <ShoppingCart className="w-6 h-6" />
                  </button>
                  <button className="p-3 bg-white rounded-full text-black hover:bg-orange-soft hover:text-white transition-colors shadow-lg">
                    <Eye className="w-6 h-6" />
                  </button>
                </div>

                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-black/60 backdrop-blur-sm rounded-full text-[10px] font-bold uppercase tracking-widest text-white shadow-sm">
                    {product.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-orange-soft transition-colors">{product.name}</h3>
                <p className="text-white/40 text-sm mb-4 line-clamp-2">{product.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-orange-soft">${product.price.toFixed(2)}</span>
                  <button 
                    onClick={() => onAddToCart(product)}
                    className="text-sm font-bold text-white/70 hover:text-orange-soft transition-colors flex items-center gap-1"
                  >
                    Add to Cart +
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
