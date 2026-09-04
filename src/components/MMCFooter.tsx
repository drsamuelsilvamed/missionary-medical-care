import { Link } from 'react-router-dom';
import { Instagram, Youtube, LockKeyhole, Mail, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { MMCLogo } from './MMCLogo';

export function MMCFooter() {
  const { language } = useLanguage();
  const tr = (es: string, pt: string, en: string) => language === 'PT' ? pt : language === 'EN' ? en : es;
  return <footer className="mmc-platform-footer">
    <section className="platform-footer-contact"><div><p>{tr('CONTACTO INSTITUCIONAL', 'CONTATO INSTITUCIONAL', 'INSTITUTIONAL CONTACT')}</p><h2>{tr('Preparar también es cuidar.', 'Preparar também é cuidar.', 'Equipping is also care.')}</h2></div><Link to="/contact"><Mail size={18}/>{tr('Escribir a MMC', 'Escrever à MMC', 'Write to MMC')}</Link></section>
    <section className="platform-footer-grid"><div className="platform-footer-brand"><MMCLogo variant="light" showDescriptor={true}/><p>{tr('Plataforma cristiana internacional de educación y orientación en salud para misioneros, familias, iglesias y organizaciones.', 'Plataforma cristã internacional de educação e orientação em saúde para missionários, famílias, igrejas e organizações.', 'International Christian platform for health education and guidance for missionaries, families, churches, and organizations.')}</p><div className="platform-social"><a href="https://www.instagram.com/missionarymedicalcare/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={17}/></a><a href="https://www.youtube.com/@MISSIONARYMEDICALCARE" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Youtube size={17}/></a></div></div>
      <nav><p>{tr('MMC', 'MMC', 'MMC')}</p><Link to="/que-hacemos">{tr('Salud misionera', 'Saúde missionária', 'Missionary health')}</Link><Link to="/salud-digital">{tr('Salud Digital y Misión', 'Saúde Digital e Missão', 'Digital Health and Mission')}</Link><Link to="/academia">MMC Academia</Link><Link to="/volunteer">{tr('Participa', 'Participe', 'Get involved')}</Link></nav>
      <nav><p>{tr('INSTITUCIONAL', 'INSTITUCIONAL', 'INSTITUTIONAL')}</p><Link to="/about">{tr('Sobre MMC', 'Sobre a MMC', 'About MMC')}</Link><Link to="/academia">MMC Academia</Link><Link to="/contact">{tr('Contacto institucional', 'Contato institucional', 'Institutional contact')}</Link><Link to="/faq">FAQ</Link></nav>
      <div className="platform-footer-security"><div><LockKeyhole size={20}/><p>{tr('CUIDAR SIN EXPONER', 'CUIDAR SEM EXPOR', 'CARE WITHOUT EXPOSURE')}</p></div><span>{tr('Privacidad, confidencialidad y seguridad forman parte del cuidado institucional.', 'Privacidade, confidencialidade e segurança fazem parte do cuidado institucional.', 'Privacy, confidentiality, and safety are part of institutional care.')}</span><Link to="/legal#opsec"><ShieldCheck size={16}/>{tr('Conocer OPSEC', 'Conhecer OPSEC', 'Explore OPSEC')}</Link></div></section>
    <section className="platform-footer-legal"><span>© {new Date().getFullYear()} Missionary Medical Care</span><div><Link to="/legal#privacy">{tr('Privacidad', 'Privacidade', 'Privacy')}</Link><Link to="/legal#terms">{tr('Términos', 'Termos', 'Terms')}</Link><Link to="/legal#accessibility">{tr('Accesibilidad', 'Acessibilidade', 'Accessibility')}</Link></div></section>
  </footer>;
}
