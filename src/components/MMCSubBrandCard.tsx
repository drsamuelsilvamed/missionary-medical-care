import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Activity, GraduationCap, Users, Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export type SubBrandType = 'CARE' | 'ACADEMY' | 'NETWORK' | 'RESEARCH';

interface MMCSubBrandCardProps {
  type: SubBrandType;
  className?: string;
}

export function MMCSubBrandCard({ type, className = '' }: MMCSubBrandCardProps) {
  const { language } = useLanguage();

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  const config = {
    CARE: {
      to: '/care',
      branchTitle: getTranslation('MMC CUIDADO', 'MMC CUIDADO', 'MMC CARE'),
      descriptor: getTranslation('Salud, educación y coordinación responsable', 'Saúde, educação e coordenação responsável', 'Healthcare, education & responsible coordination'),
      description: getTranslation(
        'Sustentamos la salud física y la resiliencia médica de quienes sirven en contextos transculturales mediante telemedicina, orientación preventiva y coordinación clínica.',
        'Sustentamos a saúde física e a resiliência médica de quem serve em contextos transculturais por meio de telemedicina, orientação preventiva e coordenação clínica.',
        'We sustain the physical health and medical resilience of cross-cultural workers through telemedicine, preventive guidance, and clinical coordination.'
      ),
      icon: Activity,
      cta: getTranslation('Conocer MMC Cuidado', 'Conhecer MMC Cuidado', 'Explore MMC Care'),
      tag: getTranslation('Soporte Clínico', 'Suporte Clínico', 'Clinical Support'),
    },
    ACADEMY: {
      to: '/resources',
      branchTitle: getTranslation('MMC ACADEMIA', 'MMC ACADEMIA', 'MMC ACADEMIA'),
      descriptor: getTranslation('Educación, medicina transcultural y formación', 'Educação, medicina transcultural e formação', 'Education, cross-cultural medicine & training'),
      description: getTranslation(
        'Capacitamos a misioneros, iglesias y profesionales de la salud con rigor científico, bioética, ciberseguridad en salud y medicina transcultural aplicada.',
        'Capacitamos missionários, igrejas e profissionais de saúde com rigor científico, bioética, cibersegurança em saúde e medicina transcultural aplicada.',
        'We equip missionaries, churches, and healthcare professionals with scientific rigor, bioethics, healthcare OPSEC, and cross-cultural medicine.'
      ),
      icon: GraduationCap,
      cta: getTranslation('Conocer MMC Academia', 'Conhecer MMC Academia', 'Explore MMC Academia'),
      tag: getTranslation('Formación', 'Formação', 'Training & Education'),
    },
    NETWORK: {
      to: '/network',
      branchTitle: getTranslation('MMC RED', 'MMC REDE', 'MMC NETWORK'),
      descriptor: getTranslation('Conexión, profesionales, iglesias y alianzas', 'Conexão, profissionais, igrejas e parcerias', 'Connection, professionals, churches & partnerships'),
      description: getTranslation(
        'Conectamos a obreros de campo con profesionales de la salud, iglesias enviadoras y organizaciones aliadas. Ningún misionero debe enfrentar desafíos médicos en soledad.',
        'Conectamos obreiros de campo com profissionais de saúde, igrejas enviadoras e organizações parceiras. Nenhum missionário deve enfrentar desafios médicos sozinho.',
        'Connecting field workers with healthcare professionals, sending churches, and partner organizations. No missionary should face medical challenges alone.'
      ),
      icon: Users,
      cta: getTranslation('Conocer MMC Red', 'Conhecer MMC Rede', 'Explore MMC Network'),
      tag: getTranslation('Comunidad y Alianzas', 'Comunidade e Parcerias', 'Community & Network'),
    },
    RESEARCH: {
      to: '/research',
      branchTitle: getTranslation('MMC INVESTIGACIÓN', 'MMC PESQUISA', 'MMC RESEARCH'),
      descriptor: getTranslation('Evidencia científica, salud global e innovación', 'Evidência científica, saúde global e inovação', 'Scientific evidence, global health & innovation'),
      description: getTranslation(
        'Investigamos las realidades de salud de los obreros transculturales, evaluamos impacto y desarrollamos modelos de atención médica segura adaptados al campo.',
        'Pesquisamos as realidades de saúde dos obreiros transculturais, avaliamos impacto e desenvolvemos modelos de atenção médica segura adaptados ao campo.',
        'We study cross-cultural worker health realities, evaluate impact, and develop secure healthcare delivery models adapted to the field.'
      ),
      icon: Search,
      cta: getTranslation('Conocer MMC Investigación', 'Conhecer MMC Pesquisa', 'Explore MMC Research'),
      tag: getTranslation('Ciencia y Evidencia', 'Ciência e Evidência', 'Science & Evidence'),
    },
  }[type];

  const Icon = config.icon;

  return (
    <div className={`group bg-white rounded-md border border-slate-200/90 hover:border-[#0D9488] p-8 md:p-9 flex flex-col justify-between transition-all duration-300 hover:shadow-lg relative overflow-hidden ${className}`}>
      
      {/* Top Tag & Icon */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 bg-slate-100 px-3 py-1 rounded-xs border border-slate-200/70 font-sans">
            {config.tag}
          </span>
          <div className="w-11 h-11 rounded-sm bg-[#0F172A] text-[#0D9488] flex items-center justify-center group-hover:bg-[#0D9488] group-hover:text-white transition-all shadow-xs">
            <Icon className="w-5 h-5" />
          </div>
        </div>

        {/* Master Brand Linkage */}
        <div className="mb-3">
          <div className="flex items-baseline gap-2">
            <span className="font-heading font-extrabold text-2xl md:text-3xl text-[#0F172A] tracking-tight">
              {config.branchTitle}
            </span>
          </div>
          <p className="text-xs font-semibold text-[#0D9488] uppercase tracking-wider mt-1.5 font-sans">
            {config.descriptor}
          </p>
        </div>

        {/* Description */}
        <p className="text-slate-600 text-sm md:text-[15px] font-normal leading-relaxed mt-4 font-sans">
          {config.description}
        </p>
      </div>

      {/* Action Footer */}
      <div className="pt-6 mt-8 border-t border-slate-100 flex items-center justify-between">
        <Link
          to={config.to}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F172A] group-hover:text-[#0D9488] transition-colors font-sans"
        >
          <span>{config.cta}</span>
          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
