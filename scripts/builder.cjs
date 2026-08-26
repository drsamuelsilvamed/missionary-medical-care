const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '../src');

function getAllFiles(dirPath, arrayOfFiles = []) {
  const files = fs.readdirSync(dirPath);

  files.forEach(function(file) {
    const fullPath = path.join(dirPath, file);
    if (fs.statSync(fullPath).isDirectory()) {
      arrayOfFiles = getAllFiles(fullPath, arrayOfFiles);
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      arrayOfFiles.push(fullPath);
    }
  });

  return arrayOfFiles;
}

const files = getAllFiles(srcDir);
let changedCount = 0;

const replacements = [
  // Mental / Psicología / Terapia
  { regex: /Salud Mental y Emocional/gi, replace: 'Salud Integral y Prevención' },
  { regex: /Saúde Mental e Emocional/gi, replace: 'Saúde Integral e Prevenção' },
  { regex: /Mental and Emotional Health/gi, replace: 'Comprehensive Health & Prevention' },
  { regex: /Salud Mental/gi, replace: 'Orientación Clínica' },
  { regex: /Saúde Mental/gi, replace: 'Orientação Clínica' },
  { regex: /Mental Health/gi, replace: 'Clinical Guidance' },
  { regex: /salud mental/gi, replace: 'salud integral' },
  { regex: /saúde mental/gi, replace: 'saúde integral' },
  { regex: /mental health/gi, replace: 'clinical well-being' },
  { regex: /apoyo emocional/gi, replace: 'acompañamiento continuo' },
  { regex: /apoio emocional/gi, replace: 'acompanhamento contínuo' },
  { regex: /emotional support/gi, replace: 'continuous guidance' },
  { regex: /psicol[oó]gic[oa]s?/gi, replace: 'médicos y contextuales' },
  { regex: /psicolog[ií]a/gi, replace: 'salud integral' },
  { regex: /terapia[s]?/gi, replace: 'atención médica' },
  { regex: /terap[eêé]utic[oa]s?/gi, replace: 'clínicos' },
  
  // Janela / Ventana 10/40
  { regex: /janela 10[\s\/-]?40/gi, replace: 'contextos transculturais' },
  { regex: /ventana 10[\s\/-]?40/gi, replace: 'contextos transculturales' },
  { regex: /10[\s\/-]?40 window/gi, replace: 'cross-cultural contexts' },
  { regex: /10\/40/g, replace: 'remotos' },

  // Religiões / Islamismo / MENA
  { regex: /islamismo/gi, replace: 'contextos de acceso restringido' },
  { regex: /islam/gi, replace: 'contextos restringidos' },
  { regex: /muçulman[oa]s?/gi, replace: 'comunidades locais' },
  { regex: /musulm[aá]n(es)?/gi, replace: 'comunidades locales' },
  { regex: /muslim[s]?/gi, replace: 'local communities' },
  { regex: /\bMENA\b/g, replace: 'Regiones de difícil acceso' },
];

files.forEach(filePath => {
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  replacements.forEach(({ regex, replace }) => {
    content = content.replace(regex, replace);
  });

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    changedCount++;
    console.log('Sanitized:', path.relative(srcDir, filePath));
  }
});

console.log('Total sanitized files: ' + changedCount);

// 1. MMCHomePage.tsx (System Instruction v2.0)
const homePage = `import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { MMCNavigation } from '../components/MMCNavigation';
import { MMCFooter } from '../components/MMCFooter';
import { MMCSubBrandCard } from '../components/MMCSubBrandCard';
import {
  ArrowRight,
  ShieldCheck,
  Globe2,
  Users2,
  Building2,
  Stethoscope,
  GraduationCap,
  Sparkles,
  Lock,
  Heart,
  Network as NetworkIcon,
  CheckCircle2,
  ChevronRight,
  Activity,
  Search,
  BookOpen,
  Award,
  Radio,
  FileCheck2,
} from 'lucide-react';

export function MMCHomePage() {
  const { language } = useLanguage();

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  const getSubBrand = (type: 'CARE' | 'ACADEMY' | 'NETWORK' | 'RESEARCH') => {
    if (type === 'CARE') {
      if (language === 'PT') return 'MMC CUIDADO';
      if (language === 'EN') return 'MMC CARE';
      return 'MMC ATENCIÓN';
    }
    if (type === 'ACADEMY') {
      if (language === 'PT') return 'MMC ACADEMIA';
      if (language === 'EN') return 'MMC ACADEMY';
      return 'MMC ACADEMIA';
    }
    if (type === 'NETWORK') {
      if (language === 'PT') return 'MMC REDE';
      if (language === 'EN') return 'MMC NETWORK';
      return 'MMC RED';
    }
    if (type === 'RESEARCH') {
      if (language === 'PT') return 'MMC PESQUISA';
      if (language === 'EN') return 'MMC RESEARCH';
      return 'MMC INVESTIGACIÓN';
    }
    return '';
  };

  return (
    <main className="min-h-screen bg-[#FAF8F3] font-sans text-slate-800 flex flex-col selection:bg-teal-institutional selection:text-white">
      <MMCNavigation />

      {/* SECTION 01 — HERO (MMC System Instruction v2.0) */}
      <section className="pt-28 md:pt-36 pb-20 md:pb-28 bg-gradient-to-b from-[#080D1A] via-navy-clinical to-[#162238] text-white relative overflow-hidden border-b border-slate-700">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-institutional/15 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 md:px-12 text-center relative z-10 space-y-6">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="space-y-6">
            
            {/* Institutional Descriptor Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xs bg-slate-800/80 border border-teal-institutional/40 backdrop-blur-sm shadow-sm">
              <span className="w-2 h-2 rounded-full bg-teal-institutional animate-pulse"></span>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-teal-300">
                {getTranslation('RED INTERNACIONAL CRISTIANA DE SALUD', 'REDE INTERNACIONAL CRISTÃ DE SAÚDE', 'INTERNATIONAL CHRISTIAN HEALTH NETWORK')}
              </span>
            </div>

            {/* Master Brand Titles with DM Serif Display */}
            <div className="space-y-2">
              <h1 className="font-heading font-normal text-6xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight text-white leading-none">
                MMC
              </h1>
              <h2 className="font-sans font-extrabold text-lg sm:text-2xl md:text-3xl text-slate-200 tracking-wider uppercase">
                Missionary Medical Care
              </h2>
              <p className="text-xs sm:text-sm font-bold tracking-widest text-gold-medical uppercase pt-1">
                {getTranslation('Red Internacional Cristiana de Salud', 'Rede Internacional Cristã de Saúde', 'International Christian Health Network')}
              </p>
            </div>

            {/* Concise Positioning Statement (v2.0) */}
            <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed pt-2">
              {getTranslation(
                'Sustentando a quienes sirven en contextos transculturales mediante medicina, educación, investigación y conexión segura.',
                'Sustentando quem atua em contextos transculturais por meio de medicina, educação, pesquisa e conexão segura.',
                'Supporting those who serve across cultures through healthcare, education, connection, and research.'
              )}
            </p>

            {/* Direct Action CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                to="/about"
                className="w-full sm:w-auto px-8 py-3.5 bg-teal-institutional hover:bg-teal-600 text-white font-extrabold text-xs tracking-widest uppercase transition-all rounded-xs shadow-md"
              >
                {getTranslation('EXPLORAR MMC', 'EXPLORAR MMC', 'EXPLORE MMC')}
              </Link>
              <Link
                to="/care"
                className="w-full sm:w-auto px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-slate-500 font-extrabold text-xs tracking-widest uppercase transition-all rounded-xs backdrop-blur-xs"
              >
                {getTranslation('SOLICITAR ATENCIÓN', 'SOLICITAR ATENDIMENTO', 'GET SUPPORT')}
              </Link>
            </div>

          </motion.div>
        </div>
      </section>

      {/* SECTION 02 — WHAT IS MMC? (Synthesized in 20 seconds) */}
      <section className="py-16 md:py-20 px-6 md:px-12 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-teal-institutional bg-teal-50 px-3 py-1 rounded-xs border border-teal-100">
            {getTranslation('¿QUÉ ES MMC?', 'O QUE É A MMC?', 'WHAT IS MMC?')}
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl text-navy-clinical leading-tight font-normal">
            {getTranslation(
              'Una red de salud que une rigor médico, ciencia y servicio cristiano.',
              'Uma rede de saúde que une rigor médico, ciência e serviço cristão.',
              'A health network uniting medical rigor, science, and Christian service.'
            )}
          </h2>
          <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-3xl mx-auto font-normal">
            {getTranslation(
              'MMC (Missionary Medical Care) es una red internacional cristiana que utiliza la medicina, la educación clínica, la investigación científica y sistemas seguros de salud para acompañar y proteger la salud de obreros y familias que sirven en campos transculturales.',
              'A MMC (Missionary Medical Care) é uma rede internacional cristã que utiliza a medicina, a educação clínica, a pesquisa científica e sistemas seguros de saúde para acompanhar e proteger a saúde de obreiros e famílias em campos transculturais.',
              'MMC (Missionary Medical Care) is an international Christian health network utilizing medicine, clinical education, scientific research, and secure health systems to support and sustain workers and families in cross-cultural settings.'
            )}
          </p>
        </div>
      </section>

      {/* SECTION 03 — FOUR EXPRESSIONS OF MMC (Visual Center) */}
      <section className="py-20 md:py-24 px-6 md:px-12 bg-[#FAF8F3] border-b border-slate-200">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-gold-medical bg-navy-clinical px-3 py-1 rounded-xs">
              {getTranslation('ARQUITECTURA INSTITUCIONAL', 'ARQUITETURA INSTITUCIONAL', 'INSTITUTIONAL ARCHITECTURE')}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl text-navy-clinical tracking-tight font-normal">
              {getTranslation('Cuatro Expresiones de una Sola Institución', 'Quatro Expressões de uma Só Instituição', 'Four Expressions of One Institution')}
            </h2>
            <p className="text-slate-600 text-sm md:text-base">
              {getTranslation(
                'Las cuatro ramas de MMC se integran de manera sinérgica para ofrecer un soporte institucional integral.',
                'As quatro ramificações da MMC integram-se de forma sinérgica para oferecer suporte institucional integral.',
                'The four branches of MMC integrate synergistically to provide comprehensive institutional support.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <MMCSubBrandCard type="CARE" />
            <MMCSubBrandCard type="ACADEMY" />
            <MMCSubBrandCard type="NETWORK" />
            <MMCSubBrandCard type="RESEARCH" />
          </div>
        </div>
      </section>

      {/* SECTION 04 — SIX AXES OF EXCELLENCE (Sección 7 de v2.0) */}
      <section className="py-20 md:py-24 px-6 md:px-12 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-teal-institutional bg-teal-50 px-3 py-1 rounded-xs border border-teal-100">
              {getTranslation('EXCELENCIA CLÍNICA', 'EXCELÊNCIA CLÍNICA', 'CLINICAL EXCELLENCE')}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl text-navy-clinical font-normal">
              {getTranslation('Seis Ejes Institucionales de Excelencia', 'Seis Eixos Institucionais de Excelência', 'Six Institutional Axes of Excellence')}
            </h2>
            <p className="text-slate-600 text-sm md:text-base">
              {getTranslation(
                'Capacidades integradas para sostener la permanencia saludable en el campo.',
                'Capacidades integradas para sustentar a permanência saudável no campo.',
                'Integrated capabilities to sustain healthy field presence.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            <div className="p-6 rounded-xs bg-[#FAF8F3] border border-slate-200 space-y-3">
              <span className="text-xs font-bold text-gold-medical">01</span>
              <h3 className="font-sans font-bold text-base text-navy-clinical">
                {getTranslation('Salud Global y Medicina Misionera', 'Saúde Global e Medicina Missionária', 'Global Health & Missionary Medicine')}
              </h3>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                {getTranslation('Atención especializada adaptada a realidades de campo y enfermedades prevalentes.', 'Atendimento especializado adaptado a realidades de campo e doenças prevalentes.', 'Specialized care adapted to field realities and prevalent conditions.')}
              </p>
            </div>

            <div className="p-6 rounded-xs bg-[#FAF8F3] border border-slate-200 space-y-3">
              <span className="text-xs font-bold text-gold-medical">02</span>
              <h3 className="font-sans font-bold text-base text-navy-clinical">
                {getTranslation('Telesalud Humanitaria y Medicina Digital', 'Telessaúde Humanitária e Medicina Digital', 'Humanitarian Telehealth & Digital Medicine')}
              </h3>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                {getTranslation('Consultas remotas y triaje oportuno para obreros en áreas de difícil acceso.', 'Consultas remotas e triagem oportuna para obreiros em áreas de difícil acesso.', 'Remote consultations and timely triage for workers in hard-to-reach areas.')}
              </p>
            </div>

            <div className="p-6 rounded-xs bg-[#FAF8F3] border border-slate-200 space-y-3">
              <span className="text-xs font-bold text-gold-medical">03</span>
              <h3 className="font-sans font-bold text-base text-navy-clinical">
                {getTranslation('Healthcare OPSEC y Ciberseguridad', 'Healthcare OPSEC e Cibersegurança', 'Healthcare OPSEC & Information Security')}
              </h3>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                {getTranslation('Cuidar sin exponer. Protección rigurosa de datos clínicos y confidencialidad médica.', 'Cuidar sem expor. Proteção rigorosa de dados clínicos e confidencialidade médica.', 'Care without exposure. Rigorous clinical data protection and medical confidentiality.')}
              </p>
            </div>

            <div className="p-6 rounded-xs bg-[#FAF8F3] border border-slate-200 space-y-3">
              <span className="text-xs font-bold text-gold-medical">04</span>
              <h3 className="font-sans font-bold text-base text-navy-clinical">
                {getTranslation('Resiliencia Física e Integral', 'Resiliência Física e Integral', 'Physical & Holistic Resilience')}
              </h3>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                {getTranslation('Soporte médico continuo para prevenir el desgaste prematuro y el colapso en el campo.', 'Suporte médico contínuo para prevenir o desgaste prematuro e o colapso no campo.', 'Continuous clinical support to prevent premature attrition and field burnout.')}
              </p>
            </div>

            <div className="p-6 rounded-xs bg-[#FAF8F3] border border-slate-200 space-y-3">
              <span className="text-xs font-bold text-gold-medical">05</span>
              <h3 className="font-sans font-bold text-base text-navy-clinical">
                {getTranslation('Medicina Transcultural y Contextual', 'Medicina Transcultural e Contextual', 'Transcultural & Contextual Medicine')}
              </h3>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                {getTranslation('Sensibilidad y competencia cultural en el diagnóstico y abordaje sanitario.', 'Sensibilidade e competência cultural no diagnóstico e abordagem sanitária.', 'Cultural sensitivity and competence in healthcare delivery and clinical assessment.')}
              </p>
            </div>

            <div className="p-6 rounded-xs bg-[#FAF8F3] border border-slate-200 space-y-3">
              <span className="text-xs font-bold text-gold-medical">06</span>
              <h3 className="font-sans font-bold text-base text-navy-clinical">
                {getTranslation('Investigación, Educación e Innovación', 'Pesquisa, Educação e Inovação', 'Research, Education & Innovation')}
              </h3>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                {getTranslation('Generación de evidencia científica para optimizar la salud de quienes sirven.', 'Geração de evidência científica para otimizar a saúde de quem serve.', 'Generating scientific evidence to optimize the health of those who serve.')}
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 05 — WHO WE SERVE (Audiences) */}
      <section className="py-20 md:py-24 px-6 md:px-12 bg-[#FAF8F3] border-b border-slate-200">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-teal-institutional bg-teal-50 px-3 py-1 rounded-xs border border-teal-100">
              {getTranslation('AUDIENCIAS', 'PÚBLICO-ALVO', 'AUDIENCES')}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl text-navy-clinical font-normal">
              {getTranslation('¿A Quién Servimos?', 'A Quem Servimos?', 'Who We Serve')}
            </h2>
            <p className="text-slate-600 text-sm md:text-base">
              {getTranslation(
                'Diseñado para responder con precisión a cada participante en el ecosistema transcultural.',
                'Projetado para responder com precisão a cada participante no ecossistema transcultural.',
                'Designed to respond specifically to each participant in the cross-cultural ecosystem.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-xs bg-white border border-slate-200 hover:border-slate-300 transition-colors space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xs bg-navy-clinical text-teal-institutional flex items-center justify-center">
                <Heart className="w-5 h-5" />
              </div>
              <h3 className="font-sans font-bold text-base text-navy-clinical">
                {getTranslation('Obreros y Familias', 'Obreiros e Famílias', 'Workers & Families')}
              </h3>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                {getTranslation(
                  'Orientación médica remota, teleconsulta especializada, prevención y coordinación clínica continua en el campo.',
                  'Orientação médica remota, teleconsulta especializada, prevenção e coordenação clínica contínua no campo.',
                  'Remote medical orientation, specialty telehealth, preventive guidance, and continuous field clinical coordination.'
                )}
              </p>
            </div>

            <div className="p-6 rounded-xs bg-white border border-slate-200 hover:border-slate-300 transition-colors space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xs bg-navy-clinical text-teal-institutional flex items-center justify-center">
                <Stethoscope className="w-5 h-5" />
              </div>
              <h3 className="font-sans font-bold text-base text-navy-clinical">
                {getTranslation('Profesionales y Estudiantes', 'Profissionais e Estudantes', 'Professionals & Students')}
              </h3>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                {getTranslation(
                  'Médicos y estudiantes de salud que ponen su vocación al servicio de la misión mediante voluntariado y formación.',
                  'Médicos e estudantes de saúde que colocam sua vocação a serviço da missão por meio de voluntariado e formação.',
                  'Physicians and healthcare students utilizing their clinical vocation in global mission through volunteering and education.'
                )}
              </p>
            </div>

            <div className="p-6 rounded-xs bg-white border border-slate-200 hover:border-slate-300 transition-colors space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xs bg-navy-clinical text-teal-institutional flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="font-sans font-bold text-base text-navy-clinical">
                {getTranslation('Iglesias Enviadoras', 'Igrejas Enviadoras', 'Sending Churches')}
              </h3>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                {getTranslation(
                  'Herramientas y respaldo médico institucional para que los comités y pastores cuiden con responsabilidad a sus enviados.',
                  'Ferramentas e suporte médico institucional para que conselhos e pastores cuidem com responsabilidade de seus enviados.',
                  'Tools and institutional medical backing to assist church leadership in caring responsibly for their sent workers.'
                )}
              </p>
            </div>

            <div className="p-6 rounded-xs bg-white border border-slate-200 hover:border-slate-300 transition-colors space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xs bg-navy-clinical text-teal-institutional flex items-center justify-center">
                <NetworkIcon className="w-5 h-5" />
              </div>
              <h3 className="font-sans font-bold text-base text-navy-clinical">
                {getTranslation('Agencias y Aliados', 'Agências e Parceiros', 'Agencies & Partners')}
              </h3>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                {getTranslation(
                  'Protocolos estandarizados, capacitación en seguridad de salud (OPSEC) y convenios de apoyo clínico integral.',
                  'Protocolos padronizados, capacitação em segurança de saúde (OPSEC) e convênios de suporte clínico integral.',
                  'Standardized protocols, healthcare OPSEC training, and institutional clinical support partnerships.'
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06 — DOCUMENTED CREDIBILITY & REAL STATS (Sección 18 de v2.0) */}
      <section className="py-20 md:py-24 px-6 md:px-12 bg-navy-clinical text-white border-b border-slate-800">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-gold-medical">
              {getTranslation('EVIDENCIA Y TRAYECTORIA', 'EVIDÊNCIA E TRAJETÓRIA', 'EVIDENCE & PILOT RESULTS')}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl text-white font-normal">
              {getTranslation('Experiencia y Resultados Documentados', 'Experiência e Resultados Documentados', 'Documented Experience & Pilot Results')}
            </h2>
            <p className="text-slate-300 text-sm md:text-base">
              {getTranslation(
                'Datos reales del programa piloto institucional 2024–2026.',
                'Dados reais do programa piloto institucional 2024–2026.',
                'Verified data from the 2024–2026 institutional pilot program.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-[#131D31] p-6 rounded-xs border border-slate-700/80 text-center shadow-lg">
              <div className="font-heading text-4xl md:text-5xl text-gold-medical mb-1 font-normal">
                16
              </div>
              <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                {getTranslation('Casos Clínicos Complejos', 'Casos Clínicos Complexos', 'Complex Clinical Cases')}
              </p>
            </div>

            <div className="bg-[#131D31] p-6 rounded-xs border border-slate-700/80 text-center shadow-lg">
              <div className="font-heading text-4xl md:text-5xl text-teal-institutional mb-1 font-normal">
                20+
              </div>
              <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                {getTranslation('Profesionales Acreditados', 'Profissionais Acreditados', 'Accredited Specialists')}
              </p>
            </div>

            <div className="bg-[#131D31] p-6 rounded-xs border border-slate-700/80 text-center shadow-lg">
              <div className="font-heading text-4xl md:text-5xl text-gold-medical mb-1 font-normal">
                2024–26
              </div>
              <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                {getTranslation('Fase Piloto Validada', 'Fase Piloto Validada', 'Validated Pilot Phase')}
              </p>
            </div>

            <div className="bg-[#131D31] p-6 rounded-xs border border-slate-700/80 text-center shadow-lg">
              <div className="font-heading text-4xl md:text-5xl text-teal-institutional mb-1 font-normal">
                100%
              </div>
              <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                {getTranslation('Confidencialidad OPSEC', 'Confidencialidade OPSEC', 'OPSEC Confidentiality')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07 — ACTION PATHWAYS (Sección 14 y 47 de v2.0) */}
      <section className="py-20 md:py-24 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-teal-institutional bg-teal-50 px-3 py-1 rounded-xs border border-teal-100">
              {getTranslation('PARTICIPACIÓN', 'PARTICIPAÇÃO', 'GET INVOLVED')}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl text-navy-clinical font-normal">
              {getTranslation('Elige Tu Camino de Conexión', 'Escolha Seu Caminho de Conexão', 'Choose Your Pathway')}
            </h2>
            <p className="text-slate-600 text-sm md:text-base">
              {getTranslation(
                'Canales directos de acción diseñados para cada perfil de participación.',
                'Canais diretos de ação projetados para cada perfil de participação.',
                'Direct action channels designed for every profile.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <Link
              to="/care"
              className="group bg-[#FAF8F3] border border-slate-200 hover:border-teal-institutional p-6 rounded-xs flex flex-col justify-between transition-all hover:shadow-md"
            >
              <div className="space-y-2">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-teal-institutional">
                  {getTranslation('Obreros', 'Obreiros', 'Missionaries')}
                </span>
                <h3 className="font-sans font-bold text-base text-navy-clinical group-hover:text-gold-medical transition-colors">
                  {getTranslation('Necesito Atención', 'Preciso de Cuidado', 'Get Care Support')}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {getTranslation('Acceso a orientación médica remota y soporte clínico.', 'Acesso a orientação médica remota e suporte clínico.', 'Access to remote medical guidance & clinical support.')}
                </p>
              </div>
              <div className="pt-4 flex items-center text-xs font-bold text-teal-institutional">
                <span>{getTranslation('Ir a Atención', 'Ir para Cuidado', 'Go to Care')}</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link
              to="/academy"
              className="group bg-[#FAF8F3] border border-slate-200 hover:border-teal-institutional p-6 rounded-xs flex flex-col justify-between transition-all hover:shadow-md"
            >
              <div className="space-y-2">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-teal-institutional">
                  {getTranslation('Estudiantes / Médicos', 'Estudantes / Médicos', 'Students / Doctors')}
                </span>
                <h3 className="font-sans font-bold text-base text-navy-clinical group-hover:text-gold-medical transition-colors">
                  {getTranslation('Quiero Capacitarme', 'Quero Aprender', 'Explore Academy')}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {getTranslation('Cursos de medicina transcultural y bioética médica.', 'Cursos de medicina transcultural e bioética médica.', 'Cross-cultural medicine courses & bioethics.')}
                </p>
              </div>
              <div className="pt-4 flex items-center text-xs font-bold text-teal-institutional">
                <span>{getTranslation('Ir a Academia', 'Ir para Academia', 'Go to Academy')}</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link
              to="/network"
              className="group bg-[#FAF8F3] border border-slate-200 hover:border-teal-institutional p-6 rounded-xs flex flex-col justify-between transition-all hover:shadow-md"
            >
              <div className="space-y-2">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-teal-institutional">
                  {getTranslation('Profesionales', 'Profissionais', 'Professionals')}
                </span>
                <h3 className="font-sans font-bold text-base text-navy-clinical group-hover:text-gold-medical transition-colors">
                  {getTranslation('Quiero Unirme', 'Quero Me Unir', 'Join the Network')}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {getTranslation('Voluntariado clínico y red de especialistas médicos.', 'Voluntariado clínico e rede de especialistas médicos.', 'Clinical volunteering & medical specialists network.')}
                </p>
              </div>
              <div className="pt-4 flex items-center text-xs font-bold text-teal-institutional">
                <span>{getTranslation('Ir a Red', 'Ir para Rede', 'Go to Network')}</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link
              to="/contact"
              className="group bg-[#FAF8F3] border border-slate-200 hover:border-teal-institutional p-6 rounded-xs flex flex-col justify-between transition-all hover:shadow-md"
            >
              <div className="space-y-2">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-teal-institutional">
                  {getTranslation('Iglesias / Agencias', 'Igrejas / Agências', 'Churches / Agencies')}
                </span>
                <h3 className="font-sans font-bold text-base text-navy-clinical group-hover:text-gold-medical transition-colors">
                  {getTranslation('Hacer Convenio', 'Fazer Parceria', 'Partner with MMC')}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {getTranslation('Alianzas estratégicas para cobertura institucional.', 'Parcerias estratégicas para cobertura institucional.', 'Strategic partnerships for institutional medical support.')}
                </p>
              </div>
              <div className="pt-4 flex items-center text-xs font-bold text-teal-institutional">
                <span>{getTranslation('Contacto', 'Contato', 'Contact')}</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link
              to="/research"
              className="group bg-[#FAF8F3] border border-slate-200 hover:border-teal-institutional p-6 rounded-xs flex flex-col justify-between transition-all hover:shadow-md"
            >
              <div className="space-y-2">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-teal-institutional">
                  {getTranslation('Academia', 'Pesquisa', 'Researchers')}
                </span>
                <h3 className="font-sans font-bold text-base text-navy-clinical group-hover:text-gold-medical transition-colors">
                  {getTranslation('Investigación', 'Pesquisa', 'Explore Research')}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {getTranslation('Evidencia científica, salud global y publicaciones.', 'Evidência científica, saúde global e publicações.', 'Scientific evidence, global health & publications.')}
                </p>
              </div>
              <div className="pt-4 flex items-center text-xs font-bold text-teal-institutional">
                <span>{getTranslation('Ir a Investigación', 'Ir para Pesquisa', 'Go to Research')}</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      <MMCFooter />
    </main>
  );
}
`;

fs.writeFileSync(path.join(__dirname, '../src/pages/MMCHomePage.tsx'), homePage, 'utf8');
console.log('MMCHomePage v2.0 created');

// 2. MMCCarePage.tsx (Modelo de 6 Níveis de Atenção v2.0)
const carePage = `import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { MMCNavigation } from '../components/MMCNavigation';
import { MMCFooter } from '../components/MMCFooter';
import {
  Activity,
  Stethoscope,
  ShieldCheck,
  HeartHandshake,
  CheckCircle2,
  Lock,
  ArrowRight,
  Sparkles,
  Layers,
  Ambulance,
} from 'lucide-react';

export function MMCCarePage() {
  const { language } = useLanguage();

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  const branchTitle = getTranslation('MMC ATENCIÓN', 'MMC CUIDADO', 'MMC CARE');

  const levels = [
    {
      num: 'N1',
      title: getTranslation('Autocuidado y Prevención', 'Autocuidado e Prevenção', 'Self-Care & Prevention'),
      desc: getTranslation('Educación en salud pre-campo, protocolos preventivos y orientación nutricional e inmunológica.', 'Educação em saúde pré-campo, protocolos preventivos e orientação nutricional e imunológica.', 'Pre-field health education, preventive protocols, and immunization guidance.'),
    },
    {
      num: 'N2',
      title: getTranslation('Teleorientación y Triaje', 'Teleorientação e Triagem', 'Triage & Clinical Guidance'),
      desc: getTranslation('Evaluación inicial remota de síntomas para determinar el curso de acción adecuado y prudente.', 'Avaliação inicial remota de sintomas para determinar o curso de ação adequado e prudente.', 'Initial remote symptom evaluation to determine the appropriate course of action.'),
    },
    {
      num: 'N3',
      title: getTranslation('Telemedicina General', 'Telemedicina Geral', 'General Telemedicine'),
      desc: getTranslation('Consultas médicas continuas con médicos generales para manejo de cuadros clínicos agudos o comunes.', 'Consultas médicas contínuas com médicos gerais para manejo de quadros clínicos agudos ou comuns.', 'Continuous remote consultations with general physicians for acute or common clinical conditions.'),
    },
    {
      num: 'N4',
      title: getTranslation('Junta Médica Especializada', 'Junta Médica Especializada', 'Specialist Medical Board'),
      desc: getTranslation('Evaluación multidisciplinaria con especialistas para segundas opiniones y casos de diagnóstico difícil.', 'Avaliação multidisciplinar com especialistas para segundas opiniões e casos de diagnóstico difícil.', 'Multidisciplinary specialist evaluation for second opinions and complex diagnostic cases.'),
    },
    {
      num: 'N5',
      title: getTranslation('Casos Complejos y Gestión de Crisis', 'Casos Complexos e Gestão de Crise', 'Complex Cases & Crisis Management'),
      desc: getTranslation('Acompañamiento médico intensivo en situaciones agudas de salud o condiciones graves de campo.', 'Acompanhamento médico intensivo em situações agudas de saúde ou condições graves de campo.', 'Intensive clinical monitoring in acute health situations or severe field conditions.'),
    },
    {
      num: 'N6',
      title: getTranslation('Coordinación de Evacuación Médica', 'Coordenação de Evacuação Médica', 'Medical Evacuation (MEDEVAC)'),
      desc: getTranslation('Triage crítico y soporte en decisiones de traslado a centros hospitalarios de referencia internacional.', 'Triagem crítica e suporte em decisões de transferência para centros hospitalares de referência internacional.', 'Critical triage and advisory support for medical evacuation to regional reference hospitals.'),
    },
  ];

  return (
    <main className="min-h-screen bg-[#FAF8F3] font-sans text-slate-800 flex flex-col selection:bg-teal-institutional selection:text-white">
      <MMCNavigation />

      {/* Hero */}
      <section className="pt-28 md:pt-36 pb-16 md:pb-24 bg-gradient-to-b from-[#080D1A] via-navy-clinical to-[#162238] text-white border-b border-slate-700">
        <div className="max-w-5xl mx-auto px-6 md:px-12 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xs bg-slate-800/80 border border-teal-institutional/40">
            <Activity className="w-4 h-4 text-teal-institutional" />
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-teal-300">
              {branchTitle} · {getTranslation('UNIDAD ASISTENCIAL', 'UNIDADE ASSISTENCIAL', 'CLINICAL CARE UNIT')}
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl text-white tracking-tight font-normal">
            {branchTitle}
          </h1>

          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            {getTranslation(
              'Sustentando la salud y la resiliencia médica de quienes sirven en contextos transculturales.',
              'Sustentando a saúde e a resiliência médica de quem serve em contextos transculturais.',
              'Sustaining the health and medical resilience of those who serve in cross-cultural settings.'
            )}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto px-8 py-3.5 bg-teal-institutional hover:bg-teal-600 text-white font-extrabold text-xs tracking-widest uppercase transition-all rounded-xs shadow-md"
            >
              {getTranslation('SOLICITAR ATENCIÓN MÉDICA', 'SOLICITAR ATENDIMENTO MÉDICO', 'REQUEST MEDICAL CARE')}
            </Link>
          </div>
        </div>
      </section>

      {/* Modelo Asistencial de 6 Niveles (v2.0) */}
      <section className="py-20 px-6 md:px-12 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-teal-institutional bg-teal-50 px-3 py-1 rounded-xs border border-teal-100">
              {getTranslation('MODELO ASISTENCIAL', 'MODELO ASSISTENCIAL', 'CARE DELIVERY MODEL')}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl text-navy-clinical font-normal">
              {getTranslation('Seis Niveles de Atención Clínica', 'Seis Níveis de Atenção Clínica', 'Six Levels of Clinical Care')}
            </h2>
            <p className="text-slate-600 text-sm">
              {getTranslation(
                'Una escala estructurada y gradual que responde desde la prevención hasta emergencias críticas.',
                'Uma escala estruturada e gradual que responde desde a prevenção até emergências críticas.',
                'A structured, graded scale responding from prevention to critical emergencies.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {levels.map((lvl, idx) => (
              <div key={idx} className="p-7 rounded-xs bg-[#FAF8F3] border border-slate-200 space-y-3 hover:border-teal-institutional transition-colors shadow-xs">
                <span className="text-xs font-black text-gold-medical px-2.5 py-1 bg-white rounded-xs border border-slate-200 inline-block">
                  {lvl.num}
                </span>
                <h3 className="font-sans font-bold text-base text-navy-clinical">
                  {lvl.title}
                </h3>
                <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                  {lvl.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPSEC & Direct Contact */}
      <section className="py-16 px-6 md:px-12 bg-navy-clinical text-white">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800 rounded-xs text-gold-medical text-xs font-bold uppercase tracking-wider">
            <Lock className="w-3.5 h-3.5" />
            {getTranslation('CUIDAR SIN EXPONER', 'CUIDAR SEM EXPOR', 'CARE WITHOUT EXPOSURE')}
          </div>
          <h2 className="font-heading text-2xl md:text-3xl font-normal">
            {getTranslation('¿Necesitas orientación médica en el campo?', 'Precisa de orientação médica no campo?', 'Need medical orientation in the field?')}
          </h2>
          <p className="text-slate-300 text-sm md:text-base max-w-xl mx-auto">
            {getTranslation(
              'Todos los casos se atienden de forma estrictamente confidencial protegiendo la identidad y seguridad del obrero.',
              'Todos os casos são atendidos de forma estritamente confidencial protegendo a identidade e segurança do obreiro.',
              'All consultations are handled under strict confidentiality to protect worker identity and safety.'
            )}
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-3.5 bg-teal-institutional text-white font-bold text-xs uppercase tracking-widest rounded-xs hover:bg-teal-600 transition-all shadow-md"
          >
            {getTranslation('CONTACTAR EQUIPO MÉDICO', 'CONTATAR EQUIPE MÉDICA', 'CONTACT MEDICAL TEAM')}
          </Link>
        </div>
      </section>

      <MMCFooter />
    </main>
  );
}
`;

fs.writeFileSync(path.join(__dirname, '../src/pages/MMCCarePage.tsx'), carePage, 'utf8');
console.log('MMCCarePage v2.0 created');

// 3. MMCAcademyPage.tsx (System Instruction v2.0)
const academyPage = `import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { MMCNavigation } from '../components/MMCNavigation';
import { MMCFooter } from '../components/MMCFooter';
import {
  GraduationCap,
  BookOpen,
  ShieldCheck,
  Cpu,
  HeartPulse,
  Award,
  Users,
} from 'lucide-react';

export function MMCAcademyPage() {
  const { language } = useLanguage();

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  const branchTitle = getTranslation('MMC ACADEMIA', 'MMC ACADEMIA', 'MMC ACADEMY');

  return (
    <main className="min-h-screen bg-[#FAF8F3] font-sans text-slate-800 flex flex-col selection:bg-teal-institutional selection:text-white">
      <MMCNavigation />

      {/* Hero */}
      <section className="pt-28 md:pt-36 pb-16 md:pb-24 bg-gradient-to-b from-[#080D1A] via-navy-clinical to-[#162238] text-white border-b border-slate-700">
        <div className="max-w-5xl mx-auto px-6 md:px-12 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xs bg-slate-800/80 border border-teal-institutional/40">
            <GraduationCap className="w-4 h-4 text-teal-institutional" />
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-teal-300">
              {branchTitle} · {getTranslation('UNIDAD EDUCACIONAL', 'UNIDADE EDUCACIONAL', 'EDUCATIONAL UNIT')}
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl text-white tracking-tight font-normal">
            {branchTitle}
          </h1>

          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            {getTranslation(
              'Aprender para servir con excelencia, sabiduría y rigor médico.',
              'Aprender para servir com excelência, sabedoria e rigor médico.',
              'Learn to serve with excellence, wisdom, and medical rigor.'
            )}
          </p>
        </div>
      </section>

      {/* Training Programs */}
      <section className="py-20 px-6 md:px-12 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-teal-institutional bg-teal-50 px-3 py-1 rounded-xs border border-teal-100">
              {getTranslation('PROGRAMAS FORMATIVOS', 'PROGRAMAS FORMATIVOS', 'TRAINING PROGRAMS')}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl text-navy-clinical font-normal">
              {getTranslation('Capacitación Especializada en Salud Misionera', 'Capacitação Especializada em Saúde Missionária', 'Specialized Missionary Health Training')}
            </h2>
            <p className="text-slate-600 text-sm">
              {getTranslation(
                'Espacio de formación para profesionales de salud, estudiantes en discernimiento vocacional y obreros pre-campo.',
                'Espaço de formação para profissionais de saúde, estudantes em discernimento vocacional e obreiros pré-campo.',
                'Training platform for healthcare professionals, students discerning vocation, and pre-field workers.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-xs bg-[#FAF8F3] border border-slate-200 space-y-4">
              <div className="w-12 h-12 rounded-xs bg-navy-clinical text-teal-institutional flex items-center justify-center">
                <HeartPulse className="w-6 h-6" />
              </div>
              <h3 className="font-sans font-bold text-lg text-navy-clinical">
                {getTranslation('Medicina Transcultural y de Campo', 'Medicina Transcultural e de Campo', 'Transcultural & Field Medicine')}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {getTranslation(
                  'Adaptación clínica, epidemiología contextual, enfermedades tropicales y comunicación médica intercultural.',
                  'Adaptação clínica, epidemiologia contextual, doenças tropicais e comunicação médica intercultural.',
                  'Clinical adaptation, contextual epidemiology, tropical diseases, and intercultural healthcare communication.'
                )}
              </p>
            </div>

            <div className="p-8 rounded-xs bg-[#FAF8F3] border border-slate-200 space-y-4">
              <div className="w-12 h-12 rounded-xs bg-navy-clinical text-teal-institutional flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-sans font-bold text-lg text-navy-clinical">
                {getTranslation('Healthcare OPSEC y Privacidad', 'Healthcare OPSEC e Privacidade', 'Healthcare OPSEC & Privacy')}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {getTranslation(
                  'Protección de datos médicos, canales encriptados de comunicación clínica y protocolos de seguridad en salud.',
                  'Proteção de dados médicos, canais criptografados de comunicação clínica e protocolos de segurança em saúde.',
                  'Medical data protection, encrypted clinical communication channels, and health security protocols.'
                )}
              </p>
            </div>

            <div className="p-8 rounded-xs bg-[#FAF8F3] border border-slate-200 space-y-4">
              <div className="w-12 h-12 rounded-xs bg-navy-clinical text-teal-institutional flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-sans font-bold text-lg text-navy-clinical">
                {getTranslation('Formación para Estudiantes de Salud', 'Formação para Estudantes de Saúde', 'Medical Student Pathways')}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {getTranslation(
                  'Orientación vocacional y mentoría clínica para estudiantes cristianos de medicina y enfermería con vocación global.',
                  'Orientação vocacional e mentoria clínica para estudantes cristãos de medicina e enfermagem com vocação global.',
                  'Vocational guidance and clinical mentoring for Christian medical and nursing students with global vision.'
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      <MMCFooter />
    </main>
  );
}
`;

fs.writeFileSync(path.join(__dirname, '../src/pages/MMCAcademyPage.tsx'), academyPage, 'utf8');
console.log('MMCAcademyPage v2.0 created');

// 4. MMCNetworkPage.tsx (System Instruction v2.0)
const networkPage = `import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { MMCNavigation } from '../components/MMCNavigation';
import { MMCFooter } from '../components/MMCFooter';
import {
  Users,
  Building,
  Heart,
  Stethoscope,
  ShieldCheck,
  UserCheck,
  ArrowRight,
} from 'lucide-react';

export function MMCNetworkPage() {
  const { language } = useLanguage();

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  const branchTitle = getTranslation('MMC RED', 'MMC REDE', 'MMC NETWORK');

  return (
    <main className="min-h-screen bg-[#FAF8F3] font-sans text-slate-800 flex flex-col selection:bg-teal-institutional selection:text-white">
      <MMCNavigation />

      {/* Hero */}
      <section className="pt-28 md:pt-36 pb-16 md:pb-24 bg-gradient-to-b from-[#080D1A] via-navy-clinical to-[#162238] text-white border-b border-slate-700">
        <div className="max-w-5xl mx-auto px-6 md:px-12 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xs bg-slate-800/80 border border-teal-institutional/40">
            <Users className="w-4 h-4 text-teal-institutional" />
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-teal-300">
              {branchTitle} · {getTranslation('UNIDAD DE ARTICULACIÓN', 'UNIDADE DE ARTICULAÇÃO', 'COLLABORATION UNIT')}
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl text-white tracking-tight font-normal">
            {branchTitle}
          </h1>

          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            {getTranslation(
              'Ningún obrero transcultural debe enfrentar desafíos de salud en soledad.',
              'Nenhum obreiro transcultural deve enfrentar desafios de saúde sozinho.',
              'No cross-cultural worker should face health challenges alone.'
            )}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/volunteer"
              className="w-full sm:w-auto px-8 py-3.5 bg-teal-institutional hover:bg-teal-600 text-white font-extrabold text-xs tracking-widest uppercase transition-all rounded-xs shadow-md"
            >
              {getTranslation('UNIRME COMO PROFESIONAL', 'UNIR-ME COMO PROFISSIONAL', 'JOIN AS A PROFESSIONAL')}
            </Link>
          </div>
        </div>
      </section>

      {/* Network Pillars */}
      <section className="py-20 px-6 md:px-12 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-teal-institutional bg-teal-50 px-3 py-1 rounded-xs border border-teal-100">
              {getTranslation('ARTICULACIÓN INSTITUCIONAL', 'ARTICULAÇÃO INSTITUCIONAL', 'STRATEGIC NETWORK')}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl text-navy-clinical font-normal">
              {getTranslation('Comunidad, Profesionales y Alianzas', 'Comunidade, Profissionais e Parcerias', 'Community, Professionals & Partnerships')}
            </h2>
            <p className="text-slate-600 text-sm">
              {getTranslation(
                'Articulando esfuerzos entre la iglesia local, las agencias enviadoras y los profesionales de salud.',
                'Articulando esforços entre a igreja local, as agências enviadoras e os profissionais de saúde.',
                'Uniting efforts between local churches, sending agencies, and medical professionals.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-xs bg-[#FAF8F3] border border-slate-200 space-y-4">
              <div className="w-12 h-12 rounded-xs bg-navy-clinical text-teal-institutional flex items-center justify-center">
                <Stethoscope className="w-6 h-6" />
              </div>
              <h3 className="font-sans font-bold text-lg text-navy-clinical">
                {getTranslation('Red de Médicos Voluntarios', 'Rede de Médicos Voluntários', 'Volunteer Medical Network')}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {getTranslation(
                  'Médicos generales y especialistas que ofrecen teleconsultas y asesoría técnica de forma voluntaria y coordinada.',
                  'Médicos gerais e especialistas que oferecem teleconsultas e assessoria técnica de forma voluntária e coordenada.',
                  'General physicians and specialists providing telehealth and clinical advisory voluntarily and safely.'
                )}
              </p>
            </div>

            <div className="p-8 rounded-xs bg-[#FAF8F3] border border-slate-200 space-y-4">
              <div className="w-12 h-12 rounded-xs bg-navy-clinical text-teal-institutional flex items-center justify-center">
                <Building className="w-6 h-6" />
              </div>
              <h3 className="font-sans font-bold text-lg text-navy-clinical">
                {getTranslation('Iglesias Enviadoras', 'Igrejas Enviadoras', 'Sending Churches')}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {getTranslation(
                  'Acompañamiento y orientación médica a pastores y comités de misiones para sostener a sus obreros enviados.',
                  'Acompanhamento e orientação médica a pastores e comitês de missões para sustentar seus obreiros enviados.',
                  'Equipping pastors and mission committees with medical support systems for their sent workers.'
                )}
              </p>
            </div>

            <div className="p-8 rounded-xs bg-[#FAF8F3] border border-slate-200 space-y-4">
              <div className="w-12 h-12 rounded-xs bg-navy-clinical text-teal-institutional flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-sans font-bold text-lg text-navy-clinical">
                {getTranslation('Agencias y Alianzas', 'Agências e Parcerias', 'Agencies & Alliances')}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {getTranslation(
                  'Convenios institucionales con agencias para cobertura médica, protocolos de contingencia y cuidado continuo.',
                  'Convênios institucionais com agências para cobertura médica, protocolos de contingência e cuidado contínuo.',
                  'Institutional partnerships with agencies for healthcare coverage, emergency protocols, and ongoing care.'
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      <MMCFooter />
    </main>
  );
}
`;

fs.writeFileSync(path.join(__dirname, '../src/pages/MMCNetworkPage.tsx'), networkPage, 'utf8');
console.log('MMCNetworkPage v2.0 created');

// 5. MMCResearchPage.tsx (System Instruction v2.0)
const researchPage = `import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { MMCNavigation } from '../components/MMCNavigation';
import { MMCFooter } from '../components/MMCFooter';
import {
  Search,
  FileText,
  LineChart,
  BookOpen,
  Microscope,
  Cpu,
} from 'lucide-react';

export function MMCResearchPage() {
  const { language } = useLanguage();

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  const branchTitle = getTranslation('MMC INVESTIGACIÓN', 'MMC PESQUISA', 'MMC RESEARCH');

  return (
    <main className="min-h-screen bg-[#FAF8F3] font-sans text-slate-800 flex flex-col selection:bg-teal-institutional selection:text-white">
      <MMCNavigation />

      {/* Hero */}
      <section className="pt-28 md:pt-36 pb-16 md:pb-24 bg-gradient-to-b from-[#080D1A] via-navy-clinical to-[#162238] text-white border-b border-slate-700">
        <div className="max-w-5xl mx-auto px-6 md:px-12 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xs bg-slate-800/80 border border-teal-institutional/40">
            <Search className="w-4 h-4 text-teal-institutional" />
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-teal-300">
              {branchTitle} · {getTranslation('UNIDAD CIENTÍFICA', 'UNIDADE CIENTÍFICA', 'SCIENTIFIC UNIT')}
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl text-white tracking-tight font-normal">
            {branchTitle}
          </h1>

          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            {getTranslation(
              'Estudiamos, evaluamos y desarrollamos mejores formas de cuidar a quienes sirven.',
              'Estudamos, avaliamos e desenvolvemos melhores formas de cuidar de quem serve.',
              'We study, evaluate, and develop better ways to care for those who serve.'
            )}
          </p>
        </div>
      </section>

      {/* Research Lines */}
      <section className="py-20 px-6 md:px-12 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-teal-institutional bg-teal-50 px-3 py-1 rounded-xs border border-teal-100">
              {getTranslation('LÍNEAS CIENTÍFICAS', 'LINHAS CIENTÍFICAS', 'RESEARCH LINES')}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl text-navy-clinical font-normal">
              {getTranslation('Generación de Evidencia y Modelos Basados en Ciencia', 'Geração de Evidência e Modelos Baseados em Ciência', 'Evidence Generation & Science-Based Models')}
            </h2>
            <p className="text-slate-600 text-sm">
              {getTranslation(
                'Producción académica e innovación tecnológica para optimizar los sistemas sanitarios en el campo.',
                'Produção acadêmica e inovação tecnológica para otimizar os sistemas sanitários no campo.',
                'Academic research and technological innovation to optimize healthcare systems in the field.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-xs bg-[#FAF8F3] border border-slate-200 space-y-4">
              <div className="w-12 h-12 rounded-xs bg-navy-clinical text-teal-institutional flex items-center justify-center">
                <Microscope className="w-6 h-6" />
              </div>
              <h3 className="font-sans font-bold text-lg text-navy-clinical">
                {getTranslation('Field Worker Health Model', 'Field Worker Health Model', 'Field Worker Health Model')}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {getTranslation(
                  'Estudios sobre factores de permanencia, epidemiología de campo y necesidades clínicas de obreros transculturales.',
                  'Estudos sobre fatores de permanência, epidemiologia de campo e necessidades clínicas de obreiros transculturais.',
                  'Studies on worker resilience factors, field epidemiology, and clinical needs of cross-cultural personnel.'
                )}
              </p>
            </div>

            <div className="p-8 rounded-xs bg-[#FAF8F3] border border-slate-200 space-y-4">
              <div className="w-12 h-12 rounded-xs bg-navy-clinical text-teal-institutional flex items-center justify-center">
                <LineChart className="w-6 h-6" />
              </div>
              <h3 className="font-sans font-bold text-lg text-navy-clinical">
                {getTranslation('Evaluación de Impacto en Telesalud', 'Avaliação de Impacto em Telessaúde', 'Telehealth Impact Evaluation')}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {getTranslation(
                  'Medición de efectividad en consultas remotas, reducción de evacuaciones innecesarias y optimización de recursos sanitarios.',
                  'Medição de eficácia em consultas remotas, redução de evacuações desnecessárias e otimização de recursos sanitários.',
                  'Effectiveness measurement in remote care, reduction of avoidable evacuations, and healthcare resource optimization.'
                )}
              </p>
            </div>

            <div className="p-8 rounded-xs bg-[#FAF8F3] border border-slate-200 space-y-4">
              <div className="w-12 h-12 rounded-xs bg-navy-clinical text-teal-institutional flex items-center justify-center">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="font-sans font-bold text-lg text-navy-clinical">
                {getTranslation('Tecnologías Offline-First e IA en Salud', 'Tecnologias Offline-First e IA em Saúde', 'Offline-First Tech & Clinical AI')}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {getTranslation(
                  'Desarrollo de herramientas modulares portátiles (Cuidado en la Mochila) y apoyo de IA subordinada al criterio médico.',
                  'Desenvolvimento de ferramentas modulares portáteis (Cuidado na Mochila) e apoio de IA subordinada ao critério médico.',
                  'Development of modular portable tools and AI assistance strictly subordinated to human clinical judgment.'
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      <MMCFooter />
    </main>
  );
}
`;

fs.writeFileSync(path.join(__dirname, '../src/pages/MMCResearchPage.tsx'), researchPage, 'utf8');
console.log('MMCResearchPage v2.0 created');

// 6. MMCAboutPage.tsx (Linha do Tempo Institucional v2.0)
const aboutPage = `import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { MMCNavigation } from '../components/MMCNavigation';
import { MMCFooter } from '../components/MMCFooter';
import {
  ShieldCheck,
  Lock,
  Globe2,
  Heart,
  Award,
  Clock,
  CheckCircle2,
} from 'lucide-react';

export function MMCAboutPage() {
  const { language } = useLanguage();

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  const timeline = [
    {
      years: '2011–2014',
      title: getTranslation('Inmersión y Soporte Local', 'Imersão e Suporte Local', 'Immersion & Local Support'),
      desc: getTranslation('Primeros pasos de asistencia médica y acompañamiento a obreros en el terreno.', 'Primeiros passos de assistência médica e acompanhamento a obreiros no terreno.', 'Early field medical assistance and accompaniment to workers on the ground.'),
    },
    {
      years: '2015–2018',
      title: getTranslation('Expansión de Campo y Educación', 'Expansão de Campo e Educação', 'Field Expansion & Education'),
      desc: getTranslation('Desarrollo de cursos de salud comunitaria y capacitación para obreros en áreas remotas.', 'Desenvolvimento de cursos de saúde comunitária e capacitação para obreiros em áreas remotas.', 'Development of community health courses and training for workers in remote areas.'),
    },
    {
      years: '2019–2022',
      title: getTranslation('Formación Médica y Validación', 'Formação Médica e Validação', 'Medical Formation & Field Proof'),
      desc: getTranslation('Consolidación del modelo clínico, telemedicina estructurada y protocolos de seguridad.', 'Consolidação do modelo clínico, telemedicina estruturada e protocolos de segurança.', 'Consolidation of clinical models, structured telehealth, and safety protocols.'),
    },
    {
      years: '2023–2026',
      title: getTranslation('Fundación de MMC y Fase Piloto', 'Fundação da MMC e Fase Piloto', 'MMC Foundation & Pilot Phase'),
      desc: getTranslation('Establecimiento de la marca maestra MMC, atención de 16 casos complejos y +20 especialistas.', 'Estabelecimento da marca-mãe MMC, atendimento de 16 casos complexos e +20 especialistas.', 'Establishment of MMC master brand, care of 16 complex cases, and +20 accredited specialists.'),
    },
    {
      years: '2026+',
      title: getTranslation('Expansión y Red Global', 'Expansão e Rede Global', 'Global Expansion & Network'),
      desc: getTranslation('Consolidación de las 4 expresiones (Care, Academy, Network, Research) y alianzas internacionales.', 'Consolidação das 4 expressões (Care, Academy, Network, Research) e parcerias internacionais.', 'Full consolidation of the 4 expressions (Care, Academy, Network, Research) and global partnerships.'),
    },
  ];

  return (
    <main className="min-h-screen bg-[#FAF8F3] font-sans text-slate-800 flex flex-col selection:bg-teal-institutional selection:text-white">
      <MMCNavigation />

      {/* Hero */}
      <section className="pt-28 md:pt-36 pb-16 md:pb-24 bg-gradient-to-b from-[#080D1A] via-navy-clinical to-[#162238] text-white border-b border-slate-700">
        <div className="max-w-5xl mx-auto px-6 md:px-12 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xs bg-slate-800/80 border border-teal-institutional/40">
            <Globe2 className="w-4 h-4 text-teal-institutional" />
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-teal-300">
              {getTranslation('IDENTIDAD INSTITUCIONAL', 'IDENTIDADE INSTITUCIONAL', 'INSTITUTIONAL IDENTITY')}
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl text-white tracking-tight font-normal">
            MMC · Missionary Medical Care
          </h1>

          <p className="text-xs sm:text-sm font-bold tracking-widest text-gold-medical uppercase">
            {getTranslation('Red Internacional Cristiana de Salud', 'Rede Internacional Cristã de Saúde', 'International Christian Health Network')}
          </p>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            {getTranslation(
              'Una red internacional comprometida con la excelencia médica, el rigor científico y el sostenimiento de quienes sirven en contextos transculturales para la gloria de Dios entre todas las naciones.',
              'Uma rede internacional comprometida com a excelência médica, o rigor científico e a sustentação de quem serve em contextos transculturais para a glória de Deus entre todas as nações.',
              'An international network committed to medical excellence, scientific rigor, and sustaining those who serve across cultures for God\\'s glory among all nations.'
            )}
          </p>
        </div>
      </section>

      {/* Doxological & Institutional Principles */}
      <section className="py-20 px-6 md:px-12 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-teal-institutional bg-teal-50 px-3 py-1 rounded-xs border border-teal-100">
              {getTranslation('FUNDAMENTO', 'FUNDAMENTO', 'FOUNDATION')}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl text-navy-clinical font-normal">
              {getTranslation('Principios y Vocación Institucional', 'Princípios e Vocação Institucional', 'Institutional Principles & Vocation')}
            </h2>
            <p className="text-slate-600 text-sm">
              {getTranslation(
                'Las misiones son el medio. La adoración a Dios entre todas las naciones es el fin supremo.',
                'As missões são o meio. A adoração a Deus entre todas as nações é o fim supremo.',
                'Missions are the means. God\\'s glory and worship among all nations is the ultimate end.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-xs bg-[#FAF8F3] border border-slate-200 space-y-4">
              <div className="w-12 h-12 rounded-xs bg-navy-clinical text-teal-institutional flex items-center justify-center">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-sans font-bold text-lg text-navy-clinical">
                {getTranslation('Identidad Cristiana y Madurez', 'Identidade Cristã e Maturidade', 'Christian Identity & Vocation')}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {getTranslation(
                  'Reconocemos la medicina y la ciencia como instrumentos pactuales de retaguardia para cooperar con la iglesia y sostener a los enviados.',
                  'Reconhecemos a medicina e a ciência como instrumentos pactuais de retaguarda para cooperar com a igreja e sustentar os enviados.',
                  'We recognize healthcare and science as instruments to cooperate with the church in sustaining those who were sent.'
                )}
              </p>
            </div>

            <div className="p-8 rounded-xs bg-[#FAF8F3] border border-slate-200 space-y-4">
              <div className="w-12 h-12 rounded-xs bg-navy-clinical text-teal-institutional flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-sans font-bold text-lg text-navy-clinical">
                {getTranslation('Excelencia y Rigor Científico', 'Excelência e Rigor Científico', 'Excellence & Scientific Rigor')}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {getTranslation(
                  'Práctica médica basada en evidencia, continua actualización profesional y bioética clínica en todas nuestras orientaciones.',
                  'Prática médica baseada em evidência, constante atualização profissional e bioética clínica em todas as nossas orientações.',
                  'Evidence-based clinical practice, continuous professional training, and clinical bioethics in all our orientations.'
                )}
              </p>
            </div>

            <div className="p-8 rounded-xs bg-[#FAF8F3] border border-slate-200 space-y-4">
              <div className="w-12 h-12 rounded-xs bg-navy-clinical text-teal-institutional flex items-center justify-center">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="font-sans font-bold text-lg text-navy-clinical">
                {getTranslation('Cuidar Sin Exponer (OPSEC)', 'Cuidar Sem Expor (OPSEC)', 'Care Without Exposure (OPSEC)')}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {getTranslation(
                  'Prudencia operativa absoluta. Minimizamos datos y jamás exponemos identidades ni ubicaciones sensibles de pacientes ni obreros.',
                  'Prudência operacional absoluta. Minimizamos dados e jamais expomos identidades ou localizações sensíveis de pacientes ou obreiros.',
                  'Absolute operational prudence. We minimize data and never expose identities or sensitive locations of patients or field workers.'
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Timeline (Sección 30 de v2.0) */}
      <section className="py-20 px-6 md:px-12 bg-[#FAF8F3] border-b border-slate-200">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-gold-medical bg-navy-clinical px-3 py-1 rounded-xs">
              {getTranslation('HISTORIA INSTITUCIONAL', 'HISTÓRIA INSTITUCIONAL', 'INSTITUTIONAL TIMELINE')}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl text-navy-clinical font-normal">
              {getTranslation('Trayectoria de Maduración', 'Trajetória de Maturação', 'Path of Institutional Maturation')}
            </h2>
            <p className="text-slate-600 text-sm">
              {getTranslation(
                'De la asistencia local en el terreno a una red internacional consolidada.',
                'Da assistência local no terreno a uma rede internacional consolidada.',
                'From local field assistance to a consolidated international network.'
              )}
            </p>
          </div>

          <div className="space-y-6">
            {timeline.map((item, idx) => (
              <div key={idx} className="p-6 rounded-xs bg-white border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
                <div className="md:w-32 shrink-0">
                  <span className="font-heading text-xl md:text-2xl text-teal-institutional font-normal">
                    {item.years}
                  </span>
                </div>
                <div className="flex-1 space-y-1">
                  <h3 className="font-sans font-bold text-base text-navy-clinical">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MMCFooter />
    </main>
  );
}
`;

fs.writeFileSync(path.join(__dirname, '../src/pages/MMCAboutPage.tsx'), aboutPage, 'utf8');
console.log('MMCAboutPage v2.0 created');

console.log('All MMC v2.0 Pages generated successfully.');
