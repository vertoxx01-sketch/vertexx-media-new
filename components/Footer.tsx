import React from 'react';
import { Instagram, Youtube, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-vertexx-dark py-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
             <span className="text-2xl font-display font-bold text-white tracking-tight">
              Vertexx<span className="text-blue-500">Media</span>
            </span>
            <p className="text-slate-500 text-sm mt-2">Scale your brand with high-impact short-form content.</p>
          </div>

          <div className="flex gap-6">
             <a href="https://instagram.com/vin_ay7x" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
               <Instagram className="w-6 h-6" />
             </a>
             <a href="#" className="text-slate-400 hover:text-white transition-colors">
               <Youtube className="w-6 h-6" />
             </a>
             <a href="#" className="text-slate-400 hover:text-white transition-colors">
               <Twitter className="w-6 h-6" />
             </a>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/5 text-center text-slate-600 text-sm flex flex-col items-center relative">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-900/50 to-transparent"></div>
          <p>&copy; {new Date().getFullYear()} Vertexx Media. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;