import React from 'react';
import { motion } from 'motion/react';
import { Award, Gift, TrendingUp, Star } from 'lucide-react';

export default function LoyaltyProgram() {
  const points = 750;
  const nextReward = 1000;
  const progress = (points / nextReward) * 100;

  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-[#121212] rounded-[40px] p-8 md:p-16 text-white overflow-hidden relative border border-white/5">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-soft/10 rounded-full -ml-32 -mb-32 blur-3xl" />

        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-8 h-8 text-orange-soft" />
              <span className="text-sm font-bold uppercase tracking-widest text-orange-soft">Paw-Points Loyalty</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Earn Rewards for Every <span className="text-orange-soft">Paw-chase</span></h2>
            <p className="text-white/50 text-lg mb-8 max-w-md">
              Join our exclusive club and turn your love for pets into amazing discounts and free gifts.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 backdrop-blur-md p-6 rounded-3xl border border-white/10">
                <Star className="w-6 h-6 text-orange-soft mb-3" />
                <div className="text-xs uppercase tracking-wider text-white/30 mb-1">Points Earned</div>
                <div className="text-3xl font-bold">{points}</div>
              </div>
              <div className="bg-white/5 backdrop-blur-md p-6 rounded-3xl border border-white/10">
                <Gift className="w-6 h-6 text-orange-soft mb-3" />
                <div className="text-xs uppercase tracking-wider text-white/30 mb-1">Rewards Ready</div>
                <div className="text-3xl font-bold">2</div>
              </div>
            </div>
          </div>

          <div className="bg-[#1A1A1A] rounded-[32px] p-8 text-white shadow-2xl border border-white/5">
            <div className="flex justify-between items-end mb-6">
              <div>
                <h3 className="text-xl font-bold mb-1">Next Reward</h3>
                <p className="text-sm text-white/50">Get $10 off your next order</p>
              </div>
              <div className="text-right">
                <span className="text-2xl font-bold text-orange-soft">{points}</span>
                <span className="text-white/30 font-medium"> / {nextReward}</span>
              </div>
            </div>

            <div className="relative h-4 bg-white/5 rounded-full overflow-hidden mb-8">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: `${progress}%` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute inset-0 bg-gradient-to-r from-orange-soft to-white"
              />
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-white/40 mb-4">Upcoming Perks</h4>
              {[
                { icon: TrendingUp, title: '2x Points Weekend', date: 'Starts Friday' },
                { icon: Gift, title: 'Birthday Surprise', date: 'April 12' }
              ].map((perk, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shadow-sm">
                    <perk.icon className="w-5 h-5 text-orange-soft" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-bold text-white">{perk.title}</div>
                    <div className="text-xs text-white/50">{perk.date}</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-white/20" />
                </div>
              ))}
            </div>

            <button className="w-full mt-8 py-4 bg-orange-soft text-black rounded-2xl font-bold hover:bg-white transition-colors">
              View All Rewards
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

const ChevronRight = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
);
