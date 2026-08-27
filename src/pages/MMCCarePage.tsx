/**
 * MMC ARCHITECTURE PRESERVATION RULE
 *
 * This component is part of the consolidated MMC architecture.
 *
 * DO NOT:
 * - delete this page
 * - remove clinical capabilities
 * - remove OPSEC
 * - remove the 6-level care model
 * - change existing routes
 * - rebuild the visual identity
 *
 * This update changes only:
 * - public positioning
 * - terminology
 * - CTAs
 * - semantic hierarchy
 * - public descriptions
 */
import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { MMCNavigation } from '../components/MMCNavigation';
import { MMCFooter } from '../components/MMCFooter';
import { MMCPrimaryCTA } from '../components/MMCPrimaryCTA';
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
  KeyRound,
  FileKey2,
} from 'lucide-react';

export function MMCCarePage() {
  const { language } = useLanguage();

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  const branchTitle = getTranslation('Retaguardia Misionera', 'Retaguarda Missionária', 'Missionary Care & Support');

  const levels = [
    {
      num: 'N1',
      title: getTranslation('Autocuidado y Prevención', 'Autocuidado e Prevenção', 'Self-Care & Prevention'),
      desc: getTranslation(
        'Preparación, educación en salud, prevención de riesgos y recursos para el cuidado en el campo.',
        'Preparação, educação em saúde, prevenção de riscos e recursos para o cuidado no campo.',
        'Preparation, health education, risk prevention, and field care resources.'
      ),
    },
    {
      num: 'N2',
      title: getTranslation('Orientación y Triaje', 'Orientação e Triagem', 'Guidance & Triage'),
      desc: getTranslation(
        'Estructuración de la necesidad e identificación del nivel apropiado de soporte.',
        'Estruturação da necessidade e identificação do nível apropriado de suporte.',
        'Need structuring and identification of the appropriate support level.'
      ),
    },
    {
      num: 'N3',
      title: getTranslation('Soporte Clínico Remoto', 'Suporte Clínico Remoto', 'Remote Clinical Support'),
      desc: getTranslation(
        'Participación profesional cuando una necesidad de salud exige evaluación o acompañamiento remoto.',
        'Participação profissional quando uma necessidade de saúde exige avaliação ou acompanhamento remoto.',
        'Professional involvement when a health need requires remote assessment or monitoring.'
      ),
    },
    {
      num: 'N4',
      title: getTranslation('Red Especializada', 'Rede Especializada', 'Specialist Network'),
      desc: getTranslation(
        'Integración de profesionales y especialistas según la complejidad del caso.',
        'Integração de profissionais e especialistas conforme a complexidade do caso.',
        'Integration of professionals and specialists according to case complexity.'
      ),
    },
    {
      num: 'N5',
      title: getTranslation('Casos Complejos y Gestión de Crisis', 'Casos Complexos e Gestão de Crise', 'Complex Cases & Crisis Management'),
      desc: getTranslation(
        'Coordinación de situaciones que exigen mayor integración profesional y operativa.',
        'Coordenação de situações que exigem maior integração profissional e operacional.',
        'Coordination of situations requiring higher professional and operational integration.'
      ),
    },
    {
      num: 'N6',
      title: getTranslation('Escalamiento y Evacuación', 'Escalonamento e Evacuação', 'Escalation & Evacuation'),
      desc: getTranslation(
        'Conexión con recursos presenciales, emergencia o evacuación cuando los recursos locales sean insuficientes.',
        'Conexão com recursos presenciais, emergência ou evacuação quando os recursos locais forem insuficientes.',
        'Connection with in-person resources, emergency care, or evacuation when local resources are insufficient.'
      ),
    },
  ];

  const opsecPrinciples = [
    getTranslation('Minimización de datos', 'Minimização de dados', 'Data Minimization'),
    'Need-to-Know',
    getTranslation('Segregación de identidad', 'Segregação de identidade', 'Identity Segregation'),
    getTranslation('Menor privilegio', 'Menor privilégio', 'Least Privilege'),
    getTranslation('Criptografía', 'Criptografia', 'End-to-End Encryption'),
    getTranslation('Pseudonimización', 'Pseudonimização', 'Pseudonymization'),
    getTranslation('Retención mínima', 'Retenção mínima', 'Minimum Data Retention'),
  ];

  return (
    <main className="min-h-screen bg-[#F8FAFC] font-sans text-slate-800 flex flex-col selection:bg-[#0D9488] selection:text-white">
      <MMCNavigation />

      {/* Hero */}
      <section className="pt-32 md:pt-40 pb-20 md:pb-28 bg-[#0F172A] text-white border-b border-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-900/20 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 md:px-12 text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/90 border border-teal-500/30">
            <Activity className="w-4 h-4 text-[#0D9488]" />
            <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-widest text-teal-300 font-sans">
              MISSIONARY CARE · {getTranslation('INFRAESTRUCTURA DE RETAGUARDIA', 'INFRAESTRUTURA DE RETAGUARDA', 'SUPPORT INFRASTRUCTURE')}
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white tracking-tight font-extrabold">
            {branchTitle}
          </h1>

          <p className="text-base sm:text-xl text-[#0D9488] font-semibold tracking-wide uppercase">
            {getTranslation('Cuidamos de quienes fueron enviados.', 'Cuidamos de quem foi enviado.', 'We care for those who were sent.')}
          </p>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed font-sans">
            {getTranslation(
              'Una infraestructura de prevención, orientación, resiliencia, seguridad y soporte profesional para misioneros, trabajadores transculturales y sus familias.',
              'Uma infraestrutura de prevenção, orientação, resiliência, segurança e suporte profissional para missionários, trabalhadores transculturais e suas famílias.',
              'An infrastructure of prevention, guidance, resilience, safety, and professional support for missionaries, cross-cultural workers, and their families.'
            )}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <MMCPrimaryCTA href="/contact">
              {getTranslation('Acceder a la Retaguardia', 'Acessar a Retaguarda', 'Access Support')}
            </MMCPrimaryCTA>
          </div>
        </div>
      </section>

      {/* Care Overview Visual Banners */}
      <section className="bg-white py-12 px-6 md:px-12 border-b border-slate-200">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-md overflow-hidden border border-slate-200 shadow-md aspect-[16/10]">
            <img
              src="/images/logistica%20(6).jpg"
              alt="Cuidado de Campo e Retaguarda Missionária"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="rounded-md overflow-hidden border border-slate-200 shadow-md aspect-[16/10]">
            <img
              src="/images/logistica%20(3).jpg"
              alt="Escalonamento de Suporte e Cuidado Especializado"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Modelo Asistencial de 6 Niveles */}
      <section className="py-20 md:py-28 px-6 md:px-12 bg-white border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#0D9488] bg-teal-50 px-3.5 py-1 rounded-xs border border-teal-100 font-sans inline-block">
              {getTranslation('MODELO ASISTENCIAL', 'MODELO ASSISTENCIAL', 'CARE DELIVERY MODEL')}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-[#0F172A] font-extrabold tracking-tight">
              {getTranslation('Seis Niveles de Cuidado y Escalamiento', 'Seis Níveis de Cuidado e Escalonamento', 'Six Levels of Care & Escalation')}
            </h2>
            <p className="text-slate-600 text-sm md:text-base font-sans">
              {getTranslation(
                'Una escala estructurada y gradual que responde desde la prevención hasta emergencias críticas.',
                'Uma escala estruturada e gradual que responde desde a prevenção até emergências críticas.',
                'A structured, graded scale responding from prevention to critical emergencies.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {levels.map((lvl, idx) => (
              <div key={idx} className="p-7 rounded-md bg-[#F8FAFC] border border-slate-200/80 space-y-3.5 hover:border-[#0D9488] transition-all shadow-xs">
                <span className="text-xs font-black text-[#0D9488] px-2.5 py-1 bg-white rounded-xs border border-slate-200 inline-block font-sans">
                  {lvl.num}
                </span>
                <h3 className="font-heading font-bold text-lg text-[#0F172A]">
                  {lvl.title}
                </h3>
                <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-sans">
                  {lvl.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPSEC Module */}
      <section className="py-20 px-6 md:px-12 bg-[#0F172A] text-white">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800 rounded-xs text-[#0D9488] text-xs font-bold uppercase tracking-wider font-sans">
              <Lock className="w-3.5 h-3.5" />
              HEALTHCARE OPSEC
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              {getTranslation('Cuidar sin Exponer', 'Cuidar sem Expor', 'Care without Exposure')}
            </h2>
            <p className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto font-sans leading-relaxed">
              {getTranslation(
                'La protección de la persona, de la familia, del equipo y del contexto misionero forma parte integral del cuidado.',
                'A proteção da pessoa, da família, da equipe e do contexto missionário faz parte do cuidado.',
                'The protection of the person, family, team, and missionary context is an essential part of care.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 pt-4">
            {opsecPrinciples.map((principle, idx) => (
              <div key={idx} className="bg-[#1E293B] border border-slate-700/80 p-4 rounded-md flex items-center gap-2.5 shadow-sm">
                <ShieldCheck className="w-4 h-4 text-[#0D9488] shrink-0" />
                <span className="text-xs font-semibold text-slate-200 font-sans">{principle}</span>
              </div>
            ))}
          </div>

          <div className="pt-6 text-center">
            <MMCPrimaryCTA href="/contact">
              {getTranslation('Acceder a la Retaguardia', 'Acessar a Retaguarda', 'Access Support')}
            </MMCPrimaryCTA>
          </div>
        </div>
      </section>

      <MMCFooter />
    </main>
  );
}
