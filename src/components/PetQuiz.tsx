import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ChevronRight, ChevronLeft, CheckCircle2, PawPrint } from 'lucide-react';
import { PRODUCTS, Product } from '@/src/constants';
import { cn } from '@/src/lib/utils';

const STEPS = [
  { id: 'type', question: 'What kind of pet do you have?', options: ['Dog', 'Cat', 'Bird', 'Small Pets'] },
  { id: 'age', question: 'How old is your pet?', options: ['Puppy/Kitten', 'Adult', 'Senior'] },
  { id: 'mood', question: 'What is their typical mood?', options: ['Energetic', 'Calm', 'Anxious', 'Playful'] },
  { id: 'weight', question: 'What is their weight category?', options: ['Small', 'Medium', 'Large'] }
];

export default function PetQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isFinished, setIsFinished] = useState(false);

  const handleOption = (option: string) => {
    const currentStepId = STEPS[step].id;
    setAnswers(prev => ({ ...prev, [currentStepId]: option }));
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      setIsFinished(true);
    }
  };

  const getRecommendations = (): Product[] => {
    // Simple logic: filter by category first
    return PRODUCTS.filter(p => p.category === answers.type).slice(0, 3);
  };

  const reset = () => {
    setStep(0);
    setAnswers({});
    setIsFinished(false);
  };

  return (
    <section className="py-20 bg-black">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white">Pet Personality Quiz</h2>
          <p className="text-white/50 mt-4">Answer 4 quick questions to find the perfect products for your pet.</p>
        </div>

        <div className="bg-[#121212] rounded-[40px] shadow-2xl shadow-orange-soft/5 p-8 md:p-12 border border-white/5 min-h-[400px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {!isFinished ? (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-white/30">Step {step + 1} of {STEPS.length}</span>
                  <div className="flex gap-1">
                    {STEPS.map((_, i) => (
                      <div key={i} className={cn("h-1 w-8 rounded-full transition-colors", i <= step ? "bg-orange-soft" : "bg-white/10")} />
                    ))}
                  </div>
                </div>

                <h3 className="text-3xl font-bold text-white">{STEPS[step].question}</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {STEPS[step].options.map((option) => (
                    <button
                      key={option}
                      onClick={() => handleOption(option)}
                      className="group p-6 rounded-2xl border-2 border-white/10 hover:border-orange-soft hover:bg-white/5 transition-all text-left flex items-center justify-between"
                    >
                      <span className="text-lg font-medium text-white/80 group-hover:text-orange-soft">{option}</span>
                      <ChevronRight className="w-5 h-5 text-white/20 group-hover:text-orange-soft group-hover:translate-x-1 transition-all" />
                    </button>
                  ))}
                </div>

                {step > 0 && (
                  <button 
                    onClick={() => setStep(step - 1)}
                    className="flex items-center gap-2 text-white/40 hover:text-orange-soft transition-colors text-sm font-bold"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous Question
                  </button>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-8"
              >
                <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10 text-orange-soft" />
                </div>
                <h3 className="text-3xl font-bold text-white">We found the perfect matches!</h3>
                <p className="text-white/60">Based on your {answers.type}'s {answers.mood} personality, we recommend these items:</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">
                  {getRecommendations().map((product) => (
                    <div key={product.id} className="bg-white/5 p-4 rounded-3xl border border-white/10">
                      <img src={product.image} alt={product.name} className="w-full aspect-square object-cover rounded-2xl mb-4" />
                      <h4 className="font-bold text-white text-sm">{product.name}</h4>
                      <p className="text-orange-soft font-bold text-lg mt-1">${product.price}</p>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={reset}
                  className="mt-8 px-8 py-3 bg-orange-soft text-black rounded-full font-bold hover:bg-white transition-colors shadow-lg shadow-orange-soft/20"
                >
                  Retake Quiz
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
