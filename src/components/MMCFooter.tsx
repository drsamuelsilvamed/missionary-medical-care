import { Link } from 'react-router-dom';
import { Instagram, Youtube, LockKeyhole, Mail, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { MMCLogo } from './MMCLogo';

export function MMCFooter() {
  const { language } = useLanguage();
  const tr = (es: string, pt: string, en: string) => language === 'PT' ? pt : language === 'EN' ? en : es;
  return <footer className="mmc-platform-footer">
    <section className="platform-footer-contact"><div><p>{tr('CONTACTO INSTITUCIONAL', 'CONTATO INSTITUCIONAL', 'INSTITUTIONAL CONTACT')}</p><h2>{tr('Fortalezcamos el cuidado de quienes sirven.', 'Vamos fortalecer o cuidado de quem serve.', 'Let’s strengthen care for those who serve.')}</h2></div><Link to="/contact"><Mail size={18}/>{tr('Escribir a MMC', 'Escrever à MMC', 'Write to MMC')}</Link></section>
    <section className="platform-footer-grid"><div className="platform-footer-brand"><MMCLogo variant="light" showDescriptor={true}/><p>{tr('Red internacional cristiana de salud dedicada a sostener la salud, resiliencia y seguridad de misioneros, familias y equipos transculturales.', 'Rede internacional cristã de saúde dedicada a sustentar a saúde, resiliência e segurança de missionários, famílias e equipes transculturais.', 'International Christian health network supporting the health, resilience, and safety of missionaries, families, and cross-cultural teams.')}</p><div className="platform-social"><a href="https://www.instagram.com/missionarymedicalcare/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={17}/></a><a href="https://www.youtube.com/@MISSIONARYMEDICALCARE" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Youtube size={17}/></a></div></div>
      <nav><p>{tr('MMC', 'MMC', 'MMC')}</p><Link to="/care">{tr('Cuidado', 'Cuidado', 'Care')}</Link><Link to="/resources">{tr('Academia', 'Academia', 'Academy')}</Link><Link to="/network">{tr('Red', 'Rede', 'Network')}</Link><Link to="/research">{tr('Investigación', 'Pesquisa', 'Research')}</Link></nav>
      <nav><p>{tr('INSTITUCIONAL', 'INSTITUCIONAL', 'INSTITUTIONAL')}</p><Link to="/about">{tr('Sobre MMC', 'Sobre a MMC', 'About MMC')}</Link><Link to="/declaracion-de-fe">{tr('Declaración de fe', 'Declaração de fé', 'Statement of faith')}</Link><Link to="/resources">{tr('Recursos', 'Recursos', 'Resources')}</Link><Link to="/contact">{tr('Contacto', 'Contato', 'Contact')}</Link></nav>
      <div className="platform-footer-security"><div><LockKeyhole size={20}/><p>{tr('CUIDAR SIN EXPONER', 'CUIDAR SEM EXPOR', 'CARE WITHOUT EXPOSURE')}</p></div><span>{tr('Privacidad, confidencialidad y seguridad forman parte del cuidado institucional.', 'Privacidade, confidencialidade e segurança fazem parte do cuidado institucional.', 'Privacy, confidentiality, and safety are part of institutional care.')}</span><Link to="/legal#opsec"><ShieldCheck size={16}/>{tr('Conocer OPSEC', 'Conhecer OPSEC', 'Explore OPSEC')}</Link></div></section>
    <section className="platform-footer-legal"><span>© {new Date().getFullYear()} Missionary Medical Care</span><div><Link to="/legal#privacy">{tr('Privacidad', 'Privacidade', 'Privacy')}</Link><Link to="/legal#terms">{tr('Términos', 'Termos', 'Terms')}</Link><Link to="/legal#accessibility">{tr('Accesibilidad', 'Acessibilidade', 'Accessibility')}</Link></div></section>
  </footer>;
}
