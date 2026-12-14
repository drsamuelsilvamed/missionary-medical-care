import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

interface MMCLogoProps {
  variant?: 'light' | 'dark';
  subBrand?: 'CARE' | 'ACADEMY' | 'NETWORK' | 'RESEARCH';
  showDescriptor?: boolean;
  className?: string;
}

export function MMCLogo({
  variant = 'light',
  subBrand,
  showDescriptor = true,
  className = '',
}: MMCLogoProps) {
  const { language } = useLanguage();

  const getDescriptor = () => {
    if (language === 'PT') return 'EDUCAÇÃO E RESILIÊNCIA EM SAÚDE MISSIONÁRIA';
    if (language === 'EN') return 'MISSIONARY HEALTH EDUCATION & RESILIENCE';
    return 'EDUCACIÓN Y RESILIENCIA EN SALUD MISIONERA';
  };

  const getSubBrandLabel = () => {
    if (!subBrand) return null;
    if (subBrand === 'CARE') {
      if (language === 'PT') return 'CUIDADO';
      if (language === 'EN') return 'CARE';
      return 'ATENCIÓN';
    }
    if (subBrand === 'ACADEMY') {
      if (language === 'PT') return 'ACADEMIA';
      if (language === 'EN') return 'ACADEMIA';
      return 'ACADEMIA';
    }
    if (subBrand === 'NETWORK') {
      if (language === 'PT') return 'REDE';
      if (language === 'EN') return 'NETWORK';
      return 'RED';
    }
    if (subBrand === 'RESEARCH') {
      if (language === 'PT') return 'PESQUISA';
      if (language === 'EN') return 'RESEARCH';
      return 'INVESTIGACIÓN';
    }
    return subBrand;
  };

  const textColor = variant === 'dark' ? 'text-[#0F172A]' : 'text-white';
  const subTextColor = variant === 'dark' ? 'text-slate-600' : 'text-slate-300';
  const descriptorColor = variant === 'dark' ? 'text-[#0D9488]' : 'text-teal-400';
  const emblemBg = variant === 'dark' ? 'bg-[#0F172A] border-slate-700' : 'bg-[#0F172A] border-teal-500/40';

  return (
    <Link to="/" className={`inline-flex items-center gap-3 group select-none ${className}`}>
      {/* Emblem / Monogram */}
      <div className="relative flex items-center justify-center shrink-0">
        <div className={`w-10 h-10 md:w-11 md:h-11 rounded-sm ${emblemBg} border flex items-center justify-center shadow-sm group-hover:border-[#0D9488] transition-colors`}>
          <span className="font-heading font-black text-lg md:text-xl tracking-tighter text-white">
            M<span className="text-[#0D9488] group-hover:text-teal-300 transition-colors">M</span>C
          </span>
        </div>
      </div>

      {/* Typography Hierarchy (v3.0) */}
      <div className="flex flex-col text-left leading-tight">
        <div className="flex items-center gap-2">
          <span className={`font-heading font-extrabold text-xl md:text-2xl tracking-tight ${textColor}`}>
            MMC
          </span>
          {subBrand && (
            <span className="font-sans font-bold text-[10px] md:text-xs tracking-widest px-2 py-0.5 rounded-xs bg-[#0D9488]/15 text-[#0D9488] border border-[#0D9488]/30 uppercase">
              {getSubBrandLabel()}
            </span>
          )}
        </div>

        <span className={`text-[11px] md:text-xs font-semibold tracking-wider uppercase font-sans ${subTextColor}`}>
          Missionary Medical Care
        </span>

        {showDescriptor && !subBrand && (
          <span className={`text-[8.5px] md:text-[9.5px] tracking-widest uppercase font-semibold font-sans pt-0.5 ${descriptorColor}`}>
            {getDescriptor()}
          </span>
        )}
      </div>
    </Link>
  );
}
