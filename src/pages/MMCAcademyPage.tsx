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
  GraduationCap,
  BookOpen,
  ShieldCheck,
  Cpu,
  HeartPulse,
  Award,
  Users,
  ArrowRight,
} from 'lucide-react';

export function MMCAcademyPage() {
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
            <GraduationCap className="w-4 h-4 text-[#0D9488]" />
            <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-widest text-teal-300 font-sans">
              MMC ACADEMY · {getTranslation('UNIDAD EDUCACIONAL', 'UNIDADE EDUCACIONAL', 'EDUCATIONAL UNIT')}
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white tracking-tight font-extrabold">
            {getTranslation(
              'Preparar personas también es cuidar.',
              'Preparar pessoas também é cuidar.',
              'Equipping people is also care.'
            )}
          </h1>

          <p className="text-base sm:text-xl text-[#0D9488] font-semibold tracking-wide uppercase">
            {getTranslation(
              'Formación para profesionales, misioneros y equipos que sirven en contextos transculturales.',
              'Formação para profissionais, missionários e equipes que servem em contextos transculturais.',
              'Training for professionals, missionaries, and teams serving in cross-cultural contexts.'
            )}
          </p>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed font-sans">
            {getTranslation(
              'MMC Academy desarrolla conocimiento, competencia y preparación para situaciones de salud, misión, seguridad y cuidado transcultural.',
              'A MMC Academy desenvolve conhecimento, competência e preparação para situações de saúde, missão, segurança e cuidado transcultural.',
              'MMC Academy develops knowledge, competence, and preparation for health, mission, security, and cross-cultural care situations.'
            )}
          </p>
        </div>
      </section>

      {/* FEATURED COURSE — CURSO FUNDACIONAL 01: MEDICINA Y MISIÓN */}
      <section className="py-20 md:py-24 px-6 md:px-12 bg-white border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#0D9488] bg-teal-50 px-3.5 py-1 rounded-xs border border-teal-100 font-sans inline-block">
              {getTranslation('CURSO DESTACADO', 'CURSO EM DESTAQUE', 'FEATURED COURSE')}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-[#0F172A] font-extrabold tracking-tight">
              {getTranslation('Curso Fundacional 01', 'Curso Fundacional 01', 'Foundational Course 01')}
            </h2>
            <p className="text-slate-600 text-sm md:text-base font-sans">
              {getTranslation(
                'Formación interdisciplinaria para comprender al ser humano, cuidar con excelencia y servir en misión.',
                'Formação interdisciplinar para compreender o ser humano, cuidar com excelência e servir em missão.',
                'Interdisciplinary training to understand the human person, care with excellence, and serve in mission.'
              )}
            </p>
          </div>

          <div className="bg-[#0F172A] text-white rounded-md border border-slate-700/80 p-8 sm:p-12 relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-teal-500/30 text-xs font-bold uppercase tracking-wider text-teal-300">
                <GraduationCap className="w-3.5 h-3.5" />
                MMC ACADEMY · CURSO FUNDACIONAL 01
              </div>

              <div className="space-y-2">
                <h3 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
                  {getTranslation('Medicina y Misión', 'Medicina e Missão', 'Medicine & Mission')}
                </h3>
                <p className="text-base sm:text-xl text-teal-400 font-sans font-semibold">
                  {getTranslation(
                    '“Una visión cristiana de la salud, la ciencia y el ser humano”',
                    '“Uma visão cristã da saúde, da ciência e do ser humano”',
                    '“A Christian perspective on health, science, and the human being”'
                  )}
                </p>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans max-w-2xl font-normal">
                {getTranslation(
                  'Explora cómo nuestra comprensión del ser humano transforma nuestra manera de comprender la salud, la enfermedad, el sufrimiento, la medicina, la bioética, la misión y la inteligencia artificial.',
                  'Explora como a nossa compreensão do ser humano transforma a nossa maneira de compreender a saúde, a doença, o sofrimento, a medicina, a bioética, a missão e a inteligência artificial.',
                  'Explores how our understanding of the human person transforms our understanding of health, disease, suffering, medicine, bioethics, missions, and artificial intelligence.'
                )}
              </p>

              {/* Metadata Badges */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2 text-xs font-semibold text-slate-300 font-sans">
                <span className="px-3 py-1.5 rounded-xs bg-[#1E293B] border border-slate-700">
                  {getTranslation('21 Lecciones', '21 Lições', '21 Lessons')}
                </span>
                <span className="px-3 py-1.5 rounded-xs bg-[#1E293B] border border-slate-700">
                  {getTranslation('7 Módulos', '7 Módulos', '7 Modules')}
                </span>
                <span className="px-3 py-1.5 rounded-xs bg-[#1E293B] border border-slate-700">
                  Español
                </span>
                <span className="px-3 py-1.5 rounded-xs bg-[#1E293B] border border-slate-700">
                  {getTranslation('Nivel Fundacional', 'Nível Fundacional', 'Foundational Level')}
                </span>
                <span className="px-3 py-1.5 rounded-xs bg-teal-950/60 border border-teal-500/40 text-teal-300">
                  Medicina · Fe · Ciencia · Ética · Misión
                </span>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
                <Link
                  to="/academy/medicina-y-mision"
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#0D9488] hover:bg-teal-600 text-white font-bold text-xs tracking-widest uppercase transition-all rounded-xs shadow-md inline-flex items-center justify-center gap-2"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{getTranslation('Explorar el Curso', 'Explorar o Curso', 'Explore Course')}</span>
                </Link>
                <a
                  href="https://youtube.com/playlist?list=PLW5K2DQoyeEU&si=GVRhmnYR22jWktHc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-8 py-3.5 bg-transparent hover:bg-white/10 text-white border border-slate-600 hover:border-slate-400 font-bold text-xs tracking-widest uppercase transition-all rounded-xs shadow-sm inline-flex items-center justify-center gap-2"
                >
                  <span>{getTranslation('Ver la Serie', 'Ver a Série', 'Watch Series')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
            <div className="lg:col-span-4 flex justify-center">
              <div className="rounded-md overflow-hidden border border-teal-500/30 shadow-2xl w-full aspect-[4/3] max-w-sm">
                <img
                  src="/images/media_1786044168090.jpg"
                  alt="Medicina y Misión Curso Fundacional 01"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

      {/* Training Programs Banner */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 -mb-10 pt-10">
        <div className="rounded-md overflow-hidden border border-slate-200 shadow-md aspect-[21/7] max-h-[300px]">
          <img
            src="/images/media_1786044168099.jpg"
            alt="Formação Acadêmica e Preparo Transcultural"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Training Programs */}
      <section className="py-20 md:py-28 px-6 md:px-12 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#0D9488] bg-teal-50 px-3.5 py-1 rounded-xs border border-teal-100 font-sans inline-block">
              {getTranslation('PROGRAMAS FORMATIVOS', 'PROGRAMAS FORMATIVOS', 'TRAINING PROGRAMS')}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-[#0F172A] font-extrabold tracking-tight">
              {getTranslation('Formación para el Cuidado y Soporte Transcultural', 'Formação para Cuidado e Suporte em Contextos Transculturais', 'Training for Cross-Cultural Care & Support')}
            </h2>
            <p className="text-slate-600 text-sm md:text-base font-sans">
              {getTranslation(
                'Espacio de formación para profesionales de salud, estudiantes en discernimiento vocacional y obreros pre-campo.',
                'Espaço de formação para profissionais de saúde, estudantes em discernimento vocacional e obreiros pré-campo.',
                'Training platform for healthcare professionals, students discerning vocation, and pre-field workers.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-md bg-white border border-slate-200/80 hover:border-[#0D9488] transition-all space-y-4 shadow-xs">
              <div className="w-12 h-12 rounded-sm bg-[#0F172A] text-[#0D9488] flex items-center justify-center">
                <HeartPulse className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-xl text-[#0F172A]">
                {getTranslation('Medicina Transcultural y de Campo', 'Medicina Transcultural e de Campo', 'Transcultural & Field Medicine')}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed font-sans">
                {getTranslation(
                  'Adaptación clínica, epidemiología contextual, enfermedades tropicales y comunicación médica intercultural.',
                  'Adaptação clínica, epidemiologia contextual, doenças tropicais e comunicação médica intercultural.',
                  'Clinical adaptation, contextual epidemiology, tropical diseases, and intercultural healthcare communication.'
                )}
              </p>
            </div>

            <div className="p-8 rounded-md bg-white border border-slate-200/80 hover:border-[#0D9488] transition-all space-y-4 shadow-xs">
              <div className="w-12 h-12 rounded-sm bg-[#0F172A] text-[#0D9488] flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-xl text-[#0F172A]">
                {getTranslation('Healthcare OPSEC y Privacidad', 'Healthcare OPSEC e Privacidade', 'Healthcare OPSEC & Privacy')}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed font-sans">
                {getTranslation(
                  'Protección de datos médicos, canales encriptados de comunicación clínica y protocolos de seguridad en salud.',
                  'Proteção de dados médicos, canais criptografados de comunicação clínica e protocolos de segurança em saúde.',
                  'Medical data protection, encrypted clinical communication channels, and health security protocols.'
                )}
              </p>
            </div>

            <div className="p-8 rounded-md bg-white border border-slate-200/80 hover:border-[#0D9488] transition-all space-y-4 shadow-xs">
              <div className="w-12 h-12 rounded-sm bg-[#0F172A] text-[#0D9488] flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-xl text-[#0F172A]">
                {getTranslation('Formación para Estudiantes de Salud', 'Formação para Estudantes de Saúde', 'Medical Student Pathways')}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed font-sans">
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
