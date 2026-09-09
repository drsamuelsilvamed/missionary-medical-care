import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { MMCLogo } from './MMCLogo';

export function MMCFooter() {
  const { language } = useLanguage(); const t = (es: string, pt: string, en: string) => language === 'PT' ? pt : language === 'EN' ? en : es;
  return <footer className="mmc-site-footer"><div className="mmc-site-footer__grid"><div><MMCLogo variant="light" showDescriptor={false} /><p>{t('Plataforma cristiana internacional de educación, preparación y orientación general en salud.', 'Plataforma cristã internacional de educação, preparação e orientação geral em saúde.', 'International Christian platform for general health education, preparation, and guidance.')}</p></div><div><strong>{t('Cuidar sin Exponer', 'Cuidar sem Expor', 'Care without Exposure')}</strong><span>{t('Privacidad, confidencialidad y seguridad forman parte del cuidado.', 'Privacidade, confidencialidade e segurança fazem parte do cuidado.', 'Privacy, confidentiality, and security are part of care.')}</span><Link to="/legal#opsec">OPSEC <ArrowRight size={15} /></Link></div><div><strong>{t('Contacto institucional', 'Contato institucional', 'Institutional contact')}</strong><Link to="/contact">{t('Escribir a MMC', 'Escrever para MMC', 'Write to MMC')} <ArrowRight size={15} /></Link><nav><Link to="/legal#privacy">{t('Privacidad', 'Privacidade', 'Privacy')}</Link><Link to="/legal#terms">{t('Términos', 'Termos', 'Terms')}</Link><Link to="/legal#accessibility">{t('Accesibilidad', 'Acessibilidade', 'Accessibility')}</Link></nav></div></div></footer>;
}
