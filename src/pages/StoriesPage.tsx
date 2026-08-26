import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { GCNNavigation } from "../components/GCNNavigation";
import { GCNFooter } from "../components/GCNFooter";
import { GCNFooterCTA } from "../components/GCNFooterCTA";
import { ArrowRight, FileText, HeartPulse } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function StoriesPage() {
  const { language } = useLanguage();

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  return (
    <div className="bg-light-gray min-h-screen font-sans flex flex-col">
      <GCNNavigation />
      
      {/* Hero - Compact Height */}
      <section className="pt-32 pb-12 md:pt-36 md:pb-14 px-6 md:px-12 bg-charcoal text-white border-b border-white/10">
        <div className="max-w-4xl mx-auto pb-4">
        <div className="rounded-md overflow-hidden border border-slate-200 shadow-sm aspect-[21/8]">
          <img
            src="/images/site (3).png"
            alt="Testemunhos e Histórias de Campo"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-heading font-bold mb-4 text-mustard"
          >
            {getTranslation('Historias', 'Histórias', 'Stories')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-base md:text-lg text-gray-200"
          >
            {getTranslation('Testimonios reales del impacto del cuidado misionero.', 'Testemunhos reais do impacto do cuidado missionário.', 'Real testimonies of the impact of missionary care.')}
          </motion.p>
        </div>
      </section>

      {/* Hub Links */}
      <section className="py-16 md:py-20 px-6 md:px-12 bg-white flex-grow">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Stories of Care Link */}
          <Link to="/patient-stories" className="group block">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-light-gray p-8 rounded-sm border border-light-gray h-full flex flex-col transition-all hover:border-[#B8872C] shadow-sm"
            >
              <HeartPulse className="w-10 h-10 text-inst-blue mb-5" />
              <h2 className="text-2xl font-heading font-bold text-charcoal mb-3">
                {getTranslation('Historias de Cuidado', 'Histórias de Cuidado', 'Stories of Care')}
              </h2>
              <p className="text-gray-600 mb-6 font-light text-sm flex-grow">
                {getTranslation('Testimonios de misioneros que recibieron atención médica a través de la red.', 'Testemunhos de missionários que receberam atenção médica através da rede.', 'Testimonies from missionaries who received medical care through the network.')}
              </p>
              <div className="flex items-center text-mustard font-bold uppercase tracking-wider text-xs">
                {getTranslation('LEER HISTORIAS', 'LER HISTÓRIAS', 'READ STORIES')}
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
              </div>
            </motion.div>
          </Link>

          {/* Field Reports Link */}
          <Link to="/reality" className="group block">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-light-gray p-8 rounded-sm border border-light-gray h-full flex flex-col transition-all hover:border-inst-blue shadow-sm"
            >
              <FileText className="w-10 h-10 text-inst-blue mb-5" />
              <h2 className="text-2xl font-heading font-bold text-charcoal mb-3">
                {getTranslation('Realidad del Campo', 'Realidade do Campo', 'Field Reality')}
              </h2>
              <p className="text-gray-600 mb-6 font-light text-sm flex-grow">
                {getTranslation('Conoce los desafíos reales que enfrentan los trabajadores transculturales.', 'Conheça os desafios reais enfrentados pelos trabalhadores transculturais.', 'Learn about the real challenges cross-cultural workers face.')}
              </p>
              <div className="flex items-center text-inst-blue font-bold uppercase tracking-wider text-xs">
                {getTranslation('CONOCER LA REALIDAD', 'CONHECER A REALIDADE', 'DISCOVER THE REALITY')}
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
              </div>
            </motion.div>
          </Link>
        </div>
      </section>

      <GCNFooterCTA />
      <GCNFooter />
    </div>
  );
}
