import { useState } from 'react';
import { Menu, X, Globe, Instagram, Youtube, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Link } from 'react-router-dom';

export function GCNNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);
  const { language, setLanguage } = useLanguage();

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  const pillars = [
    {
      title: 'MMC',
      items: [
        { label: getTranslation('Acerca de', 'Sobre', 'About'), to: '/about' },
        { label: getTranslation('Nuestra historia', 'Nossa história', 'Our History'), to: '/history' },
        { label: getTranslation('Nuestra fe', 'Nossa fé', 'Our Faith'), to: '/declaracion-de-fe' },
        { label: getTranslation('Transparencia', 'Transparência', 'Transparency'), to: '/transparency' },
      ]
    },
    {
      title: getTranslation('QUÉ HACEMOS', 'O QUE FAZEMOS', 'WHAT WE DO'),
      items: [
        { label: getTranslation('Salud misionera', 'Saúde missionária', 'Missionary Health'), to: '/what-we-do' },
        { label: getTranslation('Telemedicina', 'Telemedicina', 'Telemedicine'), to: '/telemedicine' },
        { label: getTranslation('Red de cuidado', 'Rede de cuidado', 'Care Network'), to: '/community-health' },
      ]
    },
    {
      title: getTranslation('PARTICIPA', 'PARTICIPE', 'GET INVOLVED'),
      items: [
        { label: getTranslation('Donar', 'Doar', 'Donate'), to: '/donate' },
        { label: getTranslation('Voluntariado', 'Voluntariado', 'Volunteer'), to: '/volunteer' },
        { label: getTranslation('Iglesias', 'Igrejas', 'Churches'), to: '/church-engagement' },
      ]
    },
    {
      title: getTranslation('RECURSOS', 'RECURSOS', 'RESOURCES'),
      items: [
        { label: getTranslation('Para misioneros', 'Para missionários', 'For Missionaries'), to: '/resources' },
        { label: getTranslation('Para iglesias', 'Para igrejas', 'For Churches'), to: '/resources' },
        { label: getTranslation('Para profesionales', 'Para profissionais', 'For Professionals'), to: '/resources' },
        { label: getTranslation('Para agencias', 'Para agências', 'For Agencies'), to: '/resources' },
        { label: getTranslation('Para familias', 'Para famílias', 'For Families'), to: '/resources' },
      ]
    }
  ];

  const toggleAccordion = (index: number) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  return (
    <header className="w-full z-50 fixed top-0 left-0 font-sans shadow-md bg-[#0F172A]/95 backdrop-blur-md border-b border-slate-800">
      
      {/* Top Bar - Ultra Slim */}
      <div className="bg-[#080D1A] text-white text-[10px] uppercase tracking-widest py-1.5 px-6 md:px-12 flex justify-between items-center border-b border-slate-800">
        <div className="flex items-center gap-6 text-slate-400">
          <span className="hidden sm:inline-flex items-center gap-2">
            <Globe className="w-3.5 h-3.5 text-[#0D9488]" />
            {getTranslation('RED INTERNACIONAL CRISTIANA DE SALUD', 'REDE INTERNACIONAL CRISTÃ DE SAÚDE', 'INTERNATIONAL CHRISTIAN MEDICAL NETWORK')}
          </span>
        </div>
        
        {/* Language Switcher & Social Links */}
        <div className="flex items-center gap-3">
          <a 
            href="https://www.instagram.com/missionarymedicalcare/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-flex items-center text-slate-400 hover:text-teal-400 transition-colors"
            aria-label="Instagram"
          >
            <Instagram className="w-3.5 h-3.5" />
          </a>
          <a 
            href="https://www.youtube.com/@MISSIONARYMEDICALCARE" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-flex items-center text-slate-400 hover:text-teal-400 transition-colors"
            aria-label="YouTube"
          >
            <Youtube className="w-3.5 h-3.5" />
          </a>
          <div className="w-px h-3 bg-slate-800"></div>
          <div className="flex items-center gap-1.5 text-[11px] font-semibold">
            <button 
              onClick={() => setLanguage('ES')} 
              className={`px-2 py-0.5 rounded-xs transition-colors ${language === 'ES' ? 'text-white bg-[#0D9488] font-bold' : 'text-slate-400 hover:text-white'}`}
            >
              ES
            </button>
            <button 
              onClick={() => setLanguage('PT')} 
              className={`px-2 py-0.5 rounded-xs transition-colors ${language === 'PT' ? 'text-white bg-[#0D9488] font-bold' : 'text-slate-400 hover:text-white'}`}
            >
              PT
            </button>
            <button 
              onClick={() => setLanguage('EN')} 
              className={`px-2 py-0.5 rounded-xs transition-colors ${language === 'EN' ? 'text-white bg-[#0D9488] font-bold' : 'text-slate-400 hover:text-white'}`}
            >
              EN
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="py-3 px-6 md:px-12 flex justify-between items-center">
        <Link to="/" className="flex items-center shrink-0 mr-6">
          <img
            src="/3-removebg-preview.png"
            alt="Missionary Medical Care Logo"
            className="h-10 md:h-12 w-auto object-contain transition-all"
          />
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden xl:flex items-center space-x-7 flex-1 justify-center">
          <Link
            to="/"
            className="text-slate-300 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors"
          >
            {getTranslation('INICIO', 'INÍCIO', 'HOME')}
          </Link>

          {pillars.map((pillar, idx) => (
            <div key={idx} className="relative group py-1">
              <button className="flex items-center space-x-1 text-slate-300 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors">
                <span>{pillar.title}</span>
                <ChevronDown className="w-3 h-3 opacity-70 group-hover:rotate-180 transition-transform duration-200" />
              </button>

              {/* Dropdown Menu */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 translate-y-1 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 z-50 min-w-[190px]">
                <div className="bg-[#0F172A] border border-slate-700 shadow-xl py-2 rounded-sm">
                  {pillar.items.map((item, itemIdx) => (
                    <Link
                      key={itemIdx}
                      to={item.to}
                      className="block px-5 py-2 text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* CONTACTO Direct Link */}
          <Link
            to="/contact"
            className="text-slate-300 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors"
          >
            {getTranslation('CONTACTO', 'CONTATO', 'CONTACT')}
          </Link>
        </nav>

        {/* DONAR Button */}
        <div className="hidden xl:flex items-center shrink-0">
          <Link
            to="/donate"
            className="bg-[#0D9488] hover:bg-teal-600 text-white px-5 py-2 rounded-xs text-xs font-bold tracking-widest uppercase transition-all shadow-xs"
          >
            {getTranslation('DONAR', 'DOAR', 'DONATE')}
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="xl:hidden text-white p-1 focus:outline-none z-50 hover:text-teal-400 transition-colors"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6 text-teal-400" /> : <Menu className="w-6 h-6" />}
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
            className="xl:hidden bg-[#0F172A] border-b border-slate-800 text-white overflow-hidden shadow-2xl"
          >
            <div className="px-6 py-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <Link
                to="/"
                onClick={() => setIsOpen(false)}
                className="block py-2 text-sm font-bold uppercase tracking-wider text-white hover:text-teal-400 border-b border-slate-800"
              >
                {getTranslation('INICIO', 'INÍCIO', 'HOME')}
              </Link>

              {pillars.map((pillar, idx) => (
                <div key={idx} className="border-b border-slate-800 pb-3">
                  <button
                    onClick={() => toggleAccordion(idx)}
                    className="w-full flex justify-between items-center text-left py-1 text-sm font-bold uppercase tracking-wider text-teal-400"
                  >
                    <span>{pillar.title}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${openAccordion === idx ? 'rotate-180 text-teal-400' : 'text-slate-400'}`} />
                  </button>
                  <AnimatePresence>
                    {openAccordion === idx && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="pl-3 pt-2 space-y-1.5"
                      >
                        {pillar.items.map((item, itemIdx) => (
                          <Link
                            key={itemIdx}
                            to={item.to}
                            onClick={() => setIsOpen(false)}
                            className="block py-1.5 text-xs text-slate-300 hover:text-white uppercase tracking-wider"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              <div className="border-b border-slate-800 pb-3">
                <Link
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className="block py-1.5 text-sm font-bold uppercase tracking-wider text-white hover:text-teal-400"
                >
                  {getTranslation('CONTACTO', 'CONTATO', 'CONTACT')}
                </Link>
              </div>

              <div className="pt-2">
                <Link
                  to="/donate"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center block bg-[#0D9488] hover:bg-teal-600 text-white py-2.5 rounded-xs text-xs font-bold uppercase tracking-widest"
                >
                  {getTranslation('DONAR', 'DOAR', 'DONATE')}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
