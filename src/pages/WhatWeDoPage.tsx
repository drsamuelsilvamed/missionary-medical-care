import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { GCNNavigation } from "../components/GCNNavigation";
import { GCNFooter } from "../components/GCNFooter";
import {
  ArrowRight,
  HeartPulse,
  Video,
  Building2,
  Users,
} from "lucide-react";

export function WhatWeDoPage() {
  const { language } = useLanguage();

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === "PT") return pt;
    if (language === "EN") return en;
    return es;
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const areas = [
    {
      icon: HeartPulse,
      title: getTranslation("Salud Misionera", "Saúde Missionária", "Missionary Health"),
      desc: getTranslation(
        "Atención integral y prevención médica personalizada para misioneros y sus familias en el campo.",
        "Atendimento integral e prevenção médica personalizada para missionários e suas famílias no campo.",
        "Comprehensive care and personalized medical prevention for missionaries and their families in the field."
      ),
      link: "/contact"
    },
    {
      icon: Video,
      title: getTranslation("Telemedicina", "Telemedicina", "Telemedicine"),
      desc: getTranslation(
        "Consultas a distancia con médicos especialistas para diagnósticos rápidos y orientación clínica.",
        "Consultas à distância com médicos especialistas para diagnósticos rápidos e orientação clínica.",
        "Institutional telemedicine capabilities, professional coordination, and health education for cross-cultural contexts."
      ),
      link: "/telemedicine"
    },
    {
      icon: Building2,
      title: getTranslation("Alianzas con Iglesias", "Parcerias com Igrejas", "Church Partnerships"),
      desc: getTranslation(
        "Capacitamos e integramos a iglesias locales para que cuiden adecuadamente a sus misioneros enviados.",
        "Capacitamos e integramos igrejas locais para que cuidem adequadamente dos seus missionários enviados.",
        "We equip and connect local churches to properly care for their sent missionaries."
      ),
      link: "/church-engagement"
    },
    {
      icon: Users,
      title: getTranslation("Red de Voluntarios", "Rede de Voluntários", "Volunteer Network"),
      desc: getTranslation(
        "Profesionales de la salud unidos para ofrecer su conocimiento al servicio de la Gran Comisión.",
        "Profissionais de saúde unidos para oferecer seu conhecimento ao serviço da Grande Comissão.",
        "Healthcare professionals united to offer their skills in service of the Great Commission."
      ),
      link: "/volunteer"
    }
  ];

  return (
    <main className="min-h-screen bg-light-gray font-sans selection:bg-inst-blue selection:text-white flex flex-col">
      <GCNNavigation />

      {/* Hero Section - Compact Height */}
      <section className="pt-32 pb-12 md:pt-36 md:pb-14 bg-charcoal text-white px-6 md:px-12 relative overflow-hidden flex items-center justify-center border-b border-white/10">
        <div className="absolute inset-0 z-0 opacity-20 mix-blend-overlay">
          <img
            src="/images/site (1).jpg"
            alt="Qué Hacemos MMC"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="w-full max-w-4xl mx-auto relative z-10 text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="space-y-4">
            <span className="text-inst-blue uppercase tracking-[0.25em] text-xs font-bold block">
              MISSIONARY MEDICAL CARE
            </span>
            <h1 className="text-3xl md:text-5xl font-heading tracking-tight leading-[1.15] text-white">
              {getTranslation("Qué Hacemos", "O Que Fazemos", "What We Do")}
            </h1>
            <p className="text-lg md:text-xl font-light text-gray-300 max-w-2xl mx-auto leading-relaxed pt-1">
              {getTranslation(
                "Integramos salud física, apoyo médico, tecnología y red de iglesias para sostener a los misioneros en el campo.",
                "Integramos saúde física, apoio médico, tecnologia e rede de igrejas para sustentar os missionários no campo.",
                "We integrate physical health, medical support, technology, and church network to sustain missionaries in the field."
              )}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 4 Áreas de Cuidado (2x2 Grid) */}
      <section className="py-16 md:py-20 px-6 md:px-12 bg-white">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-heading text-charcoal">
              {getTranslation("Líneas de Atención y Cuidado", "Linhas de Atendimento e Cuidado", "Lines of Care & Support")}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {areas.map((area, idx) => {
              const Icon = area.icon;
              return (
                <motion.div
                  key={idx}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="bg-light-gray border border-light-gray p-8 rounded-sm shadow-sm space-y-4 flex flex-col justify-between hover:border-inst-blue transition-all"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-inst-blue/10 text-inst-blue rounded-full flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-charcoal font-heading">
                      {area.title}
                    </h3>
                    <p className="text-gray-600 font-light text-sm leading-relaxed">
                      {area.desc}
                    </p>
                  </div>
                  <div className="pt-2">
                    <Link to={area.link} className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-inst-blue hover:underline">
                      {getTranslation("SABER MÁS", "SABER MAIS", "LEARN MORE")}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 md:py-20 px-6 md:px-12 bg-inst-blue text-white text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-3xl md:text-4xl font-heading text-white">
            {getTranslation("¿Deseas conectar con la red de cuidado?", "Deseja conectar-se com a rede de cuidado?", "Do you want to connect with the care network?")}
          </h2>
          <p className="text-lg font-light text-[#e0f2fe] max-w-2xl mx-auto">
            {getTranslation(
              "Estamos disponibles para misioneros, iglesias y profesionales de la salud.",
              "Estamos disponíveis para missionários, igrejas e profissionais de saúde.",
              "We are available for missionaries, churches, and healthcare professionals."
            )}
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact" className="w-full sm:w-auto px-8 py-3.5 bg-charcoal text-white font-bold text-xs tracking-widest uppercase transition-colors rounded-sm hover:bg-charcoal/90">
              {getTranslation("CONTACTAR AHORA", "CONTATAR AGORA", "CONTACT NOW")}
            </Link>
            <Link to="/donate" className="w-full sm:w-auto px-8 py-3.5 bg-mustard text-charcoal font-bold text-xs tracking-widest uppercase transition-colors rounded-sm hover:bg-mustard/90">
              {getTranslation("DONAR", "DOAR", "DONATE")}
            </Link>
          </div>
        </div>
      </section>

      <GCNFooter />
    </main>
  );
}
