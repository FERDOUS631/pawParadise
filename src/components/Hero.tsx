import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative h-[85vh] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&q=80&w=2000"
          alt="Happy pets"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 bg-orange-soft/20 text-orange-soft rounded-full text-sm font-semibold mb-6 backdrop-blur-sm border border-orange-soft/30">
              Welcome to PawParadise
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
              Your Pet’s <span className="text-orange-soft italic">Paradise</span> Awaits
            </h1>
            <p className="text-xl text-white/90 mb-10 leading-relaxed max-w-lg">
              Discover premium supplies, join a loving community, and find your next best friend all in one place.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/shop"
                className="group flex items-center justify-center gap-2 bg-orange-soft hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg shadow-orange-soft/30"
              >
                Shop Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/adopt"
                className="group flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-md px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105"
              >
                Adopt a Friend
                <Heart className="w-5 h-5 group-hover:scale-110 transition-transform text-orange-soft" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats/Features Floating */}
      <div className="absolute bottom-10 right-10 hidden lg:flex gap-6">
        {[
          { label: 'Happy Pets', value: '10k+' },
          { label: 'Adoptions', value: '2.5k+' },
          { label: 'Vet Experts', value: '50+' }
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + i * 0.1 }}
            className="glass p-4 rounded-2xl min-w-[120px] text-center"
          >
            <div className="text-2xl font-bold text-sage-dark">{stat.value}</div>
            <div className="text-xs text-slate-500 uppercase tracking-wider">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
