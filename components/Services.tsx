import React from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Zap, Crown, Target } from 'lucide-react';
import { ServicePlan } from '../types';
import Button from './Button';

const plans: ServicePlan[] = [
  {
    id: 'starter',
    title: 'Starter Authority',
    price: '₹15,000–₹20,000',
    description: 'Perfect for getting started with consistent content.',
    features: [
      '12 Short-Form Videos/Month',
      'Topic Research',
      'Bullet-Style Script Support',
      'Clean Editing (Captions, Cuts)',
      '1 Revision Per Video',
      'Recording Guidance',
      'Posting Recommendations'
    ],
    color: 'blue',
    highlight: false
  },
  {
    id: 'growth',
    title: 'Growth Influence',
    price: '₹28,000–₹45,000',
    description: 'Accelerate your growth with optimized retention.',
    features: [
      '20–24 Videos/Month',
      'Full Scriptwriting + Ideation',
      'Advanced Editing (Text, Transitions)',
      'Trend-Based Formats',
      'Hook Optimization',
      '2 Revisions',
      'Monthly Performance Report'
    ],
    color: 'cyan',
    highlight: false
  },
  {
    id: 'authority',
    title: 'Authority Domination',
    price: '₹60,000–₹1.0L',
    description: 'Complete hands-off management for industry leaders.',
    features: [
      '30–40 Videos/Month',
      'Weekly Strategy Calls',
      'Complete Scripting + Angles',
      'Premium Editing (Graphics, SFX)',
      'Brand Style Guide',
      'On-Site Shoot Day',
      'Unlimited Revisions',
      'Multi-Platform Optimization'
    ],
    color: 'purple',
    highlight: true
  },
  {
    id: 'custom',
    title: 'Custom Build',
    price: 'Custom Quote',
    description: 'Tailored solutions for massive scale.',
    features: [
      '50–100+ Videos',
      'Podcasts to Shorts',
      'Long-form + Short-form Bundle',
      'UGC Ads',
      'Dedicated Shoot Crew',
      'Industry-Specific Systems',
      'Dedicated Account Manager'
    ],
    color: 'slate',
    highlight: false
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-slate-950 relative">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-blue-900/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            Choose Your <span className="text-blue-500">Growth Path</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Whether you are just starting or dominating your niche, we have a content system built for your goals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative flex flex-col p-8 rounded-3xl transition-all duration-300 h-full ${
                plan.highlight 
                  ? 'bg-gradient-to-b from-blue-900/40 to-slate-900 border border-blue-500 shadow-2xl shadow-blue-900/20 transform md:-translate-y-4' 
                  : 'bg-slate-900 border border-slate-800 hover:border-slate-600'
              }`}
            >
              {plan.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider shadow-lg">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${
                  plan.highlight ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'
                }`}>
                  {index === 0 && <Star size={24} />}
                  {index === 1 && <Zap size={24} />}
                  {index === 2 && <Crown size={24} />}
                  {index === 3 && <Target size={24} />}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{plan.title}</h3>
                <p className="text-slate-400 text-sm h-10">{plan.description}</p>
              </div>

              <div className="mb-8">
                <span className="text-2xl font-bold text-white block">{plan.price}</span>
                {plan.price !== 'Custom Quote' && <span className="text-slate-500 text-sm">per month</span>}
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                    <Check className={`w-5 h-5 flex-shrink-0 ${plan.highlight ? 'text-blue-400' : 'text-slate-500'}`} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                href="https://topmate.io/000000000/1830055" 
                target="_blank"
                rel="noopener noreferrer"
                variant={plan.highlight ? 'primary' : 'outline'}
                className="w-full"
              >
                Choose Plan
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;