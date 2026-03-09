import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, ArrowUpRight, Linkedin, Twitter, Github, Globe } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-white text-slate-950">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Contactez-moi</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Vous avez un projet en tête? Je serais ravi de discuter de vos besoins et comment je peux vous aider.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <Mail className="text-slate-950" size={28} />
            </div>
            <p className="text-sm text-slate-600 mb-2">Email</p>
            <p className="font-semibold text-lg">Asnathkanyabire@gmail.com </p>
          </div>
          
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <Phone className="text-slate-950" size={28} />
            </div>
            <p className="text-sm text-slate-600 mb-2">Téléphone</p>
            <p className="font-semibold text-lg">0976217745</p>
          </div>

          <div className="text-center">
            <div className="flex justify-center mb-4">
              <MapPin className="text-slate-950" size={28} />
            </div>
            <p className="text-sm text-slate-600 mb-2">Localisation</p>
            <p className="font-semibold text-lg">Goma, RDC</p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-slate-50 rounded-lg p-8 md:p-12 border border-slate-200"
        >
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-2">Nom Complet</label>
                <input 
                  type="text" 
                  placeholder="Votre nom"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-950 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Email</label>
                <input 
                  type="email" 
                  placeholder="votre@email.com"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-950 transition-all"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-semibold mb-2">Sujet</label>
              <input 
                type="text" 
                placeholder="Sujet de votre message"
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-950 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Message</label>
              <textarea 
                rows={5}
                placeholder="Décrivez votre projet ou votre demande..."
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-950 transition-all resize-none"
              ></textarea>
            </div>

            <button className="w-full md:w-auto px-8 py-3 bg-slate-950 text-white font-semibold rounded-lg hover:bg-slate-800 transition-colors">
              Envoyer le Message
            </button>
          </form>
        </motion.div>

        <div className="mt-16 pt-8 border-t border-slate-200 text-center">
          <div className="flex justify-center gap-6 mb-8">
            {[Linkedin, Twitter, Github, Globe].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 flex items-center justify-center border border-slate-300 rounded-lg hover:bg-slate-950 hover:text-white transition-colors">
                <Icon size={20} />
              </a>
            ))}
          </div>
          <p className="text-sm text-slate-600">© {new Date().getFullYear()} Asifiwe Kanyamire Asnath . Tous droits réservés.</p>
        </div>
      </div>
    </section>
  );
}
