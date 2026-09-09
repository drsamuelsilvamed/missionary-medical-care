import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { MMCLogo } from './MMCLogo';

export function MMCNavigation() {
  const [open, setOpen] = useState(false); const trigger = useRef<HTMLButtonElement>(null);
  const { language, setLanguage } = useLanguage(); const t = (es: string, pt: string, en: string) => language === 'PT' ? pt : language === 'EN' ? en : es;
  const links = [['MMC', '/'], [t('Salud Misionera', 'Saúde Missionária', 'Missionary Health'), '/que-hacemos'], [t('Salud Digital y Misión', 'Saúde Digital e Missão', 'Digital Health and Mission'), '/salud-digital'], ['MMC Academia', '/academia'], [t('Participa', 'Participe', 'Get involved'), '/volunteer'], [t('Contacto', 'Contato', 'Contact'), '/contact']];
  useEffect(() => { const close = (event: KeyboardEvent) => { if (event.key === 'Escape' && open) { setOpen(false); trigger.current?.focus(); } }; window.addEventListener('keydown', close); return () => window.removeEventListener('keydown', close); }, [open]);
  return <header className="mmc-site-header"><div className="mmc-site-header__bar"><Link to="/" className="mmc-site-header__brand" aria-label="Missionary Medical Care"><MMCLogo variant="light" showDescriptor={false} /></Link><div className="mmc-site-header__tools"><div aria-label={t('Idioma', 'Idioma', 'Language')}>{(['ES', 'PT', 'EN'] as const).map(item => <button key={item} type="button" aria-pressed={language === item} onClick={() => setLanguage(item)}>{item}</button>)}</div><button ref={trigger} type="button" aria-expanded={open} aria-controls="mmc-site-navigation" onClick={() => setOpen(value => !value)} aria-label={t(open ? 'Cerrar menú' : 'Abrir menú', open ? 'Fechar menu' : 'Abrir menu', open ? 'Close menu' : 'Open menu')}>{open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</button></div></div>{open && <nav id="mmc-site-navigation" className="mmc-site-header__menu" aria-label={t('Navegación principal', 'Navegação principal', 'Primary navigation')}>{links.map(([label, to]) => <Link key={to} to={to} onClick={() => setOpen(false)}>{label}</Link>)}</nav>}</header>;
}
