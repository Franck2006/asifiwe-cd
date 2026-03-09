import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '#home' },
    { name: 'À propos', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projets', href: '#projects' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      isScrolled ? 'py-3' : 'py-6'
    }`}>
      <div className="container mx-auto px-6 lg:px-12">
        <div className={`flex items-center justify-between px-6 py-3 rounded-2xl transition-all duration-500 ${
          isScrolled ? 'glass shadow-lg shadow-black/5' : 'bg-transparent'
        }`}>
          <a href="#home" className="text-xl font-bold tracking-tighter text-slate-900 flex items-center gap-2">
            <span className="w-8 h-8 bg-slate-900 text-white flex items-center justify-center rounded-lg text-sm font-black">SY</span>
            <span className="hidden sm:inline">Sifa yemba </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[13px] uppercase tracking-widest font-bold text-slate-500 hover:text-slate-900 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="group flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-xl text-[13px] font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10"
            >
              Contact <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-slate-900 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full px-6 mt-2 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="glass rounded-3xl p-8 shadow-2xl">
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                className="w-full py-4 bg-slate-900 text-white rounded-2xl text-center font-bold shadow-xl shadow-slate-900/20"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Me contacter
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
