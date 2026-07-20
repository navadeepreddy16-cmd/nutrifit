import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import GlassCard from './GlassCard';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: 'How does the AI create my meal and workout plans?',
      answer: 'Our AI model analyzes your age, weight, height, goal, food allergies, activity level, and gym equipment access. It references sports science databases and registered dietitian guidelines to formulate custom calories, macronutrient distributions, and training volumes, continually adjusting based on your logged check-ins.',
    },
    {
      question: 'Can I log my meals if I cook at home?',
      answer: 'Yes, absolutely! You can type in recipes or snap a photo of your plate. Our AI vision and text matching tools automatically break down ingredients and log the estimated calories and macros for you.',
    },
    {
      question: 'Is NutriFit suitable for vegetarians or people with food allergies?',
      answer: 'Yes, NutriFit is highly customizable. During onboarding, you can specify food allergies (e.g. gluten-free, peanut allergy) and dietary preferences (e.g. Vegan, Vegetarian, Keto, Halal, Kosher). The AI recipe generator will filter out restricted ingredients entirely.',
    },
    {
      question: 'Can I cancel my subscription anytime?',
      answer: 'Yes. You can manage and cancel your premium plan with a single click in your settings. There are no lock-in contracts or hidden cancellation fees.',
    },
  ];

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-[#030306] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-primary-400 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            FAQ
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white">
            Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-emerald-300">Questions</span>
          </h2>
          <p className="font-sans text-gray-400 text-base md:text-lg">
            Find quick answers to common queries about our AI planner, custom tracker, and memberships.
          </p>
        </div>

        {/* FAQ Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <GlassCard
                key={idx}
                className="!p-0 border border-white/5 hover:border-emerald-500/30 overflow-hidden bg-black/25"
                hoverEffect={false}
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between p-6 md:p-8 text-left cursor-pointer transition-colors duration-200 hover:bg-white/5"
                >
                  <div className="flex items-center gap-3.5 pr-4">
                    <HelpCircle className={`w-5 h-5 shrink-0 transition-colors ${isOpen ? 'text-primary-400' : 'text-gray-500'}`} />
                    <span className="font-display font-bold text-sm md:text-base text-gray-100">
                      {faq.question}
                    </span>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-primary-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500 shrink-0" />
                  )}
                </button>

                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-[300px] border-t border-white/5' : 'max-h-0'
                  }`}
                >
                  <div className="p-6 md:p-8 bg-black/40 text-sm md:text-base text-gray-400 leading-relaxed font-sans font-normal">
                    {faq.answer}
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
