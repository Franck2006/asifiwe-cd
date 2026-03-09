import React from 'react';
import { motion } from 'motion/react';
import { Check, GraduationCap, Briefcase, Award } from 'lucide-react';

export default function About() {
  const skills = [
    "Conception SQL & Access",
    "Algorithmique Avancée",
    "Comptabilité de Gestion",
    "Analyse des Flux",
    "Expertise Pack Office",
    "Dactylographie Rapide"
  ];

  return (
    <section id="about" className="section-padding bg-white relative overflow-hidden">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-12 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6"
          >
            <div className="mb-12">
              <p className="text-[11px] uppercase tracking-[0.3em] font-bold text-slate-400 mb-4">Profil Professionnel</p>
              <h2 className="text-4xl lg:text-5xl font-black mb-8 leading-tight tracking-tighter">
                L'alliance de la <span className="text-slate-400 italic">rigueur</span> et de la <span className="text-slate-400 italic">technique</span>.
              </h2>
              <div className="w-20 h-1 bg-slate-900 mb-8" />
              <p className="text-lg text-slate-500 leading-relaxed mb-8">
                Étudiant à l’ISIG Goma, mon parcours est guidé par une volonté constante d'excellence. 
                Je ne me contente pas de maîtriser les outils ; je cherche à comprendre les systèmes 
                pour les optimiser. Mon approche hybride me permet de naviguer avec aisance entre 
                les exigences administratives et les défis technologiques.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 flex flex-col gap-4">
                <GraduationCap className="text-slate-900" size={28} />
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Formation Académique</h4>
                  <p className="text-sm text-slate-500">L2 Informatique Appliquée à la Gestion, ISIG Goma</p>
                </div>
              </div>
              <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 flex flex-col gap-4">
                <Award className="text-slate-900" size={28} />
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Spécialisation</h4>
                  <p className="text-sm text-slate-500">Analyse de systèmes & Gestion de données</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6"
          >
            <div className="bg-slate-900 rounded-[40px] p-10 lg:p-16 text-white relative shadow-2xl">
              <h3 className="text-2xl font-bold mb-10 tracking-tight">Expertise Technique</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-12">
                {skills.map((skill, index) => (
                  <div key={index} className="flex items-center gap-4 group">
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                      <Check size={16} className="text-white" />
                    </div>
                    <span className="text-slate-300 font-medium">{skill}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-16 pt-10 border-t border-white/10">
                <p className="text-[10px] uppercase tracking-widest font-bold text-slate-500 mb-6">Compétences Linguistiques</p>
                <div className="flex flex-wrap gap-3">
                  {["Français (C2)", "Swahili (Natif)", "Anglais (B2)"].map((lang) => (
                    <span key={lang} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-bold">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
