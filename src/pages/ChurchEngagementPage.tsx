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
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { GCNNavigation } from "../components/GCNNavigation";
import { GCNFooter } from "../components/GCNFooter";
import { GCNFooterCTA } from "../components/GCNFooterCTA";
import { MMCPrimaryCTA } from "../components/MMCPrimaryCTA";
import { BookOpen, Heart, Globe, Building2 } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { AIBadge } from "../components/AIBadge";

export function ChurchEngagementPage() {
  const { language, t } = useLanguage();

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen font-sans">
      <GCNNavigation />
      {/* Hero */}
      <section className="pt-36 pb-20 px-6 md:px-12 bg-[#0F172A] text-white border-b border-slate-800">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/90 border border-teal-500/30">
            <Building2 className="w-4 h-4 text-[#0D9488]" />
            <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-widest text-teal-300 font-sans">
              CHURCH ENGAGEMENT · {getTranslation('COMPROMISO CON LA IGLESIA', 'COMPROMISSO COM A IGREJA', 'CHURCH ENGAGEMENT')}
            </span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold text-white tracking-tight leading-tight"
          >
            {getTranslation(
              'La iglesia envía. La iglesia acompaña.',
              'A igreja envia. A igreja acompanha.',
              'The church sends. The church sustains.'
            )}
          </motion.h1>

          <p className="text-base sm:text-xl text-[#0D9488] font-semibold tracking-wide uppercase">
            {getTranslation(
              'La retaguardia misionera también es responsabilidad de la comunidad que envía.',
              'A retaguarda missionária também é responsabilidade da comunidade que envia.',
              'Missionary support is also the responsibility of the sending community.'
            )}
          </p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-sans leading-relaxed font-normal"
          >
            {getTranslation(
              'MMC ayuda a iglesias y estructuras misioneras a desarrollar una cultura de cuidado, preparación, seguridad y acompañamiento de sus trabajadores transculturales.',
              'A MMC ajuda igrejas e estruturas missionárias a desenvolver uma cultura de cuidado, preparação, segurança e acompanhamento de seus trabalhadores transculturais.',
              'MMC equips churches and mission organizations to build a culture of care, preparation, security, and ongoing support for their workers.'
            )}
          </motion.p>

          <div className="pt-2">
            <MMCPrimaryCTA href="/contact">
              {getTranslation('Conversar con MMC', 'Conversar com a MMC', 'Talk with MMC')}
            </MMCPrimaryCTA>
          </div>
        </div>
      </section>
      {/* Fundamento Bíblico */}
      <section className="py-20 px-6 md:px-12 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-heading text-[#0F172A] font-extrabold tracking-tight">
            {t("gcn.biblical.title")}
          </h2>
          <p className="text-lg md:text-xl text-[#0D9488] font-sans font-semibold italic max-w-2xl mx-auto">
            "{t("gcn.biblical.intro")}"
          </p>
          <div className="p-8 bg-white border border-slate-200/90 rounded-md text-left max-w-3xl mx-auto shadow-xs">
            <p className="font-sans text-slate-700 text-lg leading-relaxed font-normal">
              {t("gcn.biblical.passage")}
            </p>
          </div>
          <div className="max-w-3xl mx-auto relative rounded-md overflow-hidden shadow-md border border-slate-200/90">
            <img
              src="/images/media_1786044200108.jpg"
              alt="Iglesia y Misión"
              className="w-full h-64 object-cover"
            />
            <AIBadge />
          </div>
        </div>
      </section>
      {/* The 3 Axes */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-[#0F172A] mb-4 tracking-tight">
              {t("church.axes.title")}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#F8FAFC] p-8 rounded-md border border-slate-200/80 hover:border-[#0D9488] transition-all text-center shadow-xs">
              <BookOpen className="w-12 h-12 text-[#0D9488] mx-auto mb-4" />
              <h3 className="text-xl font-heading font-bold text-[#0F172A] mb-3">
                {t("church.axes.pray.title")}
              </h3>
              <p className="text-slate-600 text-sm font-sans leading-relaxed">
                {t("church.axes.pray.desc")}
              </p>
            </div>
            <div className="bg-[#F8FAFC] p-8 rounded-md border border-slate-200/80 hover:border-[#0D9488] transition-all text-center shadow-xs">
              <Heart className="w-12 h-12 text-[#0D9488] mx-auto mb-4" />
              <h3 className="text-xl font-heading font-bold text-[#0F172A] mb-3">
                {t("church.axes.give.title")}
              </h3>
              <p className="text-slate-600 text-sm font-sans leading-relaxed">
                {t("church.axes.give.desc")}
              </p>
            </div>
            <div className="bg-[#F8FAFC] p-8 rounded-md border border-slate-200/80 hover:border-[#0D9488] transition-all text-center shadow-xs">
              <Globe className="w-12 h-12 text-[#0D9488] mx-auto mb-4" />
              <h3 className="text-xl font-heading font-bold text-[#0F172A] mb-3">
                {t("church.axes.go.title")}
              </h3>
              <p className="text-slate-600 text-sm font-sans leading-relaxed">
                {t("church.axes.go.desc")}
              </p>
            </div>
          </div>
        </div>
      </section>
      <GCNFooterCTA /> <GCNFooter />
    </div>
  );
}
