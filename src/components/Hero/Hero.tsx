import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Download, Mail, MapPin, MousePointer2 } from 'lucide-react';
import HeroSectionImage from '../../assets/hero-section-img.jpeg';
import imag_1 from '../../assets/b.jpeg';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center pt-20 lg:pt-32 pb-16 overflow-hidden bg-white">
      <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-1"
        >
          <div className="mb-8">
            <p className="text-sm uppercase tracking-widest font-semibold text-slate-500 mb-2">
              Informatique de Gestion
            </p>
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-slate-900 mb-6">
              Asifiwe <br />
              Kanyamire   <br />
              <span className="text-slate-400">Asnath </span>
            </h1>
          </div>
          
          <p className="text-base text-slate-600 mb-12 max-w-lg leading-relaxed font-regular">
            Architecte de systèmes d'information. Je structure et transforme la donnée pour convertir la vision d'entreprise en solutions opérationnelles efficaces.
          </p>
          
          <div className="flex flex-wrap gap-4 items-center mb-12">
            <a 
              href="#contact" 
              className="px-8 py-3 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transition-colors"
            >
              Me Contacter
            </a>
            <button 
              className="px-8 py-3 bg-slate-100 text-slate-900 rounded-lg font-semibold hover:bg-slate-200 transition-colors flex items-center gap-2"
            >
              <Download size={18} />
              Télécharger CV
            </button>
          </div>

          <div className="grid grid-cols-2 gap-8 pt-8 border-t border-slate-200">
            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-slate-500 mb-2">Localisation</p>
              <p className="text-slate-900 font-medium flex items-center gap-2">
                <MapPin size={16} className="text-slate-400" />
                GOMA, RDC
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-slate-500 mb-2">Email</p>
              <p className="text-slate-900 font-medium flex items-center gap-2">
                <Mail size={16} className="text-slate-400" />
                  Asnathkanyabire@gmail.com 
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="lg:col-span-1 relative hidden lg:block"
        >
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg">
            <img 
              src={imag_1} 
              alt="Mbusa Vinyatsi Japhet" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <motion.div 
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="absolute -bottom-8 -right-8 bg-white p-6 rounded-xl shadow-lg border border-slate-100"
          >
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-3xl font-bold text-slate-900">L2</span>
              <span className="text-slate-500 text-sm font-semibold">ISIG</span>
            </div>
            <p className="text-xs text-slate-600">Informatique Appliquée à la Gestion</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-slate-400"
      >
        <span className="text-xs uppercase tracking-widest font-semibold">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <MousePointer2 size={20} className="rotate-90" />
        </motion.div>
      </motion.div>
    </section>
  );
}
