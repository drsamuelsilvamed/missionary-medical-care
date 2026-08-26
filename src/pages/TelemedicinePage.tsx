import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { GCNNavigation } from "../components/GCNNavigation";
import { GCNFooter } from "../components/GCNFooter";
import {
  ArrowRight,
  ShieldCheck,
  Stethoscope,
  Video,
  Lock,
  HeartHandshake,
} from "lucide-react";

export function TelemedicinePage() {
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

  return (
    <main className="min-h-screen bg-light-gray font-sans selection:bg-inst-blue selection:text-white flex flex-col">
      <GCNNavigation />

      {/* Hero Section - Compact Height */}
      <section className="pt-32 pb-12 md:pt-36 md:pb-14 bg-charcoal text-white px-6 md:px-12 relative overflow-hidden flex items-center justify-center border-b border-white/10">
        <div className="absolute inset-0 z-0 opacity-20 mix-blend-overlay">
          <img
            src="/images/site (4).jpg"
            alt="Telemedicina Misionera"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="w-full max-w-4xl mx-auto relative z-10 text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="space-y-4">
            <span className="text-inst-blue uppercase tracking-[0.25em] text-xs font-bold block">
              MISSIONARY MEDICAL CARE
            </span>
            <h1 className="text-3xl md:text-5xl font-heading tracking-tight leading-[1.15] text-white">
              {getTranslation("Telemedicina Misionera", "Telemedicina Missionária", "Missionary Telemedicine")}
            </h1>
            <p className="text-lg md:text-xl font-light text-gray-300 max-w-2xl mx-auto leading-relaxed pt-1">
              {getTranslation(
                "Conectamos misioneros en zonas remotas con médicos y profesionales de la salud para brindar orientación clínica y cuidado integral.",
                "Conectamos missionários em zonas remotas a médicos e profissionais de saúde para oferecer orientação clínica e cuidado integral.",
                "We connect missionaries in remote areas with doctors and healthcare professionals to provide clinical guidance and comprehensive care."
              )}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3 Pilares Principales */}
      <section className="py-16 md:py-20 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-heading text-charcoal">
              {getTranslation(
                "Atención clínica donde el acceso es difícil",
                "Atendimento clínico onde o acesso é difícil",
                "Clinical care where access is difficult"
              )}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-light-gray border border-light-gray p-8 rounded-sm shadow-sm space-y-4">
              <div className="w-12 h-12 bg-inst-blue/10 text-inst-blue rounded-full flex items-center justify-center">
                <Stethoscope className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-charcoal font-heading">
                {getTranslation("Orientación Médica", "Orientação Médica", "Medical Guidance")}
              </h3>
              <p className="text-gray-600 font-light text-sm leading-relaxed">
                {getTranslation(
                  "Evaluación a distancia de síntomas, asesoramiento en medicación y triaje oportuno para tomar decisiones clínicas seguras en el campo.",
                  "Avaliação à distância de sintomas, aconselhamento de medicação e triagem para tomar decisões clínicas seguras no campo.",
                  "Remote evaluation of symptoms, medication guidance, and timely triage to make safe clinical decisions in the field."
                )}
              </p>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-light-gray border border-light-gray p-8 rounded-sm shadow-sm space-y-4">
              <div className="w-12 h-12 bg-mustard/10 text-mustard rounded-full flex items-center justify-center">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-charcoal font-heading">
                {getTranslation("Privacidad y OPSEC", "Privacidade e OPSEC", "Privacy & OPSEC")}
              </h3>
              <p className="text-gray-600 font-light text-sm leading-relaxed">
                {getTranslation(
                  "Canales de comunicación encriptados y protocolos estrictos para proteger la identidad de los misioneros en contextos sensibles.",
                  "Canais de comunicação encriptados e protocolos estritos para proteger a identidade dos missionários em contextos sensíveis.",
                  "Encrypted communication channels and strict protocols to protect missionary identity in sensitive contexts."
                )}
              </p>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-light-gray border border-light-gray p-8 rounded-sm shadow-sm space-y-4">
              <div className="w-12 h-12 bg-inst-blue/10 text-inst-blue rounded-full flex items-center justify-center">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-charcoal font-heading">
                {getTranslation("Acompañamiento Continuo", "Acompanhamento Contínuo", "Continuous Support")}
              </h3>
              <p className="text-gray-600 font-light text-sm leading-relaxed">
                {getTranslation(
                  "Seguimiento preventivo y apoyo integral para la familia misionera durante todo su tiempo de servicio en el campo.",
                  "Acompanhamento preventivo e apoio integral para a família missionária durante todo o tempo de serviço no campo.",
                  "Preventive follow-up and comprehensive support for the missionary family throughout their time of service in the field."
                )}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 md:py-20 px-6 md:px-12 bg-inst-blue text-white text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-3xl md:text-4xl font-heading text-white">
            {getTranslation("¿Quieres conocer nuestro modelo institucional?", "Quer conhecer nosso modelo institucional?", "Would you like to learn about our institutional model?")}
          </h2>
          <p className="text-lg font-light text-[#e0f2fe] max-w-2xl mx-auto">
            {getTranslation(
              "La MMC desarrolla capacidades de telemedicina y coordinación profesional para contextos transculturales; este sitio no ofrece consultas clínicas abiertas.",
              "A MMC desenvolve capacidades de telemedicina e coordenação profissional para contextos transculturais; este site não oferece consultas clínicas abertas.",
              "MMC develops telemedicine capabilities and professional coordination for cross-cultural contexts; this site does not offer open clinical consultations."
            )}
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact" className="w-full sm:w-auto px-8 py-3.5 bg-charcoal text-white font-bold text-xs tracking-widest uppercase transition-colors rounded-sm hover:bg-charcoal/90">
              {getTranslation("SOLICITAR APOYO", "SOLICITAR APOIO", "REQUEST SUPPORT")}
            </Link>
            <Link to="/donate" className="w-full sm:w-auto px-8 py-3.5 bg-mustard text-charcoal font-bold text-xs tracking-widest uppercase transition-colors rounded-sm hover:bg-mustard/90">
              {getTranslation("APOYAR LA TELEMEDICINA", "APOIAR A TELEMEDICINA", "SUPPORT TELEMEDICINE")}
            </Link>
          </div>
        </div>
      </section>

      <GCNFooter />
    </main>
  );
}
