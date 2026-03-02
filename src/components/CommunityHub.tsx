import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Clock, AlertCircle, PlusCircle, Search } from 'lucide-react';
import { LOST_PETS } from '@/src/constants';
import { cn } from '@/src/lib/utils';

export default function CommunityHub() {
  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-4xl font-bold text-white mb-4">Lost & Found Community</h2>
            <p className="text-white/50 max-w-xl">A dedicated space to help reunite pets with their families. Every second counts.</p>
          </div>
          
          <div className="flex gap-4">
            <button className="flex items-center gap-2 px-6 py-3 bg-red-500 text-white rounded-full font-bold hover:bg-red-600 transition-colors shadow-lg shadow-red-500/20">
              <AlertCircle className="w-5 h-5" />
              Report Lost Pet
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-white/5 text-white border border-white/10 rounded-full font-bold hover:bg-white/10 transition-colors">
              <PlusCircle className="w-5 h-5" />
              I Found a Pet
            </button>
          </div>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
          {LOST_PETS.map((pet) => (
            <motion.div
              key={pet.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="break-inside-avoid bg-[#121212] rounded-3xl overflow-hidden border border-white/5 shadow-2xl shadow-black hover:shadow-orange-soft/10 transition-shadow duration-500"
            >
              <div className="relative">
                <img src={pet.image} alt={pet.name} className="w-full h-auto" />
                <div className={cn(
                  "absolute top-4 right-4 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-white shadow-lg",
                  pet.status === 'Lost' ? "bg-red-500" : "bg-emerald-500"
                )}>
                  {pet.status}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-4">{pet.name}</h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-white/50 text-sm">
                    <MapPin className="w-4 h-4 text-orange-soft" />
                    {pet.location}
                  </div>
                  <div className="flex items-center gap-3 text-white/50 text-sm">
                    <Clock className="w-4 h-4 text-orange-soft" />
                    Last seen {pet.lastSeen}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 py-3 bg-white/5 text-white rounded-xl font-bold hover:bg-orange-soft hover:text-black transition-all text-sm">
                    View Details
                  </button>
                  <button className="px-4 py-3 bg-orange-soft/20 text-orange-soft rounded-xl font-bold hover:bg-orange-soft hover:text-white transition-all">
                    <Search className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="px-10 py-4 bg-white/5 border-2 border-white/10 text-white rounded-full font-bold hover:bg-orange-soft hover:text-black hover:border-orange-soft transition-all">
            Browse All Alerts
          </button>
        </div>
      </div>
    </section>
  );
}
