import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, ArrowUpRight, Linkedin, Twitter, Github, Globe } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-slate-950 text-white relative overflow-hidden subtle-grid">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-900/50 -z-0 hidden lg:block skew-x-12 translate-x-32" />
      
      <div className="container mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="mb-16">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-[2px] bg-white" />
                <span className="text-[12px] uppercase tracking-[0.4em] font-black text-white">
                  Contact & Collaboration
                </span>
              </div>
              <h3 className="text-6xl lg:text-7xl font-black mb-10 tracking-tighter leading-[0.9] text-balance">
                Bâtissons <br />
                votre <span className="text-slate-500 italic">futur</span> <br />
                numérique.
              </h3>
              <p className="text-xl text-slate-400 leading-relaxed font-medium max-w-md">
                Disponible pour des projets innovants alliant gestion rigoureuse et expertise technologique.
              </p>
            </div>
            
            <div className="grid gap-10">
              <div className="group flex items-start gap-6">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-slate-950 transition-all duration-500 shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-widest font-black text-slate-500 mb-2">Direct Line</p>
                  <p className="text-2xl font-black tracking-tight">+243 976 519 877</p>
                </div>
              </div>
              
              <div className="group flex items-start gap-6">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-slate-950 transition-all duration-500 shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-widest font-black text-slate-500 mb-2">Professional Email</p>
                  <p className="text-2xl font-black tracking-tight">vinyatsijaphet@gmail.com</p>
                </div>
              </div>

              <div className="group flex items-start gap-6">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-slate-950 transition-all duration-500 shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-widest font-black text-slate-500 mb-2">Location</p>
                  <p className="text-2xl font-black tracking-tight">Goma, Nord-Kivu, RDC</p>
                </div>
              </div>
            </div>

            <div className="mt-20 flex gap-6">
              {[Linkedin, Twitter, Github, Globe].map((Icon, i) => (
                <button key={i} className="w-14 h-14 rounded-2xl border border-white/10 flex items-center justify-center hover:bg-white hover:text-slate-950 transition-all hover:-translate-y-2 duration-300">
                  <Icon size={22} />
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="bg-white rounded-[60px] p-12 lg:p-20 text-slate-950 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] relative overflow-hidden">
              {/* Form background decoration */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 rounded-full -mr-32 -mt-32 -z-0" />
              
              <form className="relative z-10 space-y-12">
                <div className="grid sm:grid-cols-2 gap-12">
                  <div className="space-y-4">
                    <label className="text-[11px] uppercase tracking-[0.2em] font-black text-slate-400">Nom Complet</label>
                    <input 
                      type="text" 
                      placeholder="John Doe"
                      className="w-full bg-transparent border-b-2 border-slate-100 py-4 focus:outline-none focus:border-slate-950 transition-all font-bold text-xl placeholder:text-slate-200"
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[11px] uppercase tracking-[0.2em] font-black text-slate-400">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com"
                      className="w-full bg-transparent border-b-2 border-slate-100 py-4 focus:outline-none focus:border-slate-950 transition-all font-bold text-xl placeholder:text-slate-200"
                    />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <label className="text-[11px] uppercase tracking-[0.2em] font-black text-slate-400">Votre Message</label>
                  <textarea 
                    rows={4}
                    placeholder="Décrivez votre projet ou votre demande..."
                    className="w-full bg-transparent border-b-2 border-slate-100 py-4 focus:outline-none focus:border-slate-950 transition-all font-bold text-xl resize-none placeholder:text-slate-200"
                  ></textarea>
                </div>

                <div className="pt-6">
                  <button className="group relative flex items-center gap-6 px-16 py-8 bg-slate-950 text-white rounded-full font-black text-lg hover:bg-slate-800 transition-all shadow-2xl shadow-slate-950/40 overflow-hidden">
                    <span className="relative z-10">Envoyer le Message</span>
                    <ArrowUpRight size={24} className="relative z-10 group-hover:rotate-45 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-800 to-slate-950 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>

        <div className="mt-40 pt-16 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-10 text-[11px] uppercase tracking-[0.4em] font-black text-slate-600">
          <div className="flex items-center gap-4">
            <span className="w-8 h-8 bg-white text-slate-950 flex items-center justify-center rounded-lg text-[10px]">MV</span>
            <span>Mbusa Vinyatsi Japhet</span>
          </div>
          <div className="flex gap-12">
            <a href="#home" className="hover:text-white transition-colors">Accueil</a>
            <a href="#about" className="hover:text-white transition-colors">À Propos</a>
            <a href="#services" className="hover:text-white transition-colors">Services</a>
          </div>
          <p>© {new Date().getFullYear()} — Goma, RDC</p>
        </div>
      </div>
    </section>
  );
}
