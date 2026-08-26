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
    <main className="min-h-screen bg-[#F8FAFC] font-sans text-slate-800 flex flex-col selection:bg-[#0D9488] selection:text-white">
      <MMCNavigation />

      {/* Hero */}
      <section className="pt-32 md:pt-40 pb-20 md:pb-28 bg-[#0F172A] text-white border-b border-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-900/20 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 md:px-12 text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/90 border border-teal-500/30">
            <Globe2 className="w-4 h-4 text-[#0D9488]" />
            <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-widest text-teal-300 font-sans">
              ABOUT MMC · {getTranslation('IDENTIDAD INSTITUCIONAL', 'IDENTIDADE INSTITUCIONAL', 'INSTITUTIONAL IDENTITY')}
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white tracking-tight font-extrabold">
            {getTranslation(
              'Una infraestructura construida para servir a los enviados.',
              'Uma infraestrutura construída para servir aos enviados.',
              'An infrastructure built to serve those who were sent.'
            )}
          </h1>

          <p className="text-base sm:text-xl text-[#0D9488] font-semibold tracking-wide uppercase">
            {getTranslation(
              'De la experiencia misionera a la construcción de una red internacional de retaguardia.',
              'Da experiência missionária à construção de uma rede internacional de retaguarda.',
              'From missionary experience to building an international support network.'
            )}
          </p>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed font-sans">
            {getTranslation(
              'Missionary Medical Care es una red internacional cristiana dedicada a fortalecer la salud, la resiliencia y la seguridad de misioneros, trabajadores transculturales y sus familias. La medicina, la ciencia y la tecnología son instrumentos de este propósito. La finalidad es sustentar a aquellos que fueron enviados.',
              'A Missionary Medical Care é uma rede internacional cristã dedicada a fortalecer a saúde, a resiliência e a segurança de missionários, trabalhadores transculturais e suas famílias. A medicina, a ciência e a tecnologia são instrumentos desse propósito. A finalidade é sustentar aqueles que foram enviados.',
              'Missionary Medical Care is an international Christian network dedicated to strengthening the health, resilience, and safety of missionaries, cross-cultural workers, and their families. Healthcare, science, and technology serve this calling to sustain those sent.'
            )}
          </p>
        </div>
      </section>

      {/* About Origins Visual Grid */}
      <section className="bg-white py-12 px-6 md:px-12 border-b border-slate-200">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-md overflow-hidden border border-slate-200 shadow-md aspect-[16/10]">
            <img
              src="/images/media_1786044168316.jpg"
              alt="Fundamentos e História MMC"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="rounded-md overflow-hidden border border-slate-200 shadow-md aspect-[16/10]">
            <img
              src="/images/media_1786044199759.jpg"
              alt="Governança e Responsabilidade Institucional"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Doxological & Institutional Principles */}
      <section className="py-20 md:py-28 px-6 md:px-12 bg-white border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#0D9488] bg-teal-50 px-3.5 py-1 rounded-xs border border-teal-100 font-sans inline-block">
              {getTranslation('FUNDAMENTO', 'FUNDAMENTO', 'FOUNDATION')}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-[#0F172A] font-extrabold tracking-tight">
              {getTranslation('Principios y Vocación Institucional', 'Princípios e Vocação Institucional', 'Institutional Principles & Vocation')}
            </h2>
            <p className="text-slate-600 text-sm md:text-base font-sans">
              {getTranslation(
                'Las misiones son el medio. La adoración a Dios entre todas las naciones es el fin supremo.',
                'As missões são o meio. A adoração a Deus entre todas as nações é o fim supremo.',
                'Missions are the means. God\'s glory and worship among all nations is the ultimate end.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-md bg-[#F8FAFC] border border-slate-200/80 hover:border-[#0D9488] transition-all space-y-4 shadow-xs">
              <div className="w-12 h-12 rounded-sm bg-[#0F172A] text-[#0D9488] flex items-center justify-center">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-xl text-[#0F172A]">
                {getTranslation('Identidad Cristiana y Madurez', 'Identidade Cristã e Maturidade', 'Christian Identity & Vocation')}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed font-sans">
                {getTranslation(
                  'Reconocemos la medicina y la ciencia como instrumentos pactuales de retaguardia para cooperar con la iglesia y sostener a los enviados.',
                  'Reconhecemos a medicina e a ciência como instrumentos pactuais de retaguarda para cooperar com a igreja e sustentar os enviados.',
                  'We recognize healthcare and science as instruments to cooperate with the church in sustaining those who were sent.'
                )}
              </p>
            </div>

            <div className="p-8 rounded-md bg-[#F8FAFC] border border-slate-200/80 hover:border-[#0D9488] transition-all space-y-4 shadow-xs">
              <div className="w-12 h-12 rounded-sm bg-[#0F172A] text-[#0D9488] flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-xl text-[#0F172A]">
                {getTranslation('Excelencia y Rigor Científico', 'Excelência e Rigor Científico', 'Excellence & Scientific Rigor')}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed font-sans">
                {getTranslation(
                  'Práctica médica basada en evidencia, continua actualización profesional y bioética clínica en todas nuestras orientaciones.',
                  'Prática médica baseada em evidência, constante atualização profissional e bioética clínica em todas as nossas orientações.',
                  'Evidence-based clinical practice, continuous professional training, and clinical bioethics in all our orientations.'
                )}
              </p>
            </div>

            <div className="p-8 rounded-md bg-[#F8FAFC] border border-slate-200/80 hover:border-[#0D9488] transition-all space-y-4 shadow-xs">
              <div className="w-12 h-12 rounded-sm bg-[#0F172A] text-[#0D9488] flex items-center justify-center">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-xl text-[#0F172A]">
                {getTranslation('Cuidar Sin Exponer (OPSEC)', 'Cuidar Sem Expor (OPSEC)', 'Care Without Exposure (OPSEC)')}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed font-sans">
                {getTranslation(
                  'Prudencia operativa absoluta. Minimizamos datos y jamás exponemos identidades ni ubicaciones sensibles de misioneros, familias o equipos.',
                  'Prudência operacional absoluta. Minimizamos dados e jamais expomos identidades ou localizações sensíveis de missionários, famílias ou equipes.',
                  'Absolute operational prudence. We minimize data and never expose identities or sensitive locations of patients or field workers.'
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Timeline */}
      <section className="py-20 md:py-28 px-6 md:px-12 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-300 bg-[#0F172A] px-3 py-1 rounded-xs font-sans inline-block">
              {getTranslation('HISTORIA INSTITUCIONAL', 'HISTÓRIA INSTITUCIONAL', 'INSTITUTIONAL TIMELINE')}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-[#0F172A] tracking-tight font-extrabold">
              {getTranslation('Trayectoria de Maduración', 'Trajetória de Maturação', 'Path of Institutional Maturation')}
            </h2>
            <p className="text-slate-600 text-sm md:text-base font-sans">
              {getTranslation(
                'De la asistencia local en el terreno a una red internacional consolidada.',
                'Da assistência local no terreno a uma rede internacional consolidada.',
                'From local field assistance to a consolidated international network.'
              )}
            </p>
          </div>

          <div className="space-y-4">
            {timeline.map((item, idx) => (
              <div key={idx} className="p-7 rounded-md bg-white border border-slate-200/90 hover:border-[#0D9488] transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
                <div className="md:w-36 shrink-0">
                  <span className="font-heading text-xl md:text-2xl text-[#0D9488] font-bold">
                    {item.years}
                  </span>
                </div>
                <div className="flex-1 space-y-1">
                  <h3 className="font-heading font-bold text-lg text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-sans">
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
