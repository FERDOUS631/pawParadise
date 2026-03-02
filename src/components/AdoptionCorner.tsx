import React from 'react';
import { motion } from 'motion/react';
import { Heart, MapPin, Info } from 'lucide-react';
import { ADOPTABLE_PETS } from '@/src/constants';

export default function AdoptionCorner() {
  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Find Your New Best Friend</h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            Every pet deserves a loving home. Browse our current residents waiting to meet their forever families.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {ADOPTABLE_PETS.map((pet, i) => (
            <motion.div
              key={pet.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="group bg-[#121212] rounded-[40px] overflow-hidden shadow-2xl shadow-black hover:shadow-orange-soft/5 transition-all duration-500"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img 
                  src={pet.image} 
                  alt={pet.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <button className="absolute top-6 right-6 p-3 bg-black/60 backdrop-blur-sm rounded-full text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-lg">
                  <Heart className="w-6 h-6" />
                </button>

                <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="flex items-center gap-2 text-white/90 text-sm mb-2">
                    <MapPin className="w-4 h-4 text-orange-soft" />
                    {pet.location}
                  </div>
                </div>
              </div>

              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white">{pet.name}</h3>
                    <p className="text-orange-soft font-medium">{pet.breed}</p>
                  </div>
                  <span className="px-4 py-1.5 bg-white/5 text-white rounded-full text-xs font-bold">
                    {pet.age}
                  </span>
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 py-4 bg-orange-soft text-black rounded-2xl font-bold hover:bg-white transition-all shadow-lg shadow-orange-soft/20 flex items-center justify-center gap-2">
                    Meet Me
                    <Heart className="w-4 h-4" />
                  </button>
                  <button className="p-4 bg-white/5 text-white/30 rounded-2xl hover:bg-white/10 transition-all">
                    <Info className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="px-12 py-4 bg-white text-black rounded-full font-bold hover:bg-orange-soft transition-all shadow-xl shadow-white/10">
            View All Adoptable Pets
          </button>
        </div>
      </div>
    </section>
  );
}
