import React from 'react';
import { motion } from 'framer-motion';
import { Search, PenTool, Layers, Rocket } from 'lucide-react';

const steps = [
  {
    icon: <Search className="w-6 h-6" />,
    title: "Deep Research",
    description: "We analyze your niche, competitors, and trending topics to find winning angles."
  },
  {
    icon: <PenTool className="w-6 h-6" />,
    title: "Strategic Scripting",
    description: "Hooks, retention hacks, and clear CTAs written to maximize watch time."
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: "Premium Editing",
    description: "High-end motion graphics, sound design, and pacing that keeps viewers glued."
  },
  {
    icon: <Rocket className="w-6 h-6" />,
    title: "Growth & Scale",
    description: "Consistent posting schedules and analytics to skyrocket your authority."
  }
];

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-vertexx-dark relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-900 to-transparent opacity-50" />
      
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-bold text-white mb-6"
          >
            More Than Just Editing. <br/> We Are Your <span className="text-blue-500">Growth Partner.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 text-lg"
          >
            Vertexx Media handles the entire content supply chain. Whether you are a creator, coach, or consultant, we transform your expertise into a high-authority digital presence.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-slate-900/50 p-8 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-blue-900/20 rounded-xl flex items-center justify-center text-blue-400 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;