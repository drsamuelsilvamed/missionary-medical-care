import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Youtube, Lock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { MMCLogo } from './MMCLogo';

export function MMCFooter() {
  const { language } = useLanguage();

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  return (
    <footer className="bg-[#0F172A] text-slate-300 font-sans border-t border-slate-800">
      
      {/* 1. Upper Core Banner: Cuidar sem expor / OPSEC & Purpose */}
      <div className="border-b border-slate-800 py-10 px-6 md:px-12 bg-[#080D1A]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-sm bg-[#1E293B] border border-teal-500/30 flex items-center justify-center text-[#0D9488] shrink-0">
              <Lock className="w-5 h-5 text-[#0D9488]" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#0D9488] block">
                {getTranslation('PRINCIPIO INSTITUCIONAL', 'PRINCÍPIO INSTITUCIONAL', 'INSTITUTIONAL PRINCIPLE')}
              </span>
              <span className="text-base md:text-lg font-heading font-extrabold text-white">
                {getTranslation('Cuidar sin exponer · Healthcare OPSEC & Privacidad', 'Cuidar sem expor · Healthcare OPSEC & Privacidade', 'Care without exposure · Healthcare OPSEC & Privacy')}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="px-5 py-2.5 bg-[#b96743] hover:bg-[#d07c57] text-white text-xs font-bold tracking-wider uppercase transition-all shadow-sm"
            >
              {getTranslation('CONTACTO INSTITUCIONAL', 'CONTATO INSTITUCIONAL', 'INSTITUTIONAL CONTACT')}
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Main Footer Grid */}
      <div className="max-w-6xl mx-auto py-16 px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        
        {/* Col 1 & 2: Master Brand Presentation */}
        <div className="lg:col-span-2 space-y-4">
          <MMCLogo variant="light" showDescriptor={true} />
          
          <p className="text-slate-400 text-xs md:text-sm leading-relaxed max-w-sm pt-2">
            {getTranslation(
              'Red internacional cristiana de salud dedicada a sustentar la salud, resiliencia y capacidad de servicio de quienes trabajan en contextos transculturales mediante medicina, educación, investigación y conexión segura.',
              'Rede internacional cristã de saúde dedicada a sustentar a saúde, resiliência e capacidade de serviço de quem atua em contextos transculturais por meio de medicina, educação, pesquisa e conexão segura.',
              'International Christian health network dedicated to sustaining the health, resilience, and service capacity of cross-cultural workers through medicine, education, research, and secure connection.'
            )}
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-3 pt-2">
            <a
              href="https://www.instagram.com/missionarymedicalcare/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-sm bg-[#1E293B] border border-slate-700/80 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#0D9488] transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://www.youtube.com/@MISSIONARYMEDICALCARE"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-sm bg-[#1E293B] border border-slate-700/80 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#0D9488] transition-colors"
              aria-label="YouTube"
            >
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Col 3: The 4 Expressions */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
            {getTranslation('EXPRESIONES MMC', 'EXPRESSÕES MMC', 'MMC EXPRESSIONS')}
          </h4>
          <ul className="space-y-2.5 text-xs">
            <li>
              <Link to="/care" className="text-slate-300 hover:text-white transition-colors font-medium">
                {getTranslation('MMC Cuidado', 'MMC Cuidado', 'MMC Care')}
              </Link>
            </li>
            <li>
              <Link to="/academy" className="text-slate-300 hover:text-white transition-colors font-medium">
                {getTranslation('MMC Academia', 'MMC Academia', 'MMC Academy')}
              </Link>
            </li>
            <li>
              <Link to="/network" className="text-slate-300 hover:text-white transition-colors font-medium">
                {getTranslation('MMC Red', 'MMC Rede', 'MMC Network')}
              </Link>
            </li>
            <li>
              <Link to="/research" className="text-slate-300 hover:text-white transition-colors font-medium">
                {getTranslation('MMC Investigación', 'MMC Pesquisa', 'MMC Research')}
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4: Institutional / About */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
            {getTranslation('INSTITUCIONAL', 'INSTITUCIONAL', 'INSTITUTIONAL')}
          </h4>
          <ul className="space-y-2.5 text-xs">
            <li>
              <Link to="/about" className="text-slate-300 hover:text-white transition-colors">
                {getTranslation('Sobre MMC', 'Sobre a MMC', 'About MMC')}
              </Link>
            </li>
            <li>
              <Link to="/declaracion-de-fe" className="text-slate-300 hover:text-white transition-colors">
                {getTranslation('Declaración de Fe', 'Declaração de Fé', 'Statement of Faith')}
              </Link>
            </li>
            <li>
              <Link to="/history" className="text-slate-300 hover:text-white transition-colors">
                {getTranslation('Nuestra Historia', 'Nossa História', 'Our History')}
              </Link>
            </li>
            <li>
              <Link to="/transparency" className="text-slate-300 hover:text-white transition-colors">
                {getTranslation('Transparencia', 'Transparência', 'Transparency')}
              </Link>
            </li>
            <li>
              <Link to="/board" className="text-slate-300 hover:text-white transition-colors">
                {getTranslation('Directorio Institucional', 'Diretoria Institucional', 'Board of Directors')}
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 5: Security & Contact */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
            {getTranslation('CONTACTO Y SEGURIDAD', 'CONTATO E SEGURANÇA', 'CONTACT & OPSEC')}
          </h4>
          <ul className="space-y-2.5 text-xs">
            <li>
              <Link to="/contact" className="text-slate-300 hover:text-white transition-colors">
                {getTranslation('Contacto Directo', 'Contato Direto', 'Direct Contact')}
              </Link>
            </li>
            <li>
              <Link to="/faq" className="text-slate-300 hover:text-white transition-colors">
                {getTranslation('Preguntas Frecuentes', 'Perguntas Frequentes', 'FAQ')}
              </Link>
            </li>
            <li>
              <span className="text-slate-400 block text-[11px] leading-relaxed pt-1">
                {getTranslation(
                  'Comunicaciones médicas y datos operativos procesados bajo estricta confidencialidad.',
                  'Comunicações médicas e dados operacionais processados sob estrita confidencialidade.',
                  'Medical communications and operational data processed under strict confidentiality.'
                )}
              </span>
            </li>
          </ul>
        </div>

      </div>

      {/* 3. Bottom Legal Bar */}
      <div className="border-t border-slate-800/80 py-6 px-6 md:px-12 text-center text-[11px] text-slate-400 bg-[#080D1A] space-y-3">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p>
            © {new Date().getFullYear()} Missionary Medical Care (MMC). {getTranslation('Todos los derechos reservados.', 'Todos os direitos reservados.', 'All rights reserved.')}
          </p>

          {/* Legal Nav Links */}
          <nav
            aria-label="Legal"
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] text-slate-400"
          >
            <Link to="/legal#legal-notice" className="hover:text-teal-300 transition-colors">
              {getTranslation('Aviso Legal', 'Aviso Legal', 'Legal Notice')}
            </Link>
            <Link to="/legal#privacy" className="hover:text-teal-300 transition-colors">
              {getTranslation('Privacidad', 'Privacidade', 'Privacy')}
            </Link>
            <Link to="/legal#cookies" className="hover:text-teal-300 transition-colors">
              {getTranslation('Cookies', 'Cookies', 'Cookies')}
            </Link>
            <Link to="/legal#terms" className="hover:text-teal-300 transition-colors">
              {getTranslation('Términos de Uso', 'Termos de Uso', 'Terms')}
            </Link>
            <Link to="/legal#medical-disclaimer" className="hover:text-teal-300 transition-colors">
              {getTranslation('Medical Disclaimer', 'Aviso Médico', 'Medical Disclaimer')}
            </Link>
            <Link to="/legal#ai" className="hover:text-teal-300 transition-colors">
              {getTranslation('IA', 'IA', 'AI')}
            </Link>
            <Link to="/legal#opsec" className="hover:text-teal-300 transition-colors">
              Healthcare OPSEC
            </Link>
            <Link to="/legal#accessibility" className="hover:text-teal-300 transition-colors">
              {getTranslation('Accesibilidad', 'Acessibilidade', 'Accessibility')}
            </Link>
          </nav>
        </div>

        <div className="max-w-6xl mx-auto border-t border-slate-800/50 pt-2.5 text-center text-[10px] text-slate-400 font-sans">
          <p>
            {getTranslation(
              'Aviso: El contenido público tiene finalidad institucional, educativa e informativa y no sustituye una evaluación médica profesional.',
              'Aviso: O conteúdo público tem finalidade institucional, educativa e informativa e não substitui uma avaliação médica profissional.',
              'Notice: Public content is for institutional, educational, and informational purposes and does not substitute professional medical evaluation.'
            )}
          </p>
        </div>
      </div>

    </footer>
  );
}
