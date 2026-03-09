import React from 'react';
import { motion } from 'motion/react';
import { Database, Layout, Calculator, FileText, Search, Zap, ArrowRight } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <Database size={24} />,
      title: "Architecture de Données",
      description: "Conception et optimisation de bases de données SQL/Access pour une intégrité maximale des informations.",
      size: "large"
    },
    {
      icon: <Layout size={24} />,
      title: "Analyse Systémique",
      description: "Modélisation des flux d'informations pour une transformation numérique cohérente.",
      size: "small"
    },
    {
      icon: <Calculator size={24} />,
      title: "Gestion Financière",
      description: "Pilotage financier précis via des systèmes de comptabilité informatisée.",
      size: "small"
    },
    {
      icon: <FileText size={24} />,
      title: "Ingénierie Administrative",
      description: "Optimisation du secrétariat et de la rédaction professionnelle avancée.",
      size: "small"
    },
    {
      icon: <Search size={24} />,
      title: "Audit Technologique",
      description: "Veille stratégique et analyse des outils numériques innovants.",
      size: "small"
    },
    {
      icon: <Zap size={24} />,
      title: "Optimisation Opérationnelle",
      description: "Amélioration des processus métier par l'automatisation logicielle.",
      size: "large"
    }
  ];

  return (
    <section id="services" className="section-padding bg-white relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 -z-0 hidden lg:block" />
      
      <div className="container mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 mb-24 items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.4em] font-black text-slate-400 mb-6">Mes Services</p>
            <h3 className="text-5xl lg:text-7xl font-black tracking-tighter text-slate-900 leading-[0.9] mb-8">
              Expertise au service de votre <span className="text-slate-400 italic">croissance</span>.
            </h3>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg text-slate-500 font-medium leading-relaxed border-l-4 border-slate-900 pl-8">
              Je propose des solutions transversales alliant les meilleures pratiques administratives 
              aux outils technologiques les plus récents.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative p-10 rounded-[40px] transition-all duration-500 overflow-hidden ${
                service.size === 'large' 
                ? 'bg-slate-900 text-white lg:col-span-2' 
                : 'bg-slate-50 text-slate-900 border border-slate-100 hover:bg-white hover:shadow-2xl hover:shadow-black/5'
              }`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-12 transition-all duration-500 ${
                service.size === 'large' ? 'bg-white/10 text-white group-hover:bg-white group-hover:text-slate-900' : 'bg-slate-900 text-white'
              }`}>
                {service.icon}
              </div>
              
              <div className="relative z-10">
                <h4 className="text-2xl font-bold mb-4 tracking-tight">{service.title}</h4>
                <p className={`text-sm leading-relaxed font-medium mb-8 ${
                  service.size === 'large' ? 'text-slate-400 max-w-md' : 'text-slate-500'
                }`}>
                  {service.description}
                </p>
                
                <button className={`flex items-center gap-2 text-[10px] uppercase tracking-widest font-black transition-all ${
                  service.size === 'large' ? 'text-white hover:gap-4' : 'text-slate-900 hover:gap-4'
                }`}>
                  En savoir plus <ArrowRight size={14} />
                </button>
              </div>

              {/* Decorative background pattern for large cards */}
              {service.size === 'large' && (
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
