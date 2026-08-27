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

  return (
    <main className="min-h-screen bg-[#F8FAFC] font-sans text-slate-800 flex flex-col selection:bg-[#0D9488] selection:text-white">
      <MMCNavigation />

      {/* Hero */}
      <section className="pt-32 md:pt-40 pb-20 md:pb-28 bg-[#0F172A] text-white border-b border-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-900/20 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 md:px-12 text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/90 border border-teal-500/30">
            <Search className="w-4 h-4 text-[#0D9488]" />
            <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-widest text-teal-300 font-sans">
              MMC RESEARCH · {getTranslation('UNIDAD CIENTÍFICA', 'UNIDADE CIENTÍFICA', 'SCIENTIFIC UNIT')}
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white tracking-tight font-extrabold">
            {getTranslation(
              'Ciencia al servicio de la misión.',
              'Ciência a serviço da missão.',
              'Science in service of mission.'
            )}
          </h1>

          <p className="text-base sm:text-xl text-[#0D9488] font-semibold tracking-wide uppercase">
            {getTranslation(
              'Investigación, innovación y evidencia para fortalecer el cuidado de personas en contextos transculturales.',
              'Pesquisa, inovação e evidência para fortalecer o cuidado de pessoas que vivem e trabalham em contextos transculturais complexos.',
              'Research, innovation, and evidence to strengthen care in complex cross-cultural contexts.'
            )}
          </p>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed font-sans">
            {getTranslation(
              'MMC Research desarrolla conocimiento aplicado en salud misionera, medicina transcultural, telesalud, seguridad, tecnología y resiliencia.',
              'A MMC Research desenvolve conhecimento aplicado em saúde missionária, medicina transcultural, telessaúde, segurança, tecnologia e resiliência.',
              'MMC Research develops applied knowledge in missionary health, cross-cultural medicine, telehealth, security, technology, and resilience.'
            )}
          </p>
        </div>
      </section>

      {/* Research Visual Grid */}
      <section className="bg-white py-12 px-6 md:px-12 border-b border-slate-200">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-md overflow-hidden border border-slate-200 shadow-md aspect-[16/10]">
            <img
              src="/images/logistica%20(5).jpg"
              alt="Pesquisa Científica e Modelos de Saúde"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="rounded-md overflow-hidden border border-slate-200 shadow-md aspect-[16/10]">
            <img
              src="/images/logistica%20(4).jpg"
              alt="Saúde Digital Assistiva e Inovação"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Research Lines */}
      <section className="py-20 md:py-28 px-6 md:px-12 bg-white border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#0D9488] bg-teal-50 px-3.5 py-1 rounded-xs border border-teal-100 font-sans inline-block">
              {getTranslation('LÍNEAS CIENTÍFICAS', 'LINHAS CIENTÍFICAS', 'RESEARCH LINES')}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-[#0F172A] font-extrabold tracking-tight">
              {getTranslation('Generación de Evidencia y Modelos Basados en Ciencia', 'Geração de Evidência e Modelos Baseados em Ciência', 'Evidence Generation & Science-Based Models')}
            </h2>
            <p className="text-slate-600 text-sm md:text-base font-sans">
              {getTranslation(
                'Producción académica e innovación tecnológica para optimizar los sistemas de retaguardia y salud en el campo.',
                'Produção acadêmica e inovação tecnológica para otimizar os sistemas de retaguarda e saúde no campo.',
                'Academic research and technological innovation to optimize support and healthcare systems in the field.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-md bg-[#F8FAFC] border border-slate-200/80 hover:border-[#0D9488] transition-all space-y-4 shadow-xs">
              <div className="w-12 h-12 rounded-sm bg-[#0F172A] text-[#0D9488] flex items-center justify-center">
                <Microscope className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-xl text-[#0F172A]">
                {getTranslation('Field Worker Health Model', 'Field Worker Health Model', 'Field Worker Health Model')}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed font-sans">
                {getTranslation(
                  'Estudios sobre factores de permanencia, epidemiología de campo y necesidades clínicas de obreros transculturales.',
                  'Estudos sobre fatores de permanência, epidemiologia de campo e necessidades clínicas de obreiros transculturais.',
                  'Studies on worker resilience factors, field epidemiology, and clinical needs of cross-cultural personnel.'
                )}
              </p>
            </div>

            <div className="p-8 rounded-md bg-[#F8FAFC] border border-slate-200/80 hover:border-[#0D9488] transition-all space-y-4 shadow-xs">
              <div className="w-12 h-12 rounded-sm bg-[#0F172A] text-[#0D9488] flex items-center justify-center">
                <LineChart className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-xl text-[#0F172A]">
                {getTranslation('Evaluación de Impacto en Telesalud', 'Avaliação de Impacto em Telessaúde', 'Telehealth Impact Evaluation')}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed font-sans">
                {getTranslation(
                  'Medición de efectividad en consultas remotas, reducción de evacuaciones innecesarias y optimización de recursos sanitarios.',
                  'Medição de eficácia em consultas remotas, redução de evacuações desnecessárias e otimização de recursos sanitários.',
                  'Effectiveness measurement in remote care, reduction of avoidable evacuations, and healthcare resource optimization.'
                )}
              </p>
            </div>

            <div className="p-8 rounded-md bg-[#F8FAFC] border border-slate-200/80 hover:border-[#0D9488] transition-all space-y-4 shadow-xs">
              <div className="w-12 h-12 rounded-sm bg-[#0F172A] text-[#0D9488] flex items-center justify-center">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-xl text-[#0F172A]">
                {getTranslation('Tecnologías Offline-First e IA en Salud', 'Tecnologias Offline-First e IA em Saúde', 'Offline-First Tech & Clinical AI')}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed font-sans">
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
