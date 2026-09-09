import { Link } from 'react-router-dom';
import { BookOpen, Compass, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { MMCNavigation } from '../components/MMCNavigation';
import { MMCFooter } from '../components/MMCFooter';

export function MMCHomePage() {
  const { language } = useLanguage();
  const t = (es: string, pt: string, en: string) => language === 'PT' ? pt : language === 'EN' ? en : es;
  const pillars = [
    [Compass, '01', '/images/misioneros%20(4).jpg', t('ORIENTAR', 'ORIENTAR', 'GUIDE'), t('Información médica clara y responsable para los desafíos de salud del campo misionero.', 'Informação médica clara e responsável para os desafios de saúde no campo missionário.', 'Clear, responsible health information for mission-field challenges.')],
    [BookOpen, '02', '/images/logistica%20(4).jpg', t('CAPACITAR', 'CAPACITAR', 'EQUIP'), t('Cursos, videos, guías y materiales educativos para quienes sirven, envían y cuidan.', 'Cursos, vídeos, guias e materiais educativos para quem serve, envia e cuida.', 'Courses, videos, guides, and educational materials for those who serve, send, and care.')],
    [ShieldCheck, '03', '/images/misioneros%20(6).jpg', t('PREPARAR', 'PREPARAR', 'PREPARE'), t('Herramientas para prevenir riesgos, reconocer gravedad y buscar el cuidado adecuado.', 'Ferramentas para prevenir riscos, reconhecer gravidade e buscar o cuidado adequado.', 'Tools to prevent risks, recognize severity, and seek appropriate care.')],
  ] as const;
  const programmes = [
    ['MMC ACADEMIA', '/images/logistica%20(4).jpg', t('Medicina y Misión', 'Medicina e Missão', 'Medicine and Mission'), '/academia', t('EXPLORAR', 'EXPLORAR', 'EXPLORE')],
    [t('FORMACIÓN', 'FORMAÇÃO', 'EDUCATION'), '/images/misioneros%20(7).jpg', t('Emergencias en el Campo Misionero', 'Emergências no Campo Missionário', 'Mission Field Emergencies'), '/academy/curso-emergencias', t('VER SERIE', 'VER SÉRIE', 'VIEW SERIES')],
    [t('TECNOLOGÍA RESPONSABLE', 'TECNOLOGIA RESPONSÁVEL', 'RESPONSIBLE TECHNOLOGY'), '/images/logistica%20(5).jpg', t('Salud Digital y Misión', 'Saúde Digital e Missão', 'Digital Health and Mission'), '/salud-digital', t('CONOCER MÁS', 'SAIBA MAIS', 'LEARN MORE')],
  ] as const;
  const coverLanguage = language.toLowerCase();
  const academyHighlights = [
    [`/images/mmc-medicina-y-mision-${coverLanguage}.png`, '/academy/curso-01', t('Medicina y Misión', 'Medicina e Missão', 'Medicine and Mission')],
    [`/images/mmc-emergencias-campo-${coverLanguage}.png`, '/academy/curso-emergencias', t('Emergencias en el Campo Misionero', 'Emergências no Campo Missionário', 'Mission Field Emergencies')],
    ['/images/mmc-academia-hero.png', '/academia', 'MMC Academia'],
    [`/resources/mmc-academia/emergencias-ep02-cover-${coverLanguage}.png`, '/academy/curso-emergencias', t('¿Es realmente una emergencia?', 'É realmente uma emergência?', 'Is it really an emergency?')],
  ] as const;

  return <main className="mmc-redesign-home">
    <MMCNavigation />
    <section className="mmc-redesign-hero">
      <img src="/images/misioneros%20(7).jpg" alt={t('Familia misionera', 'Família missionária', 'Missionary family')} />
      <div className="mmc-redesign-hero-wash" />
      <div className="mmc-redesign-hero-content"><p>MISSIONARY MEDICAL CARE · MMC</p><h1>{t('SALUD Y PREPARACIÓN PARA QUIENES FUERON ENVIADOS.', 'SAÚDE E PREPARAÇÃO PARA QUEM FOI ENVIADO.', 'HEALTH AND PREPARATION FOR THOSE WHO WERE SENT.')}</h1><span>{t('Educación médica, orientación general en salud y recursos prácticos para misioneros, familias, iglesias y organizaciones.', 'Educação médica, orientação geral em saúde e recursos práticos para missionários, famílias, igrejas e organizações.', 'Medical education, general health guidance, and practical resources for missionaries, families, churches, and organizations.')}</span><div><Link to="/academia">{t('EXPLORAR MMC ACADEMIA', 'EXPLORAR MMC ACADEMIA', 'EXPLORE MMC ACADEMY')} <ArrowUpRight size={17} /></Link><Link to="/academy/curso-01">{t('VER CURSOS Y SERIES', 'VER CURSOS E SÉRIES', 'VIEW COURSES AND SERIES')}</Link></div></div>
    </section>
    <section className="mmc-academy-feature">
      <div className="mmc-academy-feature-covers">{academyHighlights.map(([image, to, title]) => <Link key={title} to={to} aria-label={title}><img src={image} alt="" /></Link>)}</div>
      <div className="mmc-academy-feature-copy"><p>MMC ACADEMIA</p><h2>{t('Cursos, series, videos, guías y materiales formativos.', 'Cursos, séries, vídeos, guias e materiais formativos.', 'Courses, series, videos, guides, and learning materials.')}</h2><span>{t('Para misioneros, familias, iglesias, organizaciones y profesionales de salud.', 'Para missionários, famílias, igrejas, organizações e profissionais de saúde.', 'For missionaries, families, churches, organizations, and health professionals.')}</span><Link to="/academia">{t('EXPLORAR MMC ACADEMIA', 'EXPLORAR MMC ACADEMIA', 'EXPLORE MMC ACADEMY')} <ArrowUpRight size={16} /></Link></div>
    </section>
    <section className="mmc-redesign-purpose"><div><p>{t('NUESTRO PROPÓSITO', 'NOSSO PROPÓSITO', 'OUR PURPOSE')}</p><h2>{t('Preparar también es cuidar.', 'Preparar também é cuidar.', 'Equipping is also care.')}</h2></div><div className="mmc-redesign-purpose-copy"><img src="/images/logistica%20(3).jpg" alt="" /><p>{t('La distancia, el aislamiento y el acceso limitado a servicios de salud exigen preparación. MMC produce contenidos educativos para prevenir problemas, reconocer señales de alarma y buscar el cuidado adecuado oportunamente.', 'Distância, isolamento e acesso limitado a serviços de saúde exigem preparação. A MMC produz conteúdos educativos para prevenir problemas, reconhecer sinais de alerta e buscar o cuidado adequado no momento oportuno.', 'Distance, isolation, and limited access to health services require preparation. MMC creates educational content to prevent problems, recognize warning signs, and seek appropriate care in time.')}</p></div></section>
    <section className="mmc-redesign-pillars"><header><p>{t('TRES PILARES', 'TRÊS PILARES', 'THREE PILLARS')}</p><h2>{t('Aprende. Prepárate. Actúa dentro de límites seguros.', 'Aprenda. Prepare-se. Aja dentro de limites seguros.', 'Learn. Prepare. Act within safe limits.')}</h2></header><div>{pillars.map(([Icon, number, photo, title, text]) => <article key={title}><img src={photo} alt="" /><div><span>{number}</span><Icon size={25} /><h3>{title}</h3><p>{text}</p></div></article>)}</div></section>
    <section className="mmc-redesign-programmes">{programmes.map(([eyebrow, photo, title, to, action], index) => <article key={to} className={`mmc-redesign-programme mmc-redesign-programme-${index + 1}`}><img src={photo} alt="" /><div><p>{eyebrow}</p><h2>{title}</h2><Link to={to}>{action} <ArrowUpRight size={16} /></Link></div></article>)}</section>
    <section className="mmc-redesign-safety"><ShieldCheck size={29} /><div><p>{t('RECORRIDO EDUCATIVO', 'PERCURSO EDUCATIVO', 'LEARNING PATH')}</p><h2>{t('Aprende → prepárate → reconoce riesgos → busca el cuidado adecuado.', 'Aprenda → prepare-se → reconheça riscos → busque o cuidado adequado.', 'Learn → prepare → recognize risks → seek appropriate care.')}</h2><span>{t('MMC no sustituye a los servicios de salud. Ayudamos a estar mejor preparados para utilizarlos de manera segura y oportuna.', 'A MMC não substitui os serviços de saúde. Ajudamos pessoas a estarem melhor preparadas para utilizá-los com segurança e no momento oportuno.', 'MMC does not replace health services. We help people prepare to use them safely and promptly.')}</span></div></section>
    <MMCFooter />
  </main>;
}
