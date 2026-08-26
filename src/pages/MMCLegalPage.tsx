import React, { useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { MMCNavigation } from "../components/MMCNavigation";
import { MMCFooter } from "../components/MMCFooter";
import { useLanguage } from "../context/LanguageContext";
import {
  ShieldCheck,
  Lock,
  FileText,
  Cookie,
  AlertTriangle,
  Cpu,
  EyeOff,
  Accessibility,
  Mail,
  ChevronRight,
} from "lucide-react";

type LegalSection = {
  id: string;
  icon: React.ElementType;
  title: {
    ES: string;
    PT: string;
    EN: string;
  };
  content: {
    ES: React.ReactNode;
    PT: React.ReactNode;
    EN: React.ReactNode;
  };
};

const legalSections: LegalSection[] = [
  {
    id: "legal-notice",
    icon: FileText,
    title: {
      ES: "Aviso Legal",
      PT: "Aviso Legal",
      EN: "Legal Notice",
    },
    content: {
      ES: (
        <div className="space-y-4">
          <p>
            Missionary Medical Care (MMC) es una iniciativa internacional dedicada al desarrollo de recursos, educación, investigación, colaboración profesional y soluciones relacionadas con la salud de trabajadores transculturales y sus familias.
          </p>
          <p>
            Este sitio web tiene carácter institucional, informativo y educativo.
          </p>
          <p>
            La información publicada en este sitio tiene como finalidad presentar la identidad, propósito, áreas de trabajo, proyectos y actividades de MMC.
          </p>
          <p className="p-3.5 bg-slate-900 border-l-3 border-[#0D9488] text-slate-200 text-sm font-medium">
            La información disponible en este sitio no constituye, por sí misma, una oferta de servicios médicos, diagnóstico, tratamiento, prescripción ni una relación médico-paciente.
          </p>
          <p>
            MMC podrá actualizar, modificar o retirar contenidos del sitio cuando resulte necesario.
          </p>
          <p>
            Los contenidos, textos, elementos gráficos, marcas, logotipos y demás materiales publicados en este sitio están protegidos por los derechos que resulten aplicables. Su utilización, reproducción o distribución no autorizada podrá estar restringida.
          </p>
        </div>
      ),
      PT: (
        <div className="space-y-4">
          <p>
            A Missionary Medical Care (MMC) é uma iniciativa internacional dedicada ao desenvolvimento de recursos, educação, pesquisa, colaboração profissional e soluções relacionadas à saúde de trabalhadores transculturais e suas famílias.
          </p>
          <p>
            Este website tem caráter estritamente institucional, informativo e educativo.
          </p>
          <p>
            As informações publicadas neste site têm como finalidade apresentar a identidade, o propósito, as áreas de atuação, projetos e atividades da MMC.
          </p>
          <p className="p-3.5 bg-slate-900 border-l-3 border-[#0D9488] text-slate-200 text-sm font-medium">
            As informações disponíveis neste site não constituem, por si mesmas, uma oferta de serviços médicos, diagnóstico, tratamento, prescrição médica nem uma relação médico-paciente.
          </p>
          <p>
            A MMC poderá atualizar, modificar ou remover conteúdos do site sempre que necessário.
          </p>
          <p>
            Os conteúdos, textos, elementos visuais, marcas e logotipos publicados estão protegidos pelas legislações aplicáveis de direitos de autor e propriedade intelectual.
          </p>
        </div>
      ),
      EN: (
        <div className="space-y-4">
          <p>
            Missionary Medical Care (MMC) is an international initiative dedicated to developing resources, education, research, professional collaboration, and healthcare solutions for cross-cultural workers and their families.
          </p>
          <p>
            This website is strictly institutional, informational, and educational.
          </p>
          <p>
            The information published herein is intended to present MMC’s identity, purpose, focus areas, projects, and activities.
          </p>
          <p className="p-3.5 bg-slate-900 border-l-3 border-[#0D9488] text-slate-200 text-sm font-medium">
            The information available on this site does not constitute, in itself, an offer of medical services, diagnosis, treatment, prescription, or a physician-patient relationship.
          </p>
          <p>
            MMC reserves the right to update, modify, or remove website contents whenever necessary.
          </p>
          <p>
            All texts, graphics, trademarks, logos, and materials published on this website are protected by applicable intellectual property rights.
          </p>
        </div>
      ),
    },
  },

  {
    id: "privacy",
    icon: Lock,
    title: {
      ES: "Política de Privacidad",
      PT: "Política de Privacidade",
      EN: "Privacy Policy",
    },
    content: {
      ES: (
        <div className="space-y-5">
          <div className="space-y-2">
            <h3 className="text-base font-bold text-white uppercase tracking-wider text-teal-400">Alcance</h3>
            <p>
              Esta Política de Privacidad se aplica a la información que pueda ser recopilada mediante este sitio web en el contexto de sus actividades institucionales. MMC procura aplicar principios de minimización de datos, transparencia, seguridad y uso responsable de la información.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-base font-bold text-white uppercase tracking-wider text-teal-400">Información que podemos recibir</h3>
            <p>
              Dependiendo de las funcionalidades disponibles, MMC podrá recibir información proporcionada voluntariamente por el usuario, como:
            </p>
            <ul className="list-disc list-inside space-y-1 text-slate-300 pl-2">
              <li>Nombre y datos de contacto general;</li>
              <li>Dirección de correo electrónico;</li>
              <li>Organización, iglesia o entidad de envío;</li>
              <li>Profesión o área de interés institucional;</li>
              <li>Información relacionada con una solicitud institucional.</li>
            </ul>
          </div>

          <div className="space-y-2 p-4 bg-slate-900/90 border border-teal-500/30 rounded-sm">
            <h3 className="text-base font-bold text-white uppercase tracking-wider text-amber-400">Información de salud</h3>
            <p>
              Este sitio institucional <strong>no está diseñado</strong> para la recopilación pública de historias clínicas ni para la recepción de información médica sensible con el propósito de realizar una consulta clínica.
            </p>
            <p className="text-xs text-slate-300">
              Por ello, los usuarios no deben enviar mediante los formularios generales del sitio diagnósticos, síntomas, resultados de exámenes, fotografías clínicas, listas de medicamentos, historias clínicas o información médica de terceros.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-base font-bold text-white uppercase tracking-wider text-teal-400">Finalidad y Minimización</h3>
            <p>
              La información recibida mediante el sitio podrá utilizarse para responder solicitudes, mantener comunicaciones institucionales, gestionar contactos profesionales, desarrollar colaboraciones y mejorar el funcionamiento del sitio.
            </p>
            <blockquote className="border-l-3 border-[#0D9488] pl-3 py-1 font-semibold text-teal-300 uppercase tracking-widest text-xs">
              “Cuidar sin Exponer.”
            </blockquote>
          </div>

          <div className="space-y-2">
            <h3 className="text-base font-bold text-white uppercase tracking-wider text-teal-400">Seguridad y Actualizaciones</h3>
            <p>
              MMC procura aplicar medidas técnicas y organizativas razonables para proteger la información frente a acceso, modificación, pérdida, divulgación o utilización no autorizada. Esta política podrá actualizarse periódicamente.
            </p>
          </div>
        </div>
      ),
      PT: (
        <div className="space-y-5">
          <div className="space-y-2">
            <h3 className="text-base font-bold text-white uppercase tracking-wider text-teal-400">Escopo</h3>
            <p>
              Esta Política de Privacidade aplica-se às informações que possam ser coletadas através deste website no contexto de suas atividades institucionais. A MMC adota princípios de minimização de dados, transparência, segurança e uso responsável.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-base font-bold text-white uppercase tracking-wider text-teal-400">Informações que podemos receber</h3>
            <p>
              A MMC poderá receber informações fornecidas voluntariamente pelo usuário, tais como nome, e-mail, organização, profissão e mensagens de contato institucional.
            </p>
          </div>

          <div className="space-y-2 p-4 bg-slate-900/90 border border-teal-500/30 rounded-sm">
            <h3 className="text-base font-bold text-white uppercase tracking-wider text-amber-400">Dados de Saúde e Histórico Clínico</h3>
            <p>
              Este website institucional <strong>não está configurado</strong> para a coleta pública de prontuários nem para o envio de dados clínicos sensíveis com a finalidade de atendimento médico.
            </p>
            <p className="text-xs text-slate-300">
              Solicitamos que os usuários não enviem diagnósticos, sintomas, laudos de exames ou fotos clínicas pelos formulários públicos do site.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-base font-bold text-white uppercase tracking-wider text-teal-400">Finalidade e Minimização</h3>
            <blockquote className="border-l-3 border-[#0D9488] pl-3 py-1 font-semibold text-teal-300 uppercase tracking-widest text-xs">
              “Cuidar sem Expor.”
            </blockquote>
          </div>
        </div>
      ),
      EN: (
        <div className="space-y-5">
          <div className="space-y-2">
            <h3 className="text-base font-bold text-white uppercase tracking-wider text-teal-400">Scope</h3>
            <p>
              This Privacy Policy applies to information collected through this website within institutional activities. MMC applies data minimization, transparency, and high security standards.
            </p>
          </div>

          <div className="space-y-2 p-4 bg-slate-900/90 border border-teal-500/30 rounded-sm">
            <h3 className="text-base font-bold text-white uppercase tracking-wider text-amber-400">Health and Sensitive Clinical Data</h3>
            <p>
              This institutional site is <strong>not designed</strong> for public intake of clinical records or sensitive health data for medical consultation.
            </p>
            <p className="text-xs text-slate-300">
              Users must not submit symptoms, diagnoses, exam results, clinical photos, or prescription lists through general contact forms.
            </p>
          </div>

          <div className="space-y-2">
            <blockquote className="border-l-3 border-[#0D9488] pl-3 py-1 font-semibold text-teal-300 uppercase tracking-widest text-xs">
              “Care Without Exposure.”
            </blockquote>
          </div>
        </div>
      ),
    },
  },

  {
    id: "cookies",
    icon: Cookie,
    title: {
      ES: "Política de Cookies",
      PT: "Política de Cookies",
      EN: "Cookie Policy",
    },
    content: {
      ES: (
        <div className="space-y-3">
          <p>
            Este sitio puede utilizar cookies y tecnologías similares necesarias para su funcionamiento técnico y, cuando corresponda, para comprender de forma anónima cómo se utiliza el sitio.
          </p>
          <p>
            Las cookies utilizadas corresponden estrictamente a las tecnologías implementadas para seguridad, preferencias de idioma y rendimiento del sitio.
          </p>
          <p>
            El usuario puede gestionar o deshabilitar las cookies a través de la configuración de su navegador web en cualquier momento.
          </p>
        </div>
      ),
      PT: (
        <div className="space-y-3">
          <p>
            Este site pode utilizar cookies essenciais e tecnologias similares necessárias para o seu funcionamento seguro e preferências de navegação (como idioma selecionado).
          </p>
          <p>
            O usuário pode configurar ou desativar o armazenamento de cookies nas opções do seu próprio navegador.
          </p>
        </div>
      ),
      EN: (
        <div className="space-y-3">
          <p>
            This website may use essential cookies and similar technologies required for technical operation, security, and interface language preferences.
          </p>
          <p>
            Users can manage or disable cookie settings directly through their web browser preferences at any time.
          </p>
        </div>
      ),
    },
  },

  {
    id: "terms",
    icon: ShieldCheck,
    title: {
      ES: "Términos de Uso",
      PT: "Termos de Uso",
      EN: "Terms of Use",
    },
    content: {
      ES: (
        <div className="space-y-4">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-white uppercase tracking-wider text-teal-400">Naturaleza del sitio</h3>
            <p>
              El sitio web de Missionary Medical Care tiene carácter principalmente institucional, informativo y educativo. Su contenido está destinado a facilitar información sobre MMC, sus proyectos, actividades, investigaciones, programas educativos, red profesional y áreas de trabajo.
            </p>
          </div>

          <div className="space-y-1">
            <h3 className="text-base font-bold text-white uppercase tracking-wider text-teal-400">Información médica</h3>
            <p>
              La información publicada en este sitio no debe interpretarse como diagnóstico médico, recomendación terapéutica individualizada, prescripción, consulta médica, seguimiento clínico o servicio de emergencia.
            </p>
          </div>

          <div className="space-y-1">
            <h3 className="text-base font-bold text-white uppercase tracking-wider text-teal-400">Uso responsable y Contenido externo</h3>
            <p>
              Los usuarios deben utilizar el sitio de manera lícita y responsable. No deberán utilizar los formularios del sitio para enviar información médica confidencial no autorizada. El sitio puede contener enlaces a recursos externos de organizaciones afines sobre los cuales MMC no ejerce control directo.
            </p>
          </div>
        </div>
      ),
      PT: (
        <div className="space-y-4">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-white uppercase tracking-wider text-teal-400">Natureza do site</h3>
            <p>
              O website da Missionary Medical Care tem caráter estritamente institucional, informativo e educacional.
            </p>
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-white uppercase tracking-wider text-teal-400">Informações Médicas</h3>
            <p>
              Os conteúdos publicados não devem ser interpretados como consulta clínica, prescrição ou diagnóstico médico.
            </p>
          </div>
        </div>
      ),
      EN: (
        <div className="space-y-4">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-white uppercase tracking-wider text-teal-400">Nature of the Site</h3>
            <p>
              The Missionary Medical Care website is primarily institutional, informational, and educational.
            </p>
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-white uppercase tracking-wider text-teal-400">Medical Information</h3>
            <p>
              Information on this site is not a substitute for clinical diagnosis, individualized therapy, or emergency services.
            </p>
          </div>
        </div>
      ),
    },
  },

  {
    id: "medical-disclaimer",
    icon: AlertTriangle,
    title: {
      ES: "Medical Disclaimer",
      PT: "Aviso Médico (Medical Disclaimer)",
      EN: "Medical Disclaimer",
    },
    content: {
      ES: (
        <div className="space-y-4">
          <div className="p-4 bg-slate-900 border-l-4 border-amber-500 rounded-r-sm space-y-2">
            <h3 className="text-base font-bold text-white uppercase tracking-wider text-amber-400">Información institucional y educativa</h3>
            <p className="text-slate-200">
              La información disponible en este sitio se proporciona con finalidad institucional, educativa e informativa. No constituye una consulta médica individualizada ni sustituye una evaluación profesional. La información publicada no debe utilizarse como base exclusiva para iniciar, modificar o suspender tratamientos médicos.
            </p>
          </div>

          <div className="space-y-1">
            <h3 className="text-base font-bold text-white uppercase tracking-wider text-teal-400">Emergencias</h3>
            <p>
              Este sitio <strong>no constituye un servicio de emergencias médicas</strong>. Ante una situación de emergencia, el usuario debe acudir inmediatamente a los servicios locales de urgencia médica disponibles en su país o región.
            </p>
          </div>

          <div className="space-y-1">
            <h3 className="text-base font-bold text-white uppercase tracking-wider text-teal-400">Telemedicina</h3>
            <p>
              La presentación de capacidades, proyectos o investigaciones relacionadas con telemedicina no significa que este sitio proporcione automáticamente servicios de telemedicina a cualquier visitante. Cualquier futura prestación de servicios clínicos estará sujeta a los requisitos profesionales, regulatorios, jurídicos, técnicos y de protección de datos que correspondan.
            </p>
          </div>
        </div>
      ),
      PT: (
        <div className="space-y-4">
          <div className="p-4 bg-slate-900 border-l-4 border-amber-500 rounded-r-sm space-y-2">
            <h3 className="text-base font-bold text-white uppercase tracking-wider text-amber-400">Finalidade Educacional e Informativa</h3>
            <p className="text-slate-200">
              O conteúdo público tem finalidade estritamente institucional e educativa, não substituindo uma avaliação médica presencial ou relação médico-paciente.
            </p>
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-white uppercase tracking-wider text-teal-400">Emergências Médicas</h3>
            <p>
              Este site não é um serviço de emergência. Em casos de urgência médica, procure imediatamente o hospital ou serviço de emergência local.
            </p>
          </div>
        </div>
      ),
      EN: (
        <div className="space-y-4">
          <div className="p-4 bg-slate-900 border-l-4 border-amber-500 rounded-r-sm space-y-2">
            <h3 className="text-base font-bold text-white uppercase tracking-wider text-amber-400">Educational & Institutional Notice</h3>
            <p className="text-slate-200">
              Information on this website is for institutional, educational, and informational purposes only. It does not replace individualized professional medical evaluation.
            </p>
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-white uppercase tracking-wider text-teal-400">Emergency Situations</h3>
            <p>
              This site is not an emergency medical service. If experiencing a medical emergency, please contact your local healthcare and emergency providers immediately.
            </p>
          </div>
        </div>
      ),
    },
  },

  {
    id: "ai",
    icon: Cpu,
    title: {
      ES: "Inteligencia Artificial",
      PT: "Inteligência Artificial",
      EN: "Artificial Intelligence",
    },
    content: {
      ES: (
        <div className="space-y-3">
          <p>
            Missionary Medical Care investiga y desarrolla aplicaciones de inteligencia artificial y tecnologías digitales como herramientas de apoyo a la educación, investigación, gestión del conocimiento y desarrollo de soluciones de salud.
          </p>
          <p className="p-3 bg-slate-900 border border-slate-800 text-teal-300 font-medium text-sm">
            La inteligencia artificial no debe interpretarse como sustituto del juicio profesional humano.
          </p>
          <p>
            Las capacidades concretas de cualquier herramienta de inteligencia artificial dependerán de su diseño, finalidad, validación y contexto de utilización.
          </p>
        </div>
      ),
      PT: (
        <div className="space-y-3">
          <p>
            A MMC pesquisa e desenvolve aplicações de inteligência artificial e saúde digital como ferramentas assistivas para educação, pesquisa e suporte a decisões.
          </p>
          <p className="p-3 bg-slate-900 border border-slate-800 text-teal-300 font-medium text-sm">
            A IA não substitui em nenhuma hipótese o critério clínico e julgamento profissional humano.
          </p>
        </div>
      ),
      EN: (
        <div className="space-y-3">
          <p>
            MMC explores and develops AI applications as assistive tools for education, clinical knowledge management, and research.
          </p>
          <p className="p-3 bg-slate-900 border border-slate-800 text-teal-300 font-medium text-sm">
            Artificial intelligence is not a substitute for human clinical judgment.
          </p>
        </div>
      ),
    },
  },

  {
    id: "opsec",
    icon: EyeOff,
    title: {
      ES: "Healthcare OPSEC",
      PT: "Healthcare OPSEC e Sigilo",
      EN: "Healthcare OPSEC",
    },
    content: {
      ES: (
        <div className="space-y-3">
          <p>
            MMC considera la protección de las personas, sus familias, sus equipos y su información como parte fundamental de su responsabilidad institucional.
          </p>
          <p>
            Por este motivo, el sitio público evita publicar información operacional sensible que pueda aumentar innecesariamente la exposición o vulnerabilidad de personas o comunidades.
          </p>
          <p>
            La información pública sobre Healthcare OPSEC se limita deliberadamente a principios, objetivos y conceptos generales. Los procedimientos internos de seguridad y protección no forman parte del contenido público del sitio.
          </p>
        </div>
      ),
      PT: (
        <div className="space-y-3">
          <p>
            A proteção das pessoas, de suas famílias e do histórico de saúde é um pilar inegociável da MMC.
          </p>
          <p>
            A informação pública sobre Healthcare OPSEC restringe-se propositalmente a princípios e diretrizes gerais. Protocolos operacionais internos de segurança não são publicados na camada pública do website.
          </p>
        </div>
      ),
      EN: (
        <div className="space-y-3">
          <p>
            Safeguarding cross-cultural workers, families, and sensitive health records is fundamental to MMC’s mission.
          </p>
          <p>
            Public healthcare OPSEC information is intentionally limited to high-level principles and strategic concepts. Operational security protocols remain confidential.
          </p>
        </div>
      ),
    },
  },

  {
    id: "accessibility",
    icon: Accessibility,
    title: {
      ES: "Accesibilidad",
      PT: "Acessibilidade",
      EN: "Accessibility",
    },
    content: {
      ES: (
        <div className="space-y-3">
          <p>
            Missionary Medical Care procura desarrollar un sitio web accesible y usable para el mayor número posible de personas.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-300 text-xs sm:text-sm pt-2">
            <li className="p-2.5 bg-slate-900 border border-slate-800 rounded-xs flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
              Navegación clara y predecible
            </li>
            <li className="p-2.5 bg-slate-900 border border-slate-800 rounded-xs flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
              Estructura semántica HTML5
            </li>
            <li className="p-2.5 bg-slate-900 border border-slate-800 rounded-xs flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
              Contraste de color adecuado
            </li>
            <li className="p-2.5 bg-slate-900 border border-slate-800 rounded-xs flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
              Compatibilidad con tecnologías de asistencia
            </li>
          </ul>
        </div>
      ),
      PT: (
        <div className="space-y-3">
          <p>
            A MMC busca garantir um website acessível com navegação estruturada, alto contraste, semântica web e suporte a leitores de tela.
          </p>
        </div>
      ),
      EN: (
        <div className="space-y-3">
          <p>
            MMC is dedicated to delivering an accessible web experience through clear navigation, proper contrast ratios, and semantic structure.
          </p>
        </div>
      ),
    },
  },

  {
    id: "contact",
    icon: Mail,
    title: {
      ES: "Contacto Institucional",
      PT: "Contato Institucional",
      EN: "Institutional Contact",
    },
    content: {
      ES: (
        <div className="space-y-3">
          <p>
            Para cuestiones relacionadas con información institucional, colaboraciones, red profesional, investigación, educación o alianzas, utilice los canales oficiales de contacto disponibles en este sitio.
          </p>
          <p className="p-3.5 bg-amber-950/40 border border-amber-500/40 rounded-sm text-amber-200 text-xs sm:text-sm font-medium">
            <strong>Importante:</strong> no utilice los formularios generales de contacto para enviar diagnósticos, historias clínicas, fotografías clínicas, resultados médicos o información sanitaria sensible.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0D9488] hover:bg-teal-600 text-white font-bold text-xs uppercase tracking-widest transition-all rounded-xs"
            >
              <span>Ir a Contacto Institucional</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      ),
      PT: (
        <div className="space-y-3">
          <p>
            Para assuntos institucionais, parcerias ou adesão à rede profissional, utilize a nossa página oficial de contato.
          </p>
          <p className="p-3.5 bg-amber-950/40 border border-amber-500/40 rounded-sm text-amber-200 text-xs sm:text-sm font-medium">
            <strong>Importante:</strong> Não utilize formulários públicos de contato para envio de diagnósticos ou dados médicos sensíveis.
          </p>
        </div>
      ),
      EN: (
        <div className="space-y-3">
          <p>
            For institutional inquiries, partnerships, or professional network collaboration, please reach out via our contact page.
          </p>
          <p className="p-3.5 bg-amber-950/40 border border-amber-500/40 rounded-sm text-amber-200 text-xs sm:text-sm font-medium">
            <strong>Important:</strong> Do not use public contact forms to send clinical diagnoses, medical records, or sensitive health data.
          </p>
        </div>
      ),
    },
  },
];

export function MMCLegalPage() {
  const { language } = useLanguage();
  const location = useLocation();

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === "PT") return pt;
    if (language === "EN") return en;
    return es;
  };

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.replace("#", ""));
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [location]);

  return (
    <main className="min-h-screen bg-[#0F172A] text-white flex flex-col font-sans selection:bg-[#0D9488] selection:text-white">
      <MMCNavigation />

      {/* Hero */}
      <section className="pt-32 md:pt-40 pb-16 bg-[#080D1A] border-b border-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-950/30 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 md:px-12 space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/90 border border-teal-500/30 text-teal-300 text-xs font-bold tracking-widest uppercase">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0D9488]" />
            <span>Missionary Medical Care</span>
          </div>

          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl md:text-6xl text-white tracking-tight">
            {getTranslation(
              "Legal & Privacidad",
              "Legal & Privacidade",
              "Legal & Privacy"
            )}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl font-normal leading-relaxed font-sans">
            {getTranslation(
              "Información legal, privacidad y condiciones generales de uso del sitio institucional de Missionary Medical Care.",
              "Informações legais, privacidade e condições gerais de uso do website institucional da Missionary Medical Care.",
              "Legal notices, privacy policies, and general terms of use for the Missionary Medical Care institutional website."
            )}
          </p>

          {/* Quick Index Badges */}
          <div className="pt-4 flex flex-wrap gap-2">
            {legalSections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="px-3 py-1.5 rounded-xs bg-[#1E293B] hover:bg-teal-900/40 border border-slate-700 hover:border-teal-500/50 text-[11px] font-semibold text-slate-300 hover:text-teal-300 transition-all font-sans"
              >
                {sec.title[language]}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Sections List */}
      <section className="py-16 md:py-24 px-6 md:px-12 bg-[#0F172A] flex-1">
        <div className="max-w-4xl mx-auto space-y-16">
          {legalSections.map((section) => {
            const Icon = section.icon;
            return (
              <article
                key={section.id}
                id={section.id}
                className="border-t border-slate-800 pt-10 scroll-mt-28 space-y-6"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xs bg-[#1E293B] border border-teal-500/30 flex items-center justify-center text-[#0D9488] shrink-0">
                    <Icon className="w-5 h-5 text-[#0D9488]" />
                  </div>
                  <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white tracking-tight">
                    {section.title[language]}
                  </h2>
                </div>

                <div className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans pl-1">
                  {section.content[language]}
                </div>
              </article>
            );
          })}

          <div className="border-t border-slate-800 pt-8 text-xs text-slate-400 font-sans leading-relaxed">
            <p>
              {getTranslation(
                "Esta información se refiere al sitio institucional de Missionary Medical Care. Las funcionalidades y servicios que puedan desarrollarse en el futuro estarán sujetos a sus correspondientes condiciones, requisitos y políticas.",
                "Estas informações referem-se ao website institucional da Missionary Medical Care. Serviços ou plataformas futuras estarão sujeitas aos seus respectivos requisitos e políticas regulatórias.",
                "This notice pertains to the Missionary Medical Care institutional website. Future clinical capabilities will be subject to applicable regulatory and data protection frameworks."
              )}
            </p>
          </div>
        </div>
      </section>

      <MMCFooter />
    </main>
  );
}

export default MMCLegalPage;
