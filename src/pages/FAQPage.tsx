import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";
import { GCNNavigation } from "../components/GCNNavigation";
import { GCNFooter } from "../components/GCNFooter";
import { GCNFooterCTA } from "../components/GCNFooterCTA";
import { useLanguage } from "../context/LanguageContext";

interface FAQItemData {
  q: string;
  a: React.ReactNode;
}

function AccordionItem({
  question,
  answer,
  isOpen,
  onClick,
}: {
  question: string;
  answer: React.ReactNode;
  isOpen: boolean;
  onClick: () => void;
  key?: React.Key;
}) {
  return (
    <div className="border-b border-light-gray py-6 last:border-b-0">
      <button
        className="w-full text-left flex justify-between items-start focus:outline-none group cursor-pointer"
        onClick={onClick}
      >
        <h3 className="font-sans font-bold text-lg md:text-xl text-charcoal pr-6 group-hover:text-mustard transition-colors leading-snug">
          {question}
        </h3>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="text-mustard shrink-0 mt-1"
        >
          <ChevronDown size={24} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pt-4 pb-2 text-[#404040] font-sans text-sm md:text-base leading-relaxed space-y-3 font-light">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { language } = useLanguage();

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  const faqs: FAQItemData[] = [
    {
      q: getTranslation(
        "¿Qué es Missionary Medical Care?",
        "O que é Missionary Medical Care?",
        "What is Missionary Medical Care?"
      ),
      a: (
        <p>
          <strong>Missionary Medical Care (MMC)</strong>{" "}
          {getTranslation(
            "es una red internacional cristiana dedicada al cuidado integral de equipos de campo, trabajadores transculturales y sus familias que sirven en contextos de difícil acceso o restricción. Combina Salud Global, Telesalud Humanitaria, Seguridad en Salud (Healthcare OPSEC) y Medicina Transcultural para cuidar a quienes fueron enviados de manera digna de Dios (3 Juan 1:6).",
            "é uma rede internacional cristã dedicada ao cuidado integral de equipes de campo, trabalhadores transculturais e suas famílias que servem em contextos de difícil acesso ou restrição. Combina Saúde Global, Telessaúde Humanitária, Segurança em Saúde (Healthcare OPSEC) e Medicina Transcultural para cuidar de quem foi enviado de maneira digna de Deus (3 João 1:6).",
            "is an international Christian network dedicated to the comprehensive care of field teams, cross-cultural workers, and their families serving in hard-to-reach or restricted contexts. It combines Global Health, Humanitarian Telehealth, Healthcare OPSEC, and Cross-Cultural Medicine to care for sent workers in a manner worthy of God (3 John 1:6)."
          )}
        </p>
      ),
    },
    {
      q: getTranslation(
        "¿Quiénes pueden recibir apoyo?",
        "Quem pode receber apoio?",
        "Who can receive support?"
      ),
      a: (
        <div>
          <p className="mb-2">
            {getTranslation(
              "Nuestros servicios están dirigidos primordialmente a:",
              "Nossos serviços são voltados principalmente para:",
              "Our services are primarily aimed at:"
            )}
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>{getTranslation("Trabajadores transculturales y de desarrollo", "Trabalhadores transculturais e de desenvolvimento", "Cross-cultural and development workers")}</strong>{" "}
              {getTranslation("desplegados en áreas remotas.", "desdobrados em áreas remotas.", "deployed in remote areas.")}
            </li>
            <li>
              <strong>{getTranslation("Familias transculturales e hijos (TCKs)", "Famílias transculturais e filhos (TCKs)", "Cross-cultural families and children (TCKs)")}</strong>.
            </li>
            <li>
              <strong>{getTranslation("Agencias y juntas enviadoras", "Agências e juntas enviadoras", "Sending agencies and boards")}</strong>{" "}
              {getTranslation("que requieren acompañamiento médico especializado.", "que necessitam de acompanhamento médico especializado.", "requiring specialized medical guidance.")}
            </li>
            <li>
              <strong>{getTranslation("Iglesias enviadoras", "Igrejas enviadoras", "Sending churches")}</strong>{" "}
              {getTranslation("que buscan brindar una retaguardia clínica profesional.", "que buscam oferecer uma retaguarda clínica profissional.", "seeking to provide a professional clinical rearguard.")}
            </li>
          </ul>
        </div>
      ),
    },
    {
      q: getTranslation(
        "¿En qué países o regiones trabajan?",
        "Em quais países ou regiões vocês atuam?",
        "Which countries or regions do you operate in?"
      ),
      a: (
        <p>
          {getTranslation(
            "Nuestra prioridad estratégica se enfoca en Regiones de Acceso Limitado (Norte de África, Medio Oriente, Asia Central y Sur de Asia), zonas de conflicto, comunidades aisladas y contextos con alta restricción. Mediante nuestra red soberana de telesalud, atendemos a obreros en los cuatro continentes.",
            "Nossa prioridade estratégica foca em Regiões de Acesso Limitado (Norte da África, Oriente Médio, Ásia Central e Sul da Ásia), zonas de conflito, comunidades isoladas e contextos com alta restrição. Por meio de nossa rede soberana de telessaúde, atendemos trabalhadores nos quatro continentes.",
            "Our strategic priority focuses on Limited Access Regions (North Africa, Middle East, Central Asia, and South Asia), conflict zones, isolated communities, and restricted contexts. Through our sovereign telehealth network, we serve workers across all continents."
          )}
        </p>
      ),
    },
    {
      q: getTranslation(
        "¿Missionary Medical Care sustituye a las iglesias o agencias enviadoras?",
        "O Missionary Medical Care substitui as igrejas ou agências enviadoras?",
        "Does Missionary Medical Care replace sending churches or agencies?"
      ),
      a: (
        <p>
          <strong>{getTranslation("No.", "Não.", "No.")}</strong>{" "}
          {getTranslation(
            "Missionary Medical Care no es una agencia enviadora ni reemplaza el rol pastoral de la iglesia local. Actuamos como un órgano de retaguardia técnica y médica para fortalecer y complementar el cuidado que las iglesias y agencias brindan.",
            "O Missionary Medical Care não é uma agência enviadora nem substitui o papel pastoral da igreja local. Atuamos como um órgão de retaguarda técnica e médica para fortalecer e complementar o cuidado prestado por igrejas e agências.",
            "Missionary Medical Care is not a sending agency and does not replace the pastoral role of local churches. We act as a technical and medical rearguard to strengthen and complement the care churches and agencies provide."
          )}
        </p>
      ),
    },
    {
      q: getTranslation(
        "¿Qué tipo de apoyo ofrecen?",
        "Que tipo de apoio vocês oferecem?",
        "What type of support do you offer?"
      ),
      a: (
        <div>
          <p className="mb-2">
            {getTranslation(
              "Ofrecemos un ecosistema de cuidado estructurado en varios niveles:",
              "Oferecemos um ecossistema de cuidado estruturado em vários níveis:",
              "We offer a care ecosystem structured across multiple levels:"
            )}
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>{getTranslation("Autocuidado y Prevención (N1):", "Autocuidado e Prevenção (N1):", "Self-Care & Prevention (L1):")}</strong>{" "}
              {getTranslation("Guías clínicas y preparación previa al despliegue.", "Guias clínicas e preparação pré-desdobramento.", "Clinical guides and pre-deployment preparation.")}
            </li>
            <li>
              <strong>{getTranslation("Teleorientación y Triaje (N2):", "Teleorientação e Triagem (N2):", "Teleorientation & Triage (L2):")}</strong>{" "}
              {getTranslation("Respuesta médica rápida para salud cotidiana.", "Resposta médica rápida para saúde cotidiana.", "Prompt medical guidance for daily health.")}
            </li>
            <li>
              <strong>{getTranslation("Telemedicina Especializada (N3):", "Telemedicina Especializada (N3):", "Specialized Telemedicine (L3):")}</strong>{" "}
              {getTranslation("Capacidades institucionales de coordinación y comunicación protegida.", "Capacidades institucionais de coordenação e comunicação protegida.", "Institutional capabilities for protected coordination and communication.")}
            </li>
            <li>
              <strong>{getTranslation("Gestión de Casos Complejos (N4-N6):", "Gestão de Casos Complexos (N4-N6):", "Complex Case Management (L4-L6):")}</strong>{" "}
              {getTranslation("Junta médica, soporte en emergencias y coordinación de evacución médica si fuese necesario.", "Junta médica, suporte em emergências e coordenação de evacuação médica se necessário.", "Medical boards, emergency support, and medical evacuation coordination if needed.")}
            </li>
          </ul>
        </div>
      ),
    },
    {
      q: getTranslation(
        "¿Todos los servicios son gratuitos?",
        "Todos os serviços são gratuitos?",
        "Are all services free?"
      ),
      a: (
        <p>
          <strong>
            {getTranslation(
              "Sí, para el trabajador en el campo el acceso al cuidado asistencial básico y de emergencia es 100% gratuito.",
              "Sim, para o trabalhador no campo o acesso ao cuidado assistencial básico e de emergência é 100% gratuito.",
              "Yes, for workers in the field, access to basic and emergency care is 100% free."
            )}
          </strong>{" "}
          {getTranslation(
            "Los profesionales de la salud donan su tiempo voluntariamente y la red de donantes e iglesias financia la infraestructura tecnológica e insumos.",
            "Os profissionais de saúde doam seu tempo voluntariamente e a rede de doadores e igrejas financia a infraestrutura tecnológica e insumos.",
            "Healthcare professionals voluntarily donate their time, while our network of donors and churches funds tech infrastructure and medical supplies."
          )}
        </p>
      ),
    },
    {
      q: getTranslation(
        "¿Cómo puedo servir como profesional de la salud o voluntario?",
        "Como posso servir como profissional de saúde ou voluntário?",
        "How can I serve as a healthcare professional or volunteer?"
      ),
      a: (
        <p>
          {getTranslation(
            "Los profesionales de la salud (médicos, psicólogos, enfermeros), así como especialistas en tecnología y traducción, pueden postular a nuestra Red Internacional de Voluntarios. El proceso incluye verificación de credenciales, alineamiento espiritual y formación en seguridad (Healthcare OPSEC).",
            "Os profissionais de saúde (médicos, psicólogos, enfermeiros), assim como especialistas em tecnologia e tradução, podem se candidatar à nossa Rede Internacional de Voluntários. O processo inclui verificação de credenciais, alinhamento espiritual e formação em segurança (Healthcare OPSEC).",
            "Healthcare professionals (doctors, psychologists, nurses) and specialists in tech/translation can join our International Volunteer Network. The process includes credential verification, spiritual alignment, and security training (Healthcare OPSEC)."
          )}
        </p>
      ),
    },
    {
      q: getTranslation(
        "¿Cómo puedo solicitar ayuda médica o iniciar una consulta?",
        "Como posso solicitar ajuda médica ou iniciar uma consulta?",
        "How can I request medical help or start a consultation?"
      ),
      a: (
        <p>
          {getTranslation(
            "Cualquier trabajador o agencia puede solicitar soporte ingresando a nuestra página de contacto. Aplicamos estrictos protocolos de confidencialidad (Cuidar sin Exponer) a través de canales cifrados punto a punto.",
            "Qualquer trabalhador ou agência pode solicitar suporte através da nossa página de contato. Aplicamos estritos protocolos de confidencialidade (Cuidar sem Expor) através de canais criptografados ponta a ponta.",
            "Any worker or agency can request support via our contact page. We apply strict confidentiality protocols (Care without Exposing) through end-to-end encrypted channels."
          )}
        </p>
      ),
    }
  ];

  return (
    <div className="bg-light-gray min-h-screen flex flex-col font-sans">
      <GCNNavigation />
      
      {/* Hero Section - Compact Height */}
      <section className="pt-32 pb-12 md:pt-36 md:pb-14 bg-charcoal text-white text-center border-b border-white/10">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-4">
          <span className="text-inst-blue font-sans font-bold uppercase tracking-widest text-xs block">
            {getTranslation("RESPUESTAS INSTITUCIONALES", "RESPOSTAS INSTITUCIONAIS", "INSTITUTIONAL ANSWERS")}
          </span>
          <h1 className="font-heading text-mustard text-3xl md:text-5xl font-bold">
            {getTranslation("Preguntas Frecuentes (FAQ)", "Perguntas Frequentes (FAQ)", "Frequently Asked Questions (FAQ)")}
          </h1>
          <p className="font-sans text-gray-200 text-base md:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            {getTranslation(
              "Resolviendo dudas clave con rigor científico, fidelidad bíblica y seguridad operacional.",
              "Resolvendo dúvidas-chave com rigor científico, fidelidade bíblica e segurança operacional.",
              "Answering key questions with scientific rigor, biblical fidelity, and operational security."
            )}
          </p>
        </div>
      </section>

      {/* Accordion FAQ Grid */}
      <main className="flex-grow py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="rounded-md overflow-hidden border border-slate-200 shadow-sm aspect-[21/8]">
            <img
              src="/images/site (1).png"
              alt="Perguntas Frequentes e Esclarecimentos MMC"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="bg-white p-6 md:p-12 rounded-sm shadow-sm border border-light-gray">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                question={faq.q}
                answer={faq.a}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>
        </div>
      </main>

      <GCNFooterCTA />
      <GCNFooter />
    </div>
  );
}
