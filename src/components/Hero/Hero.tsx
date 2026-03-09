import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Download, Mail, MapPin, MousePointer2 } from 'lucide-react';
import HeroSectionImage from '../../assets/hero-section-img.jpeg';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center pt-32 lg:pt-48 pb-20 overflow-hidden bg-white subtle-grid">
      <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-12 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <div className="flex items-center gap-4 mb-10">
            <div className="w-16 h-[2px] bg-slate-900" />
            <span className="text-[12px] uppercase tracking-[0.4em] font-black text-slate-900">
              Informatique de Gestion
            </span>
          </div>
          
          <h1 className="text-7xl lg:text-9xl font-black leading-[0.85] tracking-tighter text-slate-900 mb-10 text-balance">
            MBUSA <br />
            VINYATSI <br />
            <span className="text-slate-300">JAPHET.</span>
          </h1>
          
          <p className="text-xl text-slate-500 mb-14 max-w-xl leading-relaxed font-medium">
            Architecte de systèmes d'information en devenir. 
            Je structure la donnée pour transformer la vision d'entreprise en réalité opérationnelle.
          </p>
          
          <div className="flex flex-wrap gap-8 items-center">
            <a 
              href="#contact" 
              className="group px-12 py-6 bg-slate-900 text-white rounded-full font-bold hover:bg-slate-800 transition-all flex items-center gap-4 shadow-2xl shadow-slate-900/30"
            >
              Me Contacter <ArrowUpRight size={22} className="group-hover:rotate-45 transition-transform" />
            </a>
            <button 
              className="group px-12 py-6 bg-white text-slate-900 border-2 border-slate-900 rounded-full font-bold hover:bg-slate-900 hover:text-white transition-all flex items-center gap-4"
            >
              Télécharger CV <Download size={22} className="group-hover:translate-y-1 transition-transform" />
            </button>
          </div>

          <div className="mt-24 grid grid-cols-2 sm:grid-cols-3 gap-12 border-t border-slate-100 pt-12">
            <div>
              <p className="text-[11px] uppercase tracking-widest font-black text-slate-400 mb-3">Localisation</p>
              <div className="flex items-center gap-3 text-slate-900 font-black text-sm">
                <MapPin size={16} className="text-slate-400" />
                <span>GOMA, RDC</span>
              </div>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest font-black text-slate-400 mb-3">Email Pro</p>
              <div className="flex items-center gap-3 text-slate-900 font-black text-sm">
                <Mail size={16} className="text-slate-400" />
                <span>vinyatsijaphet@gmail.com</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="lg:col-span-5 relative hidden lg:block"
        >
          <div className="relative aspect-[4/5] rounded-[60px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] grayscale hover:grayscale-0 transition-all duration-1000 group">
            <img 
              src={HeroSectionImage} 
              alt="Mbusa Vinyatsi Japhet" 
              className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-60" />
          </div>
          
          {/* Floating Badge */}
          <motion.div 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="absolute -bottom-12 -left-12 glass p-10 rounded-[48px] shadow-2xl max-w-[280px] border border-white/40"
          >
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-5xl font-black text-slate-900">L2</span>
              <span className="text-slate-400 font-bold">ISIG</span>
            </div>
            <p className="text-[12px] uppercase tracking-[0.2em] font-black text-slate-500 leading-tight">
              Informatique Appliquée à la Gestion
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-slate-300"
      >
        <span className="text-[10px] uppercase tracking-[0.5em] font-black">Scroll</span>
        <div className="w-[2px] h-12 bg-slate-100 relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-slate-900"
          />
        </div>
      </motion.div>
    </section>
  );
}
