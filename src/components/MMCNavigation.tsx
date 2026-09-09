import { useState } from 'react';
import { Menu, X, Instagram, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { MMCLogo } from './MMCLogo';
export function MMCNavigation() {
 const [open,setOpen]=useState(false); const {language,setLanguage}=useLanguage(); const t=(es:string,pt:string,en:string)=>language==='PT'?pt:language==='EN'?en:es;
 const links=[['MMC','/'],[t('SALUD MISIONERA','SAÚDE MISSIONÁRIA','MISSIONARY HEALTH'),'/que-hacemos'],[t('SALUD DIGITAL Y MISIÓN','SAÚDE DIGITAL E MISSÃO','DIGITAL HEALTH AND MISSION'),'/salud-digital'],['MMC ACADEMIA','/academia'],[t('PARTICIPA','PARTICIPE','GET INVOLVED'),'/volunteer']];
 return <header className="mmc-editorial-nav"><div className="mmc-editorial-nav-inner"><Link to="/" className="mmc-editorial-brand" aria-label="MMC Missionary Medical Care"><MMCLogo variant="light" showDescriptor={false}/></Link><nav className="mmc-editorial-links">{links.map(([name,to])=><Link key={to} to={to}>{name}</Link>)}<Link to="/contact">{t('CONTACTO','CONTATO','CONTACT')}</Link></nav><div className="mmc-editorial-tools"><a href="https://www.instagram.com/missionarymedicalcare/" aria-label="Instagram"><Instagram/></a><a href="https://www.youtube.com/@MISSIONARYMEDICALCARE" aria-label="YouTube"><Youtube/></a>{(['ES','PT','EN'] as const).map(l=><button key={l} onClick={()=>setLanguage(l)} className={language===l?'active':''}>{l}</button>)}<button className="mmc-editorial-menu" onClick={()=>setOpen(!open)} aria-label={t('Abrir navegación','Abrir navegação','Open navigation')}>{open?<X/>:<Menu/>}</button></div></div>{open&&<nav className="mmc-editorial-mobile">{links.map(([name,to])=><Link key={to} to={to} onClick={()=>setOpen(false)}>{name}</Link>)}<Link to="/contact" onClick={()=>setOpen(false)}>{t('CONTACTO','CONTATO','CONTACT')}</Link></nav>}</header>;
}
