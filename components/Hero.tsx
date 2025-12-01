import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Button from './Button';
import { ArrowRight, Video, TrendingUp, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section 
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      id="home"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <motion.div style={{ y: yBg }} className="absolute inset-0 bg-vertexx-dark">
          <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-700/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[100px]" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        </motion.div>
      </div>

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div style={{ y: yText }} className="text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-900/30 border border-blue-500/30 text-blue-400 font-semibold text-xs tracking-wider mb-6">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
              PREMIUM SHORT-FORM AGENCY
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-[1.1] mb-6">
              We Scale Your Brand With <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">High-Impact</span> Short-Form Content
            </h1>
            
            <p className="text-lg md:text-xl text-slate-400 mb-8 max-w-xl mx-auto md:mx-0">
              From trend research and scripting to premium editing and final output. We handle the heavy lifting so you can focus on your business.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <Button href="https://topmate.io/000000000/1830055" target="_blank" rel="noopener noreferrer">
                Book Strategy Call <ArrowRight size={18} />
              </Button>
              <Button href="https://wa.link/ht7b9k" variant="outline" target="_blank" rel="noopener noreferrer">
                Contact on WhatsApp
              </Button>
            </div>
          </motion.div>
        </motion.div>

        {/* Visual/Graphics Side */}
        <motion.div 
          className="relative hidden md:block h-[600px]"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Phone Mockup Representation */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[580px] border-8 border-slate-800 rounded-[3rem] bg-slate-900 shadow-2xl overflow-hidden z-20">
             <img 
               src="https://picsum.photos/300/600?grayscale" 
               alt="Content Creator" 
               className="w-full h-full object-cover opacity-80"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
             
             {/* Overlay stats */}
             <div className="absolute bottom-8 left-6 right-6">
               <div className="flex items-center gap-3 mb-4">
                 <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
                   <TrendingUp className="text-white w-5 h-5" />
                 </div>
                 <div>
                   <p className="text-xs text-slate-400">Total Views</p>
                   <p className="text-xl font-bold text-white">1.2M+</p>
                 </div>
               </div>
               <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10">
                 <div className="flex justify-between items-center text-sm">
                   <span className="text-white">Engagement</span>
                   <span className="text-green-400 font-bold">+245%</span>
                 </div>
               </div>
             </div>
          </div>

          {/* Floating Icons */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 right-0 lg:right-10 bg-blue-600 p-4 rounded-2xl shadow-lg z-30"
          >
            <Video className="text-white w-8 h-8" />
          </motion.div>

          <motion.div 
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-40 left-0 lg:left-10 bg-cyan-500 p-4 rounded-2xl shadow-lg z-30"
          >
            <Zap className="text-white w-8 h-8" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;