import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Package, Zap, ShieldCheck } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const PLANS = [
  {
    name: 'Basic Box',
    price: { monthly: 29, yearly: 24 },
    description: 'Essential treats and toys for a happy pet.',
    features: ['3 Premium Treats', '2 Durable Toys', 'Monthly Surprise', 'Community Access'],
    icon: Package,
    color: 'bg-sage/10 text-sage'
  },
  {
    name: 'Pro Box',
    price: { monthly: 49, yearly: 39 },
    description: 'The ultimate variety for active companions.',
    features: ['5 Premium Treats', '3 Interactive Toys', 'Health Supplement', 'Priority Support', 'Early Access'],
    icon: Zap,
    color: 'bg-orange-soft/10 text-orange-soft',
    popular: true
  },
  {
    name: 'Premium Box',
    price: { monthly: 79, yearly: 64 },
    description: 'Luxury care for your most precious friends.',
    features: ['8 Gourmet Treats', '5 Luxury Toys', 'Customized Health Plan', 'Personal Vet Concierge', 'Free Shipping'],
    icon: ShieldCheck,
    color: 'bg-sage-dark/10 text-sage-dark'
  }
];

export default function SubscriptionBox() {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Monthly Joy, Delivered</h2>
          <p className="text-white/50 max-w-2xl mx-auto text-lg mb-10">
            Choose a curated box tailored to your pet's needs. Save up to 20% with yearly billing.
          </p>

          <div className="flex items-center justify-center gap-4">
            <span className={cn("text-sm font-bold transition-colors", billing === 'monthly' ? "text-white" : "text-white/30")}>Monthly</span>
            <button 
              onClick={() => setBilling(billing === 'monthly' ? 'yearly' : 'monthly')}
              className="relative w-16 h-8 bg-white/10 rounded-full p-1 transition-colors hover:bg-white/20"
            >
              <motion.div 
                animate={{ x: billing === 'monthly' ? 0 : 32 }}
                className="w-6 h-6 bg-orange-soft rounded-full shadow-md"
              />
            </button>
            <span className={cn("text-sm font-bold transition-colors", billing === 'yearly' ? "text-white" : "text-white/30")}>Yearly (Save 20%)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PLANS.map((plan) => (
            <motion.div
              key={plan.name}
              whileHover={{ y: -10 }}
              className={cn(
                "relative p-8 rounded-[40px] border-2 transition-all duration-500",
                plan.popular ? "border-orange-soft bg-orange-soft/5 shadow-2xl shadow-orange-soft/10" : "border-white/5 bg-[#121212] hover:border-orange-soft/30"
              )}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-orange-soft text-black px-6 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
                  Most Popular
                </div>
              )}

              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6", plan.color)}>
                <plan.icon className="w-8 h-8" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
              <p className="text-white/50 text-sm mb-6">{plan.description}</p>

              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-bold text-white">${plan.price[billing]}</span>
                <span className="text-white/30 font-medium">/mo</span>
              </div>

              <div className="space-y-4 mb-10">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-emerald-400" />
                    </div>
                    <span className="text-sm text-white/70 font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <button className={cn(
                "w-full py-4 rounded-2xl font-bold transition-all shadow-lg",
                plan.popular 
                  ? "bg-orange-soft text-black hover:bg-white shadow-orange-soft/30" 
                  : "bg-white text-black hover:bg-orange-soft shadow-white/10"
              )}>
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
