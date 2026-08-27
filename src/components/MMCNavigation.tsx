import React, { useState } from 'react';
import { Menu, X, Globe, Instagram, Youtube } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Link, useLocation } from 'react-router-dom';
import { MMCLogo } from './MMCLogo';

export function MMCNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const location = useLocation();

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  const navLinks = [
    {
      name: 'MMC',
      to: '/',
      exact: true,
    },
    {
      name: getTranslation('CUIDADO', 'CUIDADO', 'CARE'),
      to: '/care',
    },
    {
      name: getTranslation('ORGANIZACIONES', 'ORGANIZAÇÕES', 'ORGANIZATIONS'),
      to: '/contact',
    },
    {
      name: getTranslation('SOBRE MMC', 'SOBRE A MMC', 'ABOUT MMC'),
      to: '/about',
    },
    {
      name: getTranslation('RECURSOS', 'RECURSOS', 'RESOURCES'),
      to: '/resources',
    },
  ];

  const isActive = (path: string, exact = false) => {
    if (exact) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  return (
    <header className="w-full z-50 fixed top-0 left-0 font-sans shadow-[0_8px_30px_rgba(23,35,50,.10)] bg-[#f8f4ec]/95 backdrop-blur-md border-b border-[#d9d0c1]">
      
      {/* 1. Top Bar - Descriptor & Language Selector */}
      <div className="bg-[#17323b] text-white text-[10px] uppercase tracking-widest py-1.5 px-6 md:px-12 flex justify-between items-center border-b border-white/10">
        <div className="flex items-center gap-4 text-[#d9e5e0]">
          <span className="inline-flex items-center gap-2 font-medium">
            <Globe className="w-3.5 h-3.5 text-[#0D9488]" />
            <span className="hidden sm:inline">
              {getTranslation('RED INTERNACIONAL CRISTIANA DE SALUD', 'REDE INTERNACIONAL CRISTÃ DE SAÚDE', 'INTERNATIONAL CHRISTIAN HEALTH NETWORK')}
            </span>
            <span className="sm:hidden font-bold tracking-wider">
              MMC · HEALTH NETWORK
            </span>
          </span>
        </div>
        
        {/* Language Switcher & Social Links */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-3">
            <a 
              href="https://www.instagram.com/missionarymedicalcare/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center text-[#d9e5e0] hover:text-[#f0b35b] transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-3.5 h-3.5" />
            </a>
            <a 
              href="https://www.youtube.com/@MISSIONARYMEDICALCARE" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center text-[#d9e5e0] hover:text-[#f0b35b] transition-colors"
              aria-label="YouTube"
            >
              <Youtube className="w-3.5 h-3.5" />
            </a>
            <div className="w-px h-3 bg-white/20"></div>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] font-semibold">
            <button 
              onClick={() => setLanguage('ES')} 
              className={`px-2 py-0.5 transition-colors ${language === 'ES' ? 'text-white bg-[#b96743] font-bold' : 'text-[#d9e5e0] hover:text-white'}`}
            >
              ES
            </button>
            <button 
              onClick={() => setLanguage('PT')} 
              className={`px-2 py-0.5 transition-colors ${language === 'PT' ? 'text-white bg-[#b96743] font-bold' : 'text-[#d9e5e0] hover:text-white'}`}
            >
              PT
            </button>
            <button 
              onClick={() => setLanguage('EN')} 
              className={`px-2 py-0.5 transition-colors ${language === 'EN' ? 'text-white bg-[#b96743] font-bold' : 'text-[#d9e5e0] hover:text-white'}`}
            >
              EN
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Navbar - Direct 6-Item Hierarchy */}
      <div className="py-3 px-6 md:px-12 flex justify-between items-center">
        
        {/* Brand Logo with Master Brand Progression */}
        <MMCLogo variant="light" showDescriptor={false} />

        {/* Desktop Primary Navigation */}
        <nav className="hidden lg:flex items-center space-x-5 xl:space-x-7">
          {navLinks.map((link, idx) => {
            const active = isActive(link.to, link.exact);
            return (
              <Link
                key={idx}
                to={link.to}
                className={`text-xs font-bold uppercase tracking-wider transition-colors relative py-1.5 ${
                  active
                    ? 'text-[#b96743] font-extrabold'
                    : 'text-[#33424a] hover:text-[#b96743]'
                }`}
              >
                {link.name}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#b96743]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/contact"
            className="text-[#33424a] hover:text-[#17323b] border border-[#cfc4b4] hover:border-[#b96743] px-4 py-2 text-xs font-bold tracking-wider uppercase transition-all"
          >
            {getTranslation('CONTACTO', 'CONTATO', 'CONTACT')}
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-[#17323b] p-2 focus:outline-none hover:text-[#b96743] transition-colors"
          aria-label="Toggle Navigation"
        >
          {isOpen ? <X className="w-6 h-6 text-[#b96743]" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-[#0F172A] border-b border-slate-800 text-white overflow-hidden shadow-2xl"
          >
            <div className="px-6 py-6 space-y-3">
              {navLinks.map((link, idx) => {
                const active = isActive(link.to, link.exact);
                return (
                  <Link
                    key={idx}
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    className={`block py-2.5 text-sm font-bold uppercase tracking-wider border-b border-slate-800/80 transition-colors ${
                      active ? 'text-teal-400' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}

              <div className="pt-4 grid grid-cols-2 gap-3">
                <Link
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className="text-center block border border-slate-700 text-slate-200 py-2.5 rounded-xs text-xs font-bold uppercase tracking-wider hover:border-slate-500"
                >
                  {getTranslation('CONTACTO', 'CONTATO', 'CONTACT')}
                </Link>
                <Link
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className="text-center block bg-[#d8433e] hover:bg-[#202020] text-white py-2.5 rounded-xs text-xs font-extrabold uppercase tracking-wider shadow-sm"
                >
                  {getTranslation('ESCRÍBENOS', 'FALE CONOSCO', 'WRITE TO US')}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
