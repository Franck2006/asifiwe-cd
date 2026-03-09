import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Database, FileCode, Briefcase } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: "Architecture SQL PME",
      category: "Data Management",
      description: "Conception d'une infrastructure de données robuste pour la gestion des stocks d'une entreprise commerciale.",
      image: "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&q=80&w=800",
      icon: <Database size={16} />
    },
    {
      title: "Flow Automation System",
      category: "Automation",
      description: "Développement de solutions d'automatisation sous Excel/VBA pour le traitement des données administratives.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      icon: <FileCode size={16} />
    },
    {
      title: "Audit Informationnel",
      category: "Consulting",
      description: "Analyse et restructuration des flux de communication pour une organisation académique de Goma.",
      image: "https://i.pinimg.com/1200x/94/a1/bd/94a1bd7dc4d4c4aad0223ae199d8c43f.jpg",
      icon: <Briefcase size={16} />
    }
  ];

  return (
    <section id="projects" className="section-padding bg-white">
      <div className="container mx-auto">
        <div className="mb-20">
          <p className="text-[11px] uppercase tracking-[0.3em] font-bold text-slate-400 mb-4">Portfolio & Réalisations</p>
          <h3 className="text-4xl lg:text-5xl font-black tracking-tighter text-slate-900">
            Projets <span className="text-slate-400 italic">sélectionnés</span>.
          </h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-[40px] mb-8 aspect-[4/5] shadow-2xl shadow-black/5">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-8 right-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-slate-900 shadow-2xl">
                    <ArrowUpRight size={24} />
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-900">
                  {project.icon}
                </div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">{project.category}</span>
              </div>
              
              <h4 className="text-2xl font-bold mb-4 text-slate-900 tracking-tight group-hover:text-slate-500 transition-colors">
                {project.title}
              </h4>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">
                {project.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
