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
import { useLanguage } from "../context/LanguageContext";
import { GCNNavigation } from "../components/GCNNavigation";
import { GCNFooter } from "../components/GCNFooter";
import { ArrowRight, History } from "lucide-react";
import { AIBadge } from "../components/AIBadge";

export function AboutGCNPage() {
  const { language } = useLanguage();
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };
  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === "PT") return pt;
    if (language === "EN") return en;
    return es;
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] font-sans selection:bg-[#0D9488] selection:text-white flex flex-col">
      <GCNNavigation />

      {/* 1. HERO - Compact Height */}
      <section className="pt-32 pb-12 md:pt-36 md:pb-14 bg-[#0F172A] text-white px-6 md:px-12 relative overflow-hidden flex items-center justify-center border-b border-slate-800">
        <div className="absolute inset-0 z-0 opacity-20 mix-blend-overlay">
          <img src="/images/site (8).jpg" alt="Missionary Medical Care" className="w-full h-full object-cover" />
        </div>
        <div className="w-full max-w-5xl mx-auto relative z-10 text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800/90 border border-teal-500/30 rounded-full text-xs font-bold uppercase tracking-widest text-teal-300">
              <History className="w-3.5 h-3.5" />
              {getTranslation("HISTORIA Y EVOLUCIÓN", "HISTÓRIA E EVOLUÇÃO", "HISTORY & EVOLUTION")}
            </div>
            <h1 className="text-4xl md:text-6xl font-heading tracking-tight leading-[1.1] text-white font-extrabold">
              {getTranslation(
                "CONSTRUIDA EN EL SERVICIO.",
                "CONSTRUÍDA NO SERVIÇO.",
                "BUILT FROM SERVICE."
              )}
              <br className="hidden md:block" />
              {getTranslation(
                "GUIADA POR LA CONVICCIÓN.",
                "GUIADA PELA CONVICÇÃO.",
                "GUIDED BY CONVICTION."
              )}
            </h1>
            <p className="text-lg md:text-xl font-normal text-slate-300 max-w-3xl mx-auto leading-relaxed">
              {getTranslation(
                "Missionary Medical Care (evolución institucional de Global Care Network) nació de años de servicio médico y misionero con una convicción clara: cuidar de quienes fueron enviados.",
                "A Missionary Medical Care (evolução institucional da Global Care Network) nasceu de anos de serviço médico e missionário com uma convicção clara: cuidar de quem foi enviado.",
                "Missionary Medical Care (institutional evolution of Global Care Network) was born from years of medical and missionary service with a clear conviction: caring for those who were sent."
              )}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. NUESTRA HISTORIA (brief) */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative rounded-sm overflow-hidden border border-light-gray aspect-[4/3]">
            <img src="" alt="Historia" className="w-full h-full object-cover" />
            <AIBadge />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-heading text-charcoal leading-tight">
              {getTranslation("Nuestra Historia", "Nossa História", "Our History")}
            </h2>
            <p className="text-charcoal font-light leading-relaxed">
              {getTranslation(
                "Todo comenzó en 2011, en Bolivia, con trabajo médico directo en comunidades rurales. Años de servicio en el campo revelaron una realidad constante: los misioneros que cuidaban de otros rara vez encontraban quién cuidara de ellos.",
                "Tudo começou em 2011, na Bolívia, com trabalho médico direto em comunidades rurais. Anos de serviço no campo revelaram uma realidade constante: os missionários que cuidavam dos outros raramente encontravam quem cuidasse deles.",
                "It all began in 2011, in Bolivia, with direct medical work in rural communities. Years of service in the field revealed a constant reality: missionaries who cared for others rarely found someone to care for them."
              )}
            </p>
            <p className="text-charcoal font-light leading-relaxed">
              {getTranslation(
                "En 2023, esa experiencia acumulada tomó forma bajo el nombre de Missionary Medical Care. Hoy, MMC es una red internacional en construcción, dedicada a conectar necesidades de campo con profesionales voluntarios y recursos de apoyo.",
                "Em 2023, essa experiência acumulada tomou forma sob o nome de Missionary Medical Care. Hoje, a MMC é uma rede internacional em construção, dedicada a conectar necessidades de campo com profissionais voluntários e recursos de apoio.",
                "In 2023, that accumulated experience took shape under the name Missionary Medical Care. Today, MMC is an international network under construction, dedicated to connecting field needs with volunteer professionals and support resources."
              )}
            </p>
            <Link to="/history" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-inst-blue hover:underline">
              {getTranslation("VER HISTORIA COMPLETA", "VER HISTÓRIA COMPLETA", "VIEW FULL HISTORY")}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. POR QUÉ EXISTE MMC */}
      <section className="py-24 px-6 md:px-12 bg-light-gray">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-3xl md:text-5xl font-heading text-charcoal leading-tight">
            {getTranslation(
              "¿Por qué existe MMC?",
              "Por que a MMC existe?",
              "Why does MMC exist?"
            )}
          </h2>
          <p className="text-xl text-charcoal font-light leading-relaxed max-w-3xl mx-auto">
            {getTranslation(
              "Porque quienes fueron enviados por amor al Nombre no deberían servir solos. La distancia, el acontextos restringidosiento y la falta de acceso a servicios de salud pueden transformar una dificultad médica en una crisis misionera. MMC existe para construir una retaguardia de cuidado para quienes están en el frente.",
              "Porque aqueles que foram enviados por amor ao Nome não deveriam servir sozinhos. A distância, o isolamento e a falta de acesso a serviços de saúde podem transformar uma dificuldade médica em uma crise missionária. A MMC existe para construir uma retaguarda de cuidado para quem está na linha de frente.",
              "Because those who were sent for the sake of the Name should not serve alone. Distance, isolation, and lack of access to health services can turn a medical difficulty into a missionary crisis. MMC exists to build a rearguard of care for those on the front lines."
            )}
          </p>
        </div>
      </section>

      {/* 4. MISIÓN, VISIÓN, VALORES */}
      <section className="py-24 px-6 md:px-12 bg-charcoal text-white">
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="text-center">
            <h2 className="text-3xl md:text-5xl font-heading text-white">
              {getTranslation("Nuestra Misión", "Nossa Missão", "Our Mission")}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 border border-white/10 rounded-sm">
              <h3 className="text-sm font-bold tracking-widest text-mustard uppercase mb-4">
                {getTranslation("VISIÓN", "VISÃO", "VISION")}
              </h3>
              <p className="text-gray-300 font-light leading-relaxed">
                {getTranslation(
                  "Que cada misionero y trabajador transcultural tenga acceso a cuidado médico, emocional y espiritual, sin importar dónde sirva.",
                  "Que cada missionário e trabalhador transcultural tenha acesso a cuidado médico, emocional e espiritual, independente de onde sirva.",
                  "That every missionary and cross-cultural worker has access to medical, emotional, and spiritual care, regardless of where they serve."
                )}
              </p>
            </div>
            <div className="p-8 border border-white/10 rounded-sm">
              <h3 className="text-sm font-bold tracking-widest text-mustard uppercase mb-4">
                {getTranslation("MISIÓN", "MISSÃO", "MISSION")}
              </h3>
              <p className="text-gray-300 font-light leading-relaxed">
                {getTranslation(
                  "Integrar salud, cuidado y misión en una red que conecta necesidades del campo con profesionales, iglesias y recursos de apoyo.",
                  "Integrar saúde, cuidado e missão em uma rede que conecta necessidades do campo com profissionais, igrejas e recursos de apoio.",
                  "Integrate health, care, and mission in a network that connects field needs with professionals, churches, and support resources."
                )}
              </p>
            </div>
            <div className="p-8 border border-white/10 rounded-sm">
              <h3 className="text-sm font-bold tracking-widest text-mustard uppercase mb-4">
                {getTranslation("VALORES", "VALORES", "VALUES")}
              </h3>
              <p className="text-gray-300 font-light leading-relaxed">
                {getTranslation(
                  "Servicio. Excelencia. Humildad. Transparencia. Responsabilidad. Convicción bíblica.",
                  "Serviço. Excelência. Humildade. Transparência. Responsabilidade. Convicção bíblica.",
                  "Service. Excellence. Humility. Transparency. Accountability. Biblical conviction."
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. NUESTRA FE */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto text-center space-y-10">
          <h2 className="text-3xl md:text-5xl font-heading text-charcoal">
            {getTranslation("Nuestra Fe", "Nossa Fé", "Our Faith")}
          </h2>
          <div className="space-y-4">
            <p className="text-2xl md:text-3xl font-sans italic font-medium leading-relaxed text-[#0F172A]">
              "{getTranslation(
                "Dios tenga misericordia de nosotros y nos bendiga; haga resplandecer su rostro sobre nosotros, para que sean conocidos en la tierra sus caminos y, entre todas las naciones, su salvación.",
                "Deus tenha misericórdia de nós e nos abençoe; faça resplandecer o seu rosto sobre nós, para que se conheçam na terra os seus caminhos e, entre todas as nações, a sua salvação.",
                "May God be gracious to us and bless us and make his face shine on us, so that your ways may be known on earth, your salvation among all nations."
              )}"
            </p>
            <span className="text-[#0D9488] font-sans text-sm font-bold block uppercase tracking-widest pt-2">
              — {getTranslation("Salmo 67:1–2", "Salmo 67:1–2", "Psalm 67:1–2")}
            </span>
          </div>
          <div className="w-16 h-px bg-[#0D9488] mx-auto opacity-50"></div>
          <p className="text-lg text-slate-700 font-normal max-w-2xl mx-auto">
            {getTranslation(
              "Creemos que quienes salen por amor del Nombre deben ser recibidos y sostenidos de una manera digna de Dios.",
              "Cremos que aqueles que saem por amor ao Nome devem ser recebidos e sustentados de maneira digna de Deus.",
              "We believe that those who go out for the sake of the Name should be welcomed and supported in a manner worthy of God."
            )}
          </p>
          <Link to="/declaracion-de-fe" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0D9488] hover:underline">
            {getTranslation("LEER DECLARACIÓN DE FE", "LER DECLARAÇÃO DE FÉ", "READ STATEMENT OF FAITH")}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 6. FUNDADOR (resumen) */}
      <section className="py-24 px-6 md:px-12 bg-[#F8FAFC]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-4 relative rounded-md overflow-hidden border border-slate-200 aspect-[3/4] max-w-sm mx-auto lg:mx-0 shadow-sm">
            <img src="/mi-foto.jpg" alt="Dr. Samuel Silva" className="w-full h-full object-cover" />
          </div>
          <div className="lg:col-span-8 space-y-6">
            <span className="text-[#0D9488] uppercase tracking-widest text-xs font-bold block">
              {getTranslation("FUNDADOR", "FUNDADOR", "FOUNDER")}
            </span>
            <h2 className="text-3xl md:text-4xl font-heading text-[#0F172A] font-extrabold">Dr. Samuel Silva</h2>
            <p className="text-sm font-bold tracking-widest text-teal-600 uppercase">
              {getTranslation(
                "Médico Misionero · Fundador de Missionary Medical Care",
                "Médico Missionário · Fundador da Missionary Medical Care",
                "Missionary Physician · Founder of Missionary Medical Care"
              )}
            </p>
            <p className="text-slate-700 font-normal leading-relaxed">
              {getTranslation(
                "Médico con más de una década de experiencia en contextos de misión transcultural, salud global y telemedicina humanitaria. Su trabajo en Bolivia, junto a comunidades rurales y equipos misioneros, reveló la necesidad de una estructura de apoyo médico dedicada a quienes sirven en el campo.",
                "Médico com mais de uma década de experiência em contextos de missão transcultural, saúde global e telemedicina humanitária. Seu trabalho na Bolívia, junto a comunidades rurais e equipes missionárias, revelou a necessidade de uma estrutura de apoio médico dedicada a quem serve no campo.",
                "Physician with over a decade of experience in cross-cultural mission contexts, global health, and humanitarian telemedicine. His work in Bolivia, alongside rural communities and missionary teams, revealed the need for a medical support structure dedicated to those serving in the field."
              )}
            </p>
            <div className="inline-block bg-white border border-slate-200/90 px-6 py-4 rounded-md shadow-xs">
              <p className="text-sm font-sans italic font-medium text-[#0F172A]">
                "{getTranslation(
                  "Comenzar con humildad. Construir con excelencia. Crecer con credibilidad.",
                  "Começar com humildade. Construir com excelência. Crescer com credibilidade.",
                  "Start with humility. Build with excellence. Grow with credibility."
                )}"
              </p>
            </div>
            <div>
              <Link to="/leadership" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0D9488] hover:underline">
                {getTranslation("CONOCER AL FUNDADOR", "CONHECER O FUNDADOR", "MEET THE FOUNDER")}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CTA FINAL */}
      <section className="py-24 px-6 md:px-12 bg-inst-blue text-white">
        <div className="w-full max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-3xl md:text-5xl font-heading tracking-tight text-white leading-tight">
            {getTranslation(
              "CUIDAR A QUIENES FUERON ENVIADOS ES PARTE DE NUESTRA MISIÓN.",
              "CUIDAR DE QUEM FOI ENVIADO É PARTE DA NOSSA MISSÃO.",
              "CARING FOR THOSE WHO WERE SENT IS PART OF OUR MISSION."
            )}
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
            <Link to="/contact" className="w-full sm:w-auto px-8 py-4 bg-charcoal text-white font-bold text-xs tracking-widest uppercase transition-colors rounded-sm">
              {getTranslation("NECESITO APOYO", "PRECISO DE APOIO", "I NEED SUPPORT")}
            </Link>
            <Link to="/donate" className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/30 text-white font-bold text-xs tracking-widest uppercase transition-all rounded-sm">
              {getTranslation("DONAR", "DOAR", "DONATE")}
            </Link>
            <Link to="/volunteer" className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/30 text-white font-bold text-xs tracking-widest uppercase transition-all rounded-sm">
              {getTranslation("SERVIR", "SERVIR", "SERVE")}
            </Link>
          </div>
        </div>
      </section>

      <GCNFooter />
    </main>
  );
}
