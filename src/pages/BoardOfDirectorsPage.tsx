import { motion } from "motion/react";
import { GCNNavigation } from "../components/GCNNavigation";
import { GCNFooter } from "../components/GCNFooter";
import { GCNFooterCTA } from "../components/GCNFooterCTA";
import { useLanguage } from "../context/LanguageContext";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export function BoardOfDirectorsPage() {
  const { language } = useLanguage();
  
  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  return (
    <div className="bg-light-gray min-h-screen font-sans">
      <GCNNavigation />
      
      {/* Hero - Compact Height */}
      <section className="pt-32 pb-10 px-6 md:px-12 bg-charcoal text-white border-b border-white/10">
        <div className="max-w-4xl mx-auto pb-4">
        <div className="rounded-md overflow-hidden border border-slate-200 shadow-sm aspect-[21/8]">
          <img
            src="/images/site (2).png"
            alt="Conselho Diretivo e Governança"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-heading font-bold mb-6 text-mustard"
          >
            {getTranslation('Junta Directiva', 'Conselho Diretor', 'Board of Directors')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-gray-200"
          >
            {getTranslation('Liderazgo al servicio de la misión.', 'Liderança ao serviço da missão.', 'Leadership in service of the mission.')}
          </motion.p>
        </div>
      </section>

      {/* Board Members Grid */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-light-gray border border-light-gray p-8 rounded-sm flex flex-col md:flex-row items-center md:items-start gap-8 shadow-sm hover:shadow-md transition-shadow mb-12"
          >
            <div className="w-32 h-32 shrink-0 rounded-full overflow-hidden border-4 border-white shadow-sm">
              <img src="/mi-foto.jpg" alt="Dr. Samuel Silva" className="w-full h-full object-cover" />
            </div>
            <div className="text-center md:text-left flex-grow">
              <h3 className="text-2xl font-bold text-charcoal mb-1">
                Dr. Samuel Silva
              </h3>
              <p className="text-mustard font-bold text-sm tracking-wider uppercase mb-4">
                {getTranslation('Fundador y Director Ejecutivo', 'Fundador e Diretor Executivo', 'Founder and Executive Director')}
              </p>
              <p className="text-gray-600 text-base leading-relaxed">
                {getTranslation(
                  'Médico misionero especializado en salud global y telemedicina para entornos de difícil acceso.',
                  'Médico missionário especializado em saúde global e telemedicina para ambientes de difícil acesso.',
                  'Missionary physician specialized in global health and telemedicine for hard-to-reach environments.'
                )}
              </p>
            </div>
          </motion.div>
          
          <div className="text-center mb-16">
            <p className="text-gray-500 font-light italic">
              {getTranslation(
                'La información sobre los demás miembros estará disponible próximamente.',
                'As informações sobre os demais membros estarão disponíveis em breve.',
                'Information about other members will be available soon.'
              )}
            </p>
          </div>

          <div className="bg-[#FAFAFA] border border-gray-150 p-8 rounded-sm text-center md:text-left">
            <h3 className="text-xl font-heading font-bold text-charcoal mb-4">
              {getTranslation('Gobernanza', 'Governança', 'Governance')}
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {getTranslation(
                'MMC opera bajo principios de transparencia, responsabilidad y servicio. Cada miembro de la junta directiva comparte la visión de cuidar a quienes fueron enviados.',
                'A MMC opera sob princípios de transparência, responsabilidade e serviço. Cada membro do conselho diretor compartilha a visão de cuidar de quem foi enviado.',
                'MMC operates under principles of transparency, accountability, and service. Each board member shares the vision of caring for those who were sent.'
              )}
            </p>
          </div>
          
          <div className="mt-16 text-center">
            <Link 
              to="/about"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-mustard text-charcoal text-xs font-bold uppercase tracking-widest rounded-sm hover:bg-yellow-500 transition-colors"
            >
              {getTranslation('CONOCE NUESTRA HISTORIA', 'CONHEÇA NOSSA HISTÓRIA', 'LEARN OUR STORY')}
              <ArrowRight size={16} />
            </Link>
          </div>

        </div>
      </section>

      <GCNFooterCTA />
      <GCNFooter />
    </div>
  );
}
