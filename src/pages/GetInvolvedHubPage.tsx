import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { GCNNavigation } from "../components/GCNNavigation";
import { GCNFooter } from "../components/GCNFooter";
import { GCNFooterCTA } from "../components/GCNFooterCTA";
import { Heart, Users, Building, ShieldCheck } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function GetInvolvedHubPage() {
  const { language } = useLanguage();

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  const waysToInvolve = [
    {
      title: getTranslation('Donar', 'Doar', 'Donate'),
      desc: getTranslation('Tu donación sostiene la red de cuidado médico misionero.', 'Sua doação sustenta a rede de cuidado médico missionário.', 'Your donation sustains the missionary medical care network.'),
      icon: Heart,
      link: "/donate",
      color: "#E91E63",
    },
    {
      title: getTranslation('Voluntariado', 'Voluntariado', 'Volunteer'),
      desc: getTranslation('Ofrece tu tiempo y conocimiento profesional al servicio del campo.', 'Ofereça seu tempo e conhecimento profissional ao serviço do campo.', 'Offer your time and professional knowledge in service of the field.'),
      icon: Users,
      link: "/volunteer",
      color: "#2C82C9",
    },
    {
      title: getTranslation('Iglesias', 'Igrejas', 'Churches'),
      desc: getTranslation('Conecta tu iglesia con la misión de cuidar a quienes fueron enviados.', 'Conecte sua igreja com a missão de cuidar de quem foi enviado.', 'Connect your church with the mission to care for those who were sent.'),
      icon: Building,
      link: "/church-engagement",
      color: "#B8872C",
    },
    {
      title: getTranslation('Contacto Directo', 'Contato Direto', 'Direct Contact'),
      desc: getTranslation('Acompaña y solicita apoyo directo para misioneros en el campo.', 'Acompanhe e solicite apoio direto para missionários no campo.', 'Accompany and request direct support for missionaries in the field.'),
      icon: ShieldCheck,
      link: "/contact",
      color: "#0D9488",
    },
  ];

  return (
    <div className="bg-light-gray min-h-screen font-sans flex flex-col">
      <GCNNavigation />
      
      {/* Hero - Compact Height */}
      <section className="pt-32 pb-12 md:pt-36 md:pb-14 px-6 md:px-12 bg-charcoal text-white border-b border-white/10">
        <div className="max-w-4xl mx-auto pb-4">
        <div className="rounded-md overflow-hidden border border-slate-200 shadow-sm aspect-[21/8]">
          <img
            src="/images/site (6).webp"
            alt="Participe e Engaje-se com a MMC"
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
            {getTranslation('Cómo Participar', 'Como Participar', 'Get Involved')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-base md:text-lg text-gray-200"
          >
            {getTranslation('Hay muchas formas de ser parte del cuidado misionero.', 'Há muitas formas de fazer parte do cuidado missionário.', 'There are many ways to be part of missionary care.')}
          </motion.p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 md:py-20 px-6 md:px-12 bg-white flex-grow">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {waysToInvolve.map((way, idx) => {
            const Icon = way.icon;
            return (
              <Link to={way.link} key={idx} className="block group">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-light-gray border border-light-gray p-8 rounded-sm h-full flex flex-col justify-between transition-all hover:border-inst-blue shadow-sm"
                >
                  <div>
                    <Icon
                      className="w-10 h-10 mb-5"
                      style={{ color: way.color }}
                    />
                    <h3 className="text-2xl font-bold text-charcoal mb-3">
                      {way.title}
                    </h3>
                    <p className="text-gray-600 mb-6 font-light text-sm leading-relaxed">{way.desc}</p>
                  </div>
                  <div
                    className="font-bold text-xs uppercase tracking-wider"
                    style={{ color: way.color }}
                  >
                    {getTranslation('PARTICIPAR', 'PARTICIPAR', 'GET INVOLVED')} &rarr;
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </section>

      <GCNFooterCTA />
      <GCNFooter />
    </div>
  );
}
