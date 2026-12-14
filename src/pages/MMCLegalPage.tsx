import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { MMCNavigation } from "../components/MMCNavigation";
import { MMCFooter } from "../components/MMCFooter";
import { useLanguage } from "../context/LanguageContext";
import { ShieldCheck, Lock, FileText, Cookie } from "lucide-react";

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
    id: "aviso-legal",
    icon: FileText,
    title: {
      ES: "Aviso Legal, Identificación y Alcance Profesional",
      PT: "Aviso Legal, Identificação e Escopo Profissional",
      EN: "Legal Notice, Identification & Professional Scope",
    },
    content: {
      ES: (
        <div className="space-y-4">
          <p className="text-xs text-slate-400"><strong>Última actualización:</strong> [DD/MM/AAAA]</p>
          <h3 className="text-lg font-bold text-white">1. Identificación del Titular y Responsable Editorial</h3>
          <p>
            En cumplimiento de los principios de transparencia digital y normativa aplicable (incluido el art. 10 de la Ley 34/2002 LSSI-CE cuando resulte aplicable y la normativa vigente en Bolivia), se informa que este portal es operado y coordinado por:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Iniciativa:</strong> Missionary Medical Care (MMC)</li>
            <li><strong>Titular / Responsable legal:</strong> [Nombre completo de la persona física o denominación social de la entidad]</li>
            <li><strong>Identificación fiscal / registro:</strong> [NIT / NIF / Número de registro, si aplica]</li>
            <li><strong>Domicilio de contacto:</strong> [Ciudad, País — dirección legal de notificaciones]</li>
            <li><strong>Correo electrónico institucional:</strong> missionarymedicalcare@gmail.com</li>
          </ul>
          <h3 className="text-lg font-bold text-white pt-2">2. Naturaleza Exclusivamente Educativa (No Centro Sanitario)</h3>
          <p>
            Missionary Medical Care (MMC) es una iniciativa cristiana de educación preventiva, alfabetización en salud y preparación para misioneros, familias, iglesias y organizaciones.
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>MMC <strong>no es una clínica, hospital, consultorio médico ni operador de servicios de telemedicina asistencial</strong>.</li>
            <li>Este portal <strong>no ofrece ni presta consultas médicas, diagnósticos, prescripciones de medicamentos, interpretación individualizada de exámenes, triaje clínico individual ni atención de urgencias</strong>.</li>
          </ul>
          <h3 className="text-lg font-bold text-white pt-2">3. Identificación Profesional y Límites Jurisdiccionales</h3>
          <p>
            La coordinación editorial de contenidos de salud está a cargo del <strong>Dr. Samuel Pereira da Silva</strong>, Médico Cirujano titulado en Bolivia (<em>Universidad de Aquino Bolivia — UDABOL</em>), con ejercicio profesional sujeto exclusivamente a su habilitación y registro médico vigente en Bolivia (<strong>Matrícula Profesional MSyD N.º [INSERIR]</strong>).
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>La publicación de contenidos educativos en español, portugués o inglés en este portal <strong>no constituye ejercicio clínico ni habilitación profesional en España, Brasil ni terceros países</strong>.</li>
            <li>El título profesional en España se encuentra en trámite de homologación (sin colegiación española activa) y no existe registro médico activo (CRM) en Brasil. Las áreas temáticas abordadas (como atención primaria, prevención, urgencias o cuidado del adulto mayor) corresponden a ámbitos de divulgación educativa general y no a títulos de especialidad médica oficial.</li>
          </ul>
          <h3 className="text-lg font-bold text-white pt-2">4. Exclusión de Relación Médico-Paciente y Emergencias</h3>
          <p>
            El acceso a este sitio web, la lectura de artículos, la descarga de guías PDF o el visionado de vídeos <strong>no crean una relación médico-paciente</strong> ni sustituyen la valoración presencial de un profesional de la salud debidamente habilitado en su país.
          </p>
          <p className="p-3.5 bg-slate-900 border-l-4 border-[#0D9488] text-slate-200 text-sm font-medium">
            En caso de emergencia médica o síntomas graves, NO utilice este sitio web ni sus formularios: contacte inmediatamente con los servicios locales de emergencia o acuda al centro sanitario más cercano.
          </p>
        </div>
      ),
      PT: (
        <div className="space-y-4">
          <p className="text-xs text-slate-400"><strong>Última atualização:</strong> [DD/MM/AAAA]</p>
          <h3 className="text-lg font-bold text-white">1. Identificação do Titular e Responsável Editorial</h3>
          <p>
            Em cumprimento aos princípios de transparência digital e à legislação aplicável (incluindo o art. 10 da Lei 34/2002 LSSI-CE quando aplicável e a legislação vigente na Bolívia), informa-se que este portal é operado e coordenado por:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Iniciativa:</strong> Missionary Medical Care (MMC)</li>
            <li><strong>Titular / Responsável legal:</strong> [Nome completo da pessoa física ou razão social da entidade]</li>
            <li><strong>Identificação fiscal / registro:</strong> [NIT / NIF / CPF / Número de registro, se aplicável]</li>
            <li><strong>Domicílio de contato:</strong> [Cidade, País — endereço legal para notificações]</li>
            <li><strong>E-mail institucional:</strong> missionarymedicalcare@gmail.com</li>
          </ul>
          <h3 className="text-lg font-bold text-white pt-2">2. Natureza Exclusivamente Educativa (Não é Centro de Saúde)</h3>
          <p>
            A Missionary Medical Care (MMC) é uma iniciativa cristã de educação preventiva, alfabetização em saúde e preparação para missionários, famílias, igrejas e organizações.
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>A MMC <strong>não é clínica, hospital, consultório médico nem operadora de telemedicina assistencial</strong>.</li>
            <li>Este portal <strong>não oferece nem presta consultas médicas, diagnósticos, prescrições de medicamentos, interpretação individualizada de exames, triagem clínica individual nem atendimento de urgências</strong>.</li>
          </ul>
          <h3 className="text-lg font-bold text-white pt-2">3. Identificação Profissional e Limites Jurisdicionais</h3>
          <p>
            A coordenação editorial de conteúdos de saúde está a cargo do <strong>Dr. Samuel Pereira da Silva</strong>, Médico Cirurgião graduado na Bolívia (<em>Universidad de Aquino Bolivia — UDABOL</em>), com exercício profissional sujeito exclusivamente à sua habilitação e registro médico vigente na Bolívia (<strong>Matrícula Profissional MSyD N.º [INSERIR]</strong>).
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>A publicação de conteúdos educativos em espanhol, português ou inglês neste portal <strong>não constitui exercício clínico nem habilitação profissional na Espanha, no Brasil ou em terceiros países</strong>.</li>
            <li>O diploma profissional na Espanha encontra-se em processo de homologação (sem registro em colégio médico espanhol ativo) e não há registro médico ativo (CRM) no Brasil. As áreas temáticas abordadas correspondem à divulgação educativa geral e não a títulos de especialidade médica oficial.</li>
          </ul>
          <h3 className="text-lg font-bold text-white pt-2">4. Exclusão de Relação Médico-Paciente e Emergências</h3>
          <p>
            O acesso a este site, a leitura de artigos, o download de guias em PDF ou a visualização de vídeos <strong>não criam relação médico-paciente</strong> nem substituem avaliação presencial por profissional habilitado em seu país.
          </p>
          <p className="p-3.5 bg-slate-900 border-l-4 border-[#0D9488] text-slate-200 text-sm font-medium">
            Em caso de emergência médica ou sintomas graves, NÃO utilize este site nem seus formulários: contate imediatamente os serviços locais de emergência ou dirija-se ao serviço de saúde mais próximo.
          </p>
        </div>
      ),
      EN: (
        <div className="space-y-4">
          <p className="text-xs text-slate-400"><strong>Last updated:</strong> [DD/MM/YYYY]</p>
          <h3 className="text-lg font-bold text-white">1. Identification of Owner and Editorial Lead</h3>
          <p>
            In compliance with digital transparency principles and applicable regulations, this portal is operated and coordinated by:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Initiative:</strong> Missionary Medical Care (MMC)</li>
            <li><strong>Legal Owner / Controller:</strong> [Full legal name of individual or entity]</li>
            <li><strong>Tax / Registration ID:</strong> [Tax ID / Registration number, if applicable]</li>
            <li><strong>Contact Address:</strong> [City, Country — legal notice address]</li>
            <li><strong>Institutional Email:</strong> missionarymedicalcare@gmail.com</li>
          </ul>
          <h3 className="text-lg font-bold text-white pt-2">2. Strictly Educational Nature (Not a Healthcare Facility)</h3>
          <p>
            Missionary Medical Care (MMC) is a Christian initiative for preventive education, health literacy, and preparedness for missionaries, families, churches, and organizations.
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>MMC <strong>is not a clinic, hospital, medical office, or clinical telemedicine provider</strong>.</li>
            <li>This portal <strong>does not offer or provide medical consultations, diagnoses, prescriptions, individualized test interpretation, individual clinical triage, or emergency care</strong>.</li>
          </ul>
          <h3 className="text-lg font-bold text-white pt-2">3. Professional Identification and Jurisdictional Limits</h3>
          <p>
            Editorial coordination of health educational content is led by <strong>Dr. Samuel Pereira da Silva</strong>, Medical Doctor graduated in Bolivia (<em>Universidad de Aquino Bolivia — UDABOL</em>), whose medical licensure applies exclusively in Bolivia (<strong>MSyD Professional License No. [INSERT]</strong>).
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Publishing educational content in Spanish, Portuguese, or English on this portal <strong>does not constitute clinical practice or medical licensure in Spain, Brazil, or third countries</strong>.</li>
          </ul>
          <h3 className="text-lg font-bold text-white pt-2">4. No Doctor-Patient Relationship & Emergencies</h3>
          <p className="p-3.5 bg-slate-900 border-l-4 border-[#0D9488] text-slate-200 text-sm font-medium">
            In case of a medical emergency or severe symptoms, DO NOT use this website or its forms: immediately contact local emergency services or go to the nearest healthcare facility.
          </p>
        </div>
      ),
    },
  },
  {
    id: "privacidad",
    icon: Lock,
    title: {
      ES: "Política de Privacidad y Protección de Datos («Cuidar sin Exponer»)",
      PT: "Política de Privacidade e Proteção de Dados («Cuidar sem Expor»)",
      EN: "Privacy Policy & Data Protection (\"Care without Exposure\")",
    },
    content: {
      ES: (
        <div className="space-y-4">
          <p className="text-xs text-slate-400"><strong>Última actualización:</strong> [DD/MM/AAAA]</p>
          <p>
            Esta Política describe cómo tratamos los datos personales recogidos a través de este sitio web, en conformidad con el principio de minimización (<strong>Healthcare OPSEC / Cuidar sin Exponer</strong>) y los estándares aplicables del <strong>RGPD (UE 2016/679)</strong>, el <strong>Decreto Supremo N.º 1793 (art. 56, Bolivia)</strong> y la <strong>LGPD (Lei 13.709/2018, Brasil)</strong> cuando corresponda.
          </p>
          <h3 className="text-lg font-bold text-white">1. Responsable del Tratamiento</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Responsable:</strong> [Nombre completo del titular o entidad]</li>
            <li><strong>Correo para ejercicio de derechos y privacidad:</strong> missionarymedicalcare@gmail.com</li>
          </ul>
          <h3 className="text-lg font-bold text-white">2. Principio de Minimización y Datos Recogidos</h3>
          <p>Este portal está diseñado para navegarse libremente sin registro de usuario. Únicamente tratamos datos estrictamente necesarios cuando el usuario los facilita voluntariamente:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Contacto institucional:</strong> Nombre y correo electrónico enviados mediante el formulario o correo de contacto.</li>
            <li><strong>Datos técnicos mínimos:</strong> Registros básicos de seguridad y conectividad gestionados por la infraestructura de alojamiento.</li>
          </ul>
          <h3 className="text-lg font-bold text-white">3. Prohibición de Envío de Datos de Salud (Categorías Especiales)</h3>
          <p>
            Este portal <strong>no recopila, no solicita y no está habilitado para tratar datos personales relativos a la salud</strong> (art. 9 RGPD / art. 11 LGPD), historias clínicas, fotografías médicas, resultados de laboratorio ni ubicaciones sensibles de misioneros en países restringidos.
          </p>
          <p>
            Si un usuario envía espontáneamente datos clínicos o información sanitaria identificable a través del formulario institucional, <strong>dichos datos no serán evaluados clínicamente y serán eliminados de forma segura a la mayor brevedad posible</strong>.
          </p>
          <h3 className="text-lg font-bold text-white">4. Finalidad y Base Jurídica</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Atender consultas institucionales, educativas o de colaboración:</strong> Consentimiento expreso (art. 6.1.a RGPD / art. 7.º, I LGPD / art. 56 DS 1793) mediante casilla no premarcada.</li>
            <li><strong>Seguridad del sitio web:</strong> Interés legítimo (art. 6.1.f RGPD). Nunca vendemos, alquilamos ni cedemos datos a terceros.</li>
          </ul>
          <h3 className="text-lg font-bold text-white">5. Conservación, Transferencias y Derechos</h3>
          <p>
            Los datos se conservan únicamente durante el tiempo necesario para gestionar la solicitud. Puede ejercer gratuitamente sus derechos de <strong>acceso, rectificación, supresión, oposición, limitación, portabilidad y revocación del consentimiento</strong> escribiendo a <strong>missionarymedicalcare@gmail.com</strong>, así como reclamar ante la autoridad de control competente (AEPD, ANPD o Acción de Protección de Privacidad en Bolivia).
          </p>
        </div>
      ),
      PT: (
        <div className="space-y-4">
          <p className="text-xs text-slate-400"><strong>Última atualização:</strong> [DD/MM/AAAA]</p>
          <p>
            Esta Política descreve como tratamos dados pessoais coletados neste site, em conformidade com o princípio da minimização (<strong>Healthcare OPSEC / Cuidar sem Expor</strong>) e os padrões aplicáveis do <strong>RGPD (UE 2016/679)</strong>, do <strong>Decreto Supremo N.º 1793 (art. 56, Bolívia)</strong> e da <strong>LGPD (Lei 13.709/2018, Brasil)</strong> quando aplicável.
          </p>
          <h3 className="text-lg font-bold text-white">1. Controlador / Responsável</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Responsável:</strong> [Nome completo do titular ou entidade]</li>
            <li><strong>E-mail para exercício de direitos e privacidade:</strong> missionarymedicalcare@gmail.com</li>
          </ul>
          <h3 className="text-lg font-bold text-white">2. Minimização e Dados Coletados</h3>
          <p>O portal pode ser navegado livremente sem cadastro. Apenas tratamos dados estritamente necessários fornecidos voluntariamente para contato institucional (nome e e-mail) e registros técnicos mínimos de segurança da hospedagem.</p>
          <h3 className="text-lg font-bold text-white">3. Proibição de Envio de Dados de Saúde</h3>
          <p>
            Este portal <strong>não coleta, não solicita e não está habilitado para tratar dados pessoais relativos à saúde</strong> (art. 9 RGPD / art. 11 LGPD), prontuários, fotos médicas, exames ou localizações sensíveis de missionários. Dados clínicos enviados por engano não serão avaliados e serão excluídos com segurança o mais breve possível.
          </p>
          <h3 className="text-lg font-bold text-white">4. Direitos do Titular</h3>
          <p>
            Você pode exercer gratuitamente seus direitos de <strong>acesso, retificação, exclusão, oposição, limitação, portabilidade e revogação do consentimento</strong> escrevendo para <strong>missionarymedicalcare@gmail.com</strong>.
          </p>
        </div>
      ),
      EN: (
        <div className="space-y-4">
          <p className="text-xs text-slate-400"><strong>Last updated:</strong> [DD/MM/YYYY]</p>
          <p>
            This Policy explains how personal data is processed on this website under the minimization principle (<strong>Healthcare OPSEC / Care without Exposure</strong>) and applicable standards of the <strong>GDPR (EU 2016/679)</strong>, <strong>Supreme Decree No. 1793 (Bolivia)</strong>, and <strong>LGPD (Brazil)</strong> where applicable.
          </p>
          <h3 className="text-lg font-bold text-white">1. Data Controller</h3>
          <p><strong>Controller:</strong> [Full legal name or entity] · <strong>Privacy contact:</strong> missionarymedicalcare@gmail.com</p>
          <h3 className="text-lg font-bold text-white">2. Prohibition on Health Data Submission</h3>
          <p>
            This portal <strong>does not collect, request, or process health data</strong> (GDPR Art. 9 / LGPD Art. 11), medical records, clinical photos, lab tests, or sensitive missionary locations. Any clinical data sent by mistake will be securely deleted without clinical review.
          </p>
          <h3 className="text-lg font-bold text-white">3. Data Subject Rights</h3>
          <p>
            You may exercise your rights of access, rectification, erasure, restriction, portability, objection, and withdrawal of consent by writing to <strong>missionarymedicalcare@gmail.com</strong>.
          </p>
        </div>
      ),
    },
  },
  {
    id: "terminos-y-cookies",
    icon: Cookie,
    title: {
      ES: "Términos de Uso, Propiedad Intelectual y Política de Cookies",
      PT: "Termos de Uso, Propriedade Intelectual e Política de Cookies",
      EN: "Terms of Use, Intellectual Property & Cookie Policy",
    },
    content: {
      ES: (
        <div className="space-y-4">
          <p className="text-xs text-slate-400"><strong>Última actualización:</strong> [DD/MM/AAAA]</p>
          <h3 className="text-lg font-bold text-white">1. Condiciones de Uso Educativo (MMC Academia)</h3>
          <p>
            Los cursos, guías descargables, infografías, textos y vídeos originales publicados en este portal están protegidos por derechos de autor (<strong>© 2026 Missionary Medical Care</strong>).
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Uso permitido:</strong> Uso personal, educativo, comunitario, eclesial o de capacitación misionera sin fines de lucro, citando la fuente íntegra y sin eliminar los avisos sanitarios ni descargos de responsabilidad.</li>
            <li><strong>Uso prohibido:</strong> Reproducción comercial, reventa, modificación engañosa o utilización como protocolo clínico sustitutivo de atención médica profesional.</li>
          </ul>
          <h3 className="text-lg font-bold text-white">2. Obras, Enlaces y Referencias de Terceros</h3>
          <p>
            Cuando MMC Academia comenta, reseña o ofrece guías de estudio basadas en libros, conferencias o vídeos de terceros, todos los derechos de autor de las obras originales pertenecen exclusivamente a sus respectivos titulares y no implican afiliación ni patrocinio salvo indicación expresa.
          </p>
          <h3 className="text-lg font-bold text-white">3. Exactitud y Actualización Científica</h3>
          <p>
            El conocimiento médico evoluciona continuamente. Aunque procuramos basar los contenidos en evidencia científica, no garantizamos la aplicabilidad de una información general a un caso particular.
          </p>
          <h3 className="text-lg font-bold text-white">4. Política de Cookies</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Cookies técnicas estrictamente necesarias:</strong> Este portal utiliza únicamente almacenamiento técnico imprescindible para su funcionamiento, selección de idioma (<code>ES</code>/<code>PT</code>/<code>EN</code>) y seguridad del alojamiento (exento de consentimiento previo conforme al art. 22.2 LSSI-CE).</li>
            <li><strong>Cookies de terceros y publicidad:</strong> Este sitio web <strong>no utiliza cookies publicitarias ni de perfilado comercial</strong>. Los vídeos externos se enlazan directamente a plataformas externas o utilizan modo de privacidad mejorada (<code>youtube-nocookie.com</code>).</li>
          </ul>
        </div>
      ),
      PT: (
        <div className="space-y-4">
          <p className="text-xs text-slate-400"><strong>Última atualização:</strong> [DD/MM/AAAA]</p>
          <h3 className="text-lg font-bold text-white">1. Condições de Uso Educativo (MMC Academia)</h3>
          <p>
            Os cursos, guias para download, infográficos, textos e vídeos originais publicados neste portal são protegidos por direitos autorais (<strong>© 2026 Missionary Medical Care</strong>). É autorizado o uso pessoal, educativo, comunitário ou eclesial sem fins lucrativos, desde que citada a fonte e mantidos os avisos sanitários.
          </p>
          <h3 className="text-lg font-bold text-white">2. Obras e Referências de Terceiros</h3>
          <p>
            Guias de estudo ou reflexões baseadas em livros, conferências ou vídeos de terceiros respeitam integralmente os direitos autorais de seus respectivos titulares e não implicam endosso ou afiliação institucional.
          </p>
          <h3 className="text-lg font-bold text-white">3. Política de Cookies</h3>
          <p>
            Este portal utiliza apenas armazenamento técnico estritamente necessário para funcionamento e preferência de idioma (<code>ES</code>/<code>PT</code>/<code>EN</code>), sem cookies publicitários ou de rastreamento comercial.
          </p>
        </div>
      ),
      EN: (
        <div className="space-y-4">
          <p className="text-xs text-slate-400"><strong>Last updated:</strong> [DD/MM/YYYY]</p>
          <h3 className="text-lg font-bold text-white">1. Educational Terms of Use (MMC Academy)</h3>
          <p>
            Original courses, downloadable guides, infographics, texts, and videos on this portal are protected by copyright (<strong>© 2026 Missionary Medical Care</strong>). Non-commercial personal, educational, and church use is permitted provided full attribution and health disclaimers remain intact.
          </p>
          <h3 className="text-lg font-bold text-white">2. Third-Party Works</h3>
          <p>
            Study guides or reflections on third-party books, lectures, or videos belong to their respective copyright holders and do not imply institutional endorsement.
          </p>
          <h3 className="text-lg font-bold text-white">3. Cookie Policy</h3>
          <p>
            This portal uses only strictly necessary technical storage for site operation and language selection (<code>ES</code>/<code>PT</code>/<code>EN</code>), with no advertising or profiling cookies.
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
    let targetId = location.hash.replace("#", "");
    if (!targetId) {
      if (location.pathname.includes("privac")) targetId = "privacidad";
      else if (location.pathname.includes("termin") || location.pathname.includes("term") || location.pathname.includes("cookie")) targetId = "terminos-y-cookies";
      else if (location.pathname.includes("aviso-legal") || location.pathname.includes("disclaimer")) targetId = "aviso-legal";
    }
    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [location]);

  return (
    <main className="min-h-screen bg-[#0F172A] text-white flex flex-col font-sans selection:bg-[#0D9488] selection:text-white">
      <MMCNavigation />

      <section className="pt-32 md:pt-40 pb-16 bg-[#080D1A] border-b border-slate-800 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 md:px-12 space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/90 border border-teal-500/30 text-teal-300 text-xs font-bold tracking-widest uppercase">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0D9488]" />
            <span>Missionary Medical Care</span>
          </div>

          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl md:text-6xl text-white tracking-tight">
            {getTranslation("Aviso Legal, Privacidad y Cookies", "Aviso Legal, Privacidade e Cookies", "Legal Notice, Privacy & Cookies")}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl font-normal leading-relaxed font-sans">
            {getTranslation(
              "Documentación legal, transparencia institucional y política de protección de datos («Cuidar sin Exponer») del portal educativo de Missionary Medical Care.",
              "Documentação legal, transparência institucional e política de proteção de dados («Cuidar sem Expor») do portal educativo da Missionary Medical Care.",
              "Legal documentation, institutional transparency, and data protection policy (\"Care without Exposure\") for the Missionary Medical Care educational portal."
            )}
          </p>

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
        </div>
      </section>

      <MMCFooter />
    </main>
  );
}

export default MMCLegalPage;
