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
import { MMCPrimaryCTA } from '../components/MMCPrimaryCTA';
import {
  Users,
  Building,
  Heart,
  Stethoscope,
  ShieldCheck,
  UserCheck,
  ArrowRight,
  Handshake,
} from 'lucide-react';

export function MMCNetworkPage() {
  const { language } = useLanguage();

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  const pillars = [
    {
      icon: Stethoscope,
      title: getTranslation('Profesionales', 'Profissionais', 'Professionals'),
      desc: getTranslation(
        'Profesionales calificados que contribuyen a la red de soporte y acompañamiento.',
        'Profissionais qualificados que contribuem para a rede de suporte.',
        'Qualified professionals contributing to the support network.'
      ),
    },
    {
      icon: Building,
      title: getTranslation('Iglesias', 'Igrejas', 'Churches'),
      desc: getTranslation(
        'Iglesias que envían, acompañan, sostienen y cuidan a sus misioneros.',
        'Igrejas que enviam, acompanham, sustentam e cuidam de seus missionários.',
        'Churches that send, accompany, sustain, and care for their missionaries.'
      ),
    },
    {
      icon: ShieldCheck,
      title: getTranslation('Organizaciones', 'Organizações', 'Organizations'),
      desc: getTranslation(
        'Agencias y estructuras misioneras que fortalecen la retaguardia de sus equipos.',
        'Agências e estruturas missionárias que fortalecem a retaguarda de suas equipes.',
        'Agencies and missionary structures that strengthen support for their teams.'
      ),
    },
    {
      icon: Handshake,
      title: getTranslation('Aliados', 'Parceiros', 'Partners'),
      desc: getTranslation(
        'Instituciones y organizaciones que contribuyen a tecnología, investigación, formación y sostenibilidad.',
        'Instituições e organizações que contribuem para tecnologia, pesquisa, formação e sustentabilidade.',
        'Institutions and organizations contributing to technology, research, education, and sustainability.'
      ),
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
            <Users className="w-4 h-4 text-[#0D9488]" />
            <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-widest text-teal-300 font-sans">
              MMC NETWORK · {getTranslation('UNIDAD DE ARTICULACIÓN', 'UNIDADE DE ARTICULAÇÃO', 'COLLABORATION UNIT')}
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white tracking-tight font-extrabold">
            {getTranslation(
              'Una red para sostener a los enviados.',
              'Uma rede para sustentar os enviados.',
              'A network to sustain those who were sent.'
            )}
          </h1>

          <p className="text-base sm:text-xl text-[#0D9488] font-semibold tracking-wide uppercase">
            {getTranslation(
              'Profesionales, iglesias, organizaciones y aliados trabajando juntos por la salud, resiliencia y seguridad misionera.',
              'Profissionais, igrejas, organizações e parceiros trabalhando juntos pela saúde, resiliência e segurança missionária.',
              'Professionals, churches, organizations, and partners working together for missionary health, resilience, and safety.'
            )}
          </p>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed font-sans">
            {getTranslation(
              'Ningún obrero transcultural debe enfrentar desafíos de salud o crisis en soledad. Articulamos recursos y personas para garantizar una retaguardia robusta.',
              'Nenhum obreiro transcultural deve enfrentar desafios de saúde ou crise sozinho. Articulamos recursos e pessoas para garantir uma retaguarda robusta.',
              'No cross-cultural worker should face health challenges or crises alone. We unite resources and people to ensure a resilient support network.'
            )}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <MMCPrimaryCTA href="/volunteer">
              {getTranslation('Unirme a la Red', 'Unir-me à Rede', 'Join the Network')}
            </MMCPrimaryCTA>
          </div>
        </div>
      </section>

      {/* Network Collaboration Banner */}
      <section className="bg-white py-10 px-6 md:px-12 border-b border-slate-200">
        <div className="max-w-5xl mx-auto">
          <div className="rounded-md overflow-hidden border border-slate-200 shadow-md aspect-[21/9]">
            <img
              src="/images/media_1786044168110.jpg"
              alt="Rede Internacional de Cuidado e Colaboração"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Network Pillars */}
      <section className="py-20 md:py-28 px-6 md:px-12 bg-white border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#0D9488] bg-teal-50 px-3.5 py-1 rounded-xs border border-teal-100 font-sans inline-block">
              {getTranslation('PILARES DE ARTICULACIÓN', 'PILARES DE ARTICULAÇÃO', 'STRATEGIC PILLARS')}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-[#0F172A] font-extrabold tracking-tight">
              {getTranslation('Comunidad, Profesionales y Alianzas', 'Comunidade, Profissionais e Parcerias', 'Community, Professionals & Partnerships')}
            </h2>
            <p className="text-slate-600 text-sm md:text-base font-sans">
              {getTranslation(
                'Articulando esfuerzos entre la iglesia local, las agencias enviadoras y los profesionales.',
                'Articulando esforços entre a igreja local, as agências enviadoras e os profissionais.',
                'Uniting efforts between local churches, sending agencies, and professionals.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div key={idx} className="p-8 rounded-md bg-[#F8FAFC] border border-slate-200/80 hover:border-[#0D9488] transition-all space-y-4 shadow-xs flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-sm bg-[#0F172A] text-[#0D9488] flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-heading font-bold text-xl text-[#0F172A]">
                      {pillar.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed font-sans">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

            {/* Sending Agencies Synergy Banner */}
      <section className="py-12 px-6 md:px-12 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-4xl mx-auto space-y-4 text-center">
          <div className="rounded-md overflow-hidden border border-slate-200 shadow-md aspect-[21/8]">
            <img
              src="/images/media_1786044168295.jpg"
              alt="Cooperação com Agências Missionárias e Igrejas"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <MMCFooter />
    </main>
  );
}
