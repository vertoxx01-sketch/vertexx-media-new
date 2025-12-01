import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, ArrowRight, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import Button from './Button';

const Contact: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    try {
      const response = await fetch("https://formspree.io/f/movgdnqj", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setFormStatus('success');
        form.reset();
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      setFormStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 bg-vertexx-dark relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="bg-gradient-to-r from-blue-900/20 to-slate-900 rounded-[3rem] border border-blue-500/20 p-8 md:p-16 overflow-hidden relative">
          {/* Decorative Circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-5xl font-display font-bold text-white mb-6"
              >
                Ready to <span className="text-blue-500">Explode</span> Your Brand?
              </motion.h2>
              <p className="text-slate-400 text-lg mb-8">
                Stop guessing and start growing. Book a strategy call or contact us directly to get your custom content roadmap.
              </p>
              
              <div className="flex flex-col gap-6">
                <a href="tel:+919589646342" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-300">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Call Us</p>
                    <p className="text-white text-lg font-medium">+91 95896 46342</p>
                  </div>
                </a>
                
                <a href="mailto:dm.vertexxmedia@gmail.com" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-300">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Email Us</p>
                    <p className="text-white text-lg font-medium">dm.vertexxmedia@gmail.com</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="bg-slate-950/50 p-8 rounded-2xl border border-white/5 backdrop-blur-sm">
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-2">Name</label>
                  <input 
                    type="text" 
                    id="name"
                    name="name"
                    required
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors disabled:opacity-50" 
                    placeholder="Your Name" 
                    disabled={formStatus === 'submitting'}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                  <input 
                    type="email" 
                    id="email"
                    name="email"
                    required
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors disabled:opacity-50" 
                    placeholder="you@example.com" 
                    disabled={formStatus === 'submitting'}
                  />
                </div>
                <div>
                  <label htmlFor="goal" className="block text-sm font-medium text-slate-400 mb-2">Goal</label>
                  <select 
                    id="goal"
                    name="goal"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors disabled:opacity-50"
                    disabled={formStatus === 'submitting'}
                  >
                    <option value="Grow Followers">Grow Followers</option>
                    <option value="Generate Leads">Generate Leads</option>
                    <option value="Build Authority">Build Authority</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                
                {formStatus === 'success' ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-4 bg-green-900/30 border border-green-500/30 rounded-lg flex items-center gap-3 text-green-400 mt-4"
                  >
                    <CheckCircle size={24} />
                    <span className="font-medium">Message sent! We'll be in touch soon.</span>
                  </motion.div>
                ) : (
                  <Button 
                    type="submit" 
                    className="w-full justify-center mt-4"
                    disabled={formStatus === 'submitting'}
                  >
                    {formStatus === 'submitting' ? (
                      <>
                        <Loader2 className="animate-spin" size={20} /> Sending...
                      </>
                    ) : (
                      "Start Your Growth Today"
                    )}
                  </Button>
                )}
                
                {formStatus === 'error' && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-red-400 text-sm flex items-center gap-2 mt-2"
                  >
                    <AlertCircle size={16} />
                    <span>Something went wrong. Please try again.</span>
                  </motion.div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;