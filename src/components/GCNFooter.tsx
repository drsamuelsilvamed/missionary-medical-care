import { Link } from 'react-router-dom';
import { Instagram, Mail, Youtube } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function GCNFooter() {
  const { language } = useLanguage();

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  return (
    <footer className="bg-[#0F172A] text-slate-300 pt-20 pb-12 px-6 md:px-12 relative overflow-hidden border-t border-slate-800 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-slate-800">
        
        {/* Col 1: Brand / Identity */}
        <div className="lg:col-span-1 space-y-6">
          <div className="flex flex-col">
            <Link to="/">
              <img 
                src="/3-removebg-preview.png" 
                alt="Missionary Medical Care Logo" 
                className="h-20 md:h-24 lg:h-28 object-contain self-start" 
              />
            </Link>
          </div>
          <p className="text-slate-400 text-sm font-normal leading-relaxed max-w-sm">
            {getTranslation(
              'Red cristiana internacional que integra medicina, misión y servicio para cuidar a quienes fueron enviados.',
              'Rede cristã internacional que integra medicina, missão e serviço para cuidar de quem foi enviado.',
              'International Christian network integrating medicine, mission, and service to care for those who were sent.'
            )}
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a href="https://www.instagram.com/missionarymedicalcare/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 border border-slate-700 bg-[#1E293B] rounded-xs flex items-center justify-center text-slate-300 hover:text-white hover:border-[#0D9488] transition-all" aria-label="Instagram">
              <Instagram size={16} />
            </a>
            <a href="https://www.youtube.com/@MISSIONARYMEDICALCARE" target="_blank" rel="noopener noreferrer" className="w-9 h-9 border border-slate-700 bg-[#1E293B] rounded-xs flex items-center justify-center text-slate-300 hover:text-white hover:border-[#0D9488] transition-all" aria-label="YouTube">
              <Youtube size={16} />
            </a>
            <a href="mailto:missionarymedicalcare@gmail.com" className="w-9 h-9 border border-slate-700 bg-[#1E293B] rounded-xs flex items-center justify-center text-slate-300 hover:text-white hover:border-[#0D9488] transition-all" aria-label="Email">
              <Mail size={16} />
            </a>
          </div>
        </div>

        {/* Col 2: MMC */}
        <div className="space-y-4">
          <h4 className="font-heading font-bold text-base text-[#0D9488] uppercase tracking-wider">MMC</h4>
          <ul className="space-y-2.5 text-xs text-slate-300">
            <li><Link to="/about" className="hover:text-white transition-colors">{getTranslation('Acerca de', 'Sobre', 'About')}</Link></li>
            <li><Link to="/history" className="hover:text-white transition-colors">{getTranslation('Nuestra historia', 'Nossa história', 'Our History')}</Link></li>
            <li><Link to="/declaracion-de-fe" className="hover:text-white transition-colors">{getTranslation('Nuestra fe', 'Nossa fé', 'Our Faith')}</Link></li>
            <li><Link to="/transparency" className="hover:text-white transition-colors">{getTranslation('Transparencia', 'Transparência', 'Transparency')}</Link></li>
          </ul>
        </div>

        {/* Col 3: Qué Hacemos */}
        <div className="space-y-4">
          <h4 className="font-heading font-bold text-base text-[#0D9488] uppercase tracking-wider">{getTranslation('QUÉ HACEMOS', 'O QUE FAZEMOS', 'WHAT WE DO')}</h4>
          <ul className="space-y-2.5 text-xs text-slate-300">
            <li><Link to="/what-we-do" className="hover:text-white transition-colors">{getTranslation('Salud misionera', 'Saúde missionária', 'Missionary Health')}</Link></li>
            <li><Link to="/telemedicine" className="hover:text-white transition-colors">{getTranslation('Telemedicina', 'Telemedicina', 'Telemedicine')}</Link></li>
            <li><Link to="/community-health" className="hover:text-white transition-colors">{getTranslation('Red de cuidado', 'Rede de cuidado', 'Care Network')}</Link></li>
          </ul>
        </div>

        {/* Col 4: Participa */}
        <div className="space-y-4">
          <h4 className="font-heading font-bold text-base text-[#0D9488] uppercase tracking-wider">{getTranslation('PARTICIPA', 'PARTICIPE', 'GET INVOLVED')}</h4>
          <ul className="space-y-2.5 text-xs text-slate-300">
            <li><Link to="/donate" className="hover:text-white transition-colors">{getTranslation('Donar', 'Doar', 'Donate')}</Link></li>
            <li><Link to="/volunteer" className="hover:text-white transition-colors">{getTranslation('Voluntariado', 'Voluntariado', 'Volunteer')}</Link></li>
            <li><Link to="/church-engagement" className="hover:text-white transition-colors">{getTranslation('Iglesias', 'Igrejas', 'Churches')}</Link></li>
          </ul>
        </div>

        {/* Col 5: Contacto */}
        <div className="space-y-4">
          <h4 className="font-heading font-bold text-base text-[#0D9488] uppercase tracking-wider">{getTranslation('CONTACTO', 'CONTATO', 'CONTACT')}</h4>
          <ul className="space-y-2.5 text-xs text-slate-300">
            <li>
              <a href="https://wa.me/59162439185" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors font-semibold text-teal-300">
                WhatsApp (+591 62439185)
              </a>
            </li>
            <li>
              <a href="mailto:missionarymedicalcare@gmail.com" className="hover:text-teal-300 transition-colors break-all">
                missionarymedicalcare@gmail.com
              </a>
            </li>
            <li><Link to="/faq" className="hover:text-white transition-colors pt-1 block">{getTranslation('Preguntas frecuentes', 'Perguntas frequentes', 'FAQ')}</Link></li>
          </ul>
        </div>

      </div>

      {/* Copyright Bar */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-400 font-medium uppercase tracking-widest gap-4 bg-[#080D1A] px-6 py-4 rounded-xs mt-6">
        <p>&copy; {new Date().getFullYear()} Missionary Medical Care. {getTranslation('Todos los derechos reservados.', 'Todos os direitos reservados.', 'All rights reserved.')}</p>
        <p className="flex items-center gap-2 text-slate-400">
          {getTranslation('BUILT FROM SERVICE. GUIDED BY CONVICTION.', 'CONSTRUÍDA NO SERVIÇO. GUIADA PELA CONVICÇÃO.', 'BUILT FROM SERVICE. GUIDED BY CONVICTION.')}
        </p>
      </div>
    </footer>
  );
}
