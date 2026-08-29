/**
 * MMC — PUBLIC POSITIONING UPDATE
 * Version: 1.0
 *
 * PURPOSE:
 * Reposition the public website from a "medical clinic / telemedicine"
 * perception toward:
 *
 * Missionary Medical Care
 * International Missionary Care & Resilience Network
 *
 * IMPORTANT:
 * - DO NOT delete existing pages.
 * - DO NOT delete existing clinical functionality.
 * - DO NOT modify the 6-level clinical care model.
 * - DO NOT modify OPSEC functionality.
 * - DO NOT modify Academy, Network or Research architecture.
 * - DO NOT redesign the visual identity.
 *
 * CHANGE ONLY:
 * - public terminology
 * - CTAs
 * - institutional positioning
 * - semantic hierarchy
 * - public descriptions
 */

export const MMC_PUBLIC_POSITIONING = {
  brand: {
    name: "Missionary Medical Care",
    shortName: "MMC",
    descriptor: "International Missionary Care & Resilience Network",
  },

  institutionalDefinition: {
    ES: "Una red internacional cristiana dedicada a fortalecer la salud, la resiliencia y la seguridad de misioneros, trabajadores transculturales y sus familias.",
    PT: "Uma rede internacional cristã dedicada a fortalecer a saúde, a resiliência e a segurança de missionários, trabalhadores transculturais e suas famílias.",
    EN: "An international Christian network dedicated to strengthening the health, resilience, and safety of missionaries, cross-cultural workers, and their families.",
  },

  masterStatement: {
    ES: "Cuidamos de quienes fueron enviados, para que el testimonio permanezca.",
    PT: "Cuidamos de quem foi enviado, para que o testemunho permaneça.",
    EN: "We care for those who were sent, so that the witness remains.",
  },

  theologicalStatement: {
    ES: "Las misiones son el medio; la adoración es el fin.",
    PT: "Missões são o meio; a adoração é o fim.",
    EN: "Missions are the means; worship is the end.",
  },

  operationalStatement: {
    ES: "Cuidar sin Exponer",
    PT: "Cuidar sem Expor",
    EN: "Care without Exposure",
  },

  positioning: {
    ES: "MMC actúa como retaguardia para aquellos que fueron enviados, conectando prevención, preparación, educación, resiliencia, seguridad, recursos de salud, experiencia profesional y escalamiento cuando sea necesario.",
    PT: "A MMC atua como retaguarda para aqueles que foram enviados, conectando prevenção, preparação, educação, resiliência, segurança, recursos de saúde, expertise profissional e escalonamento quando necessário.",
    EN: "MMC acts as a support network for those sent, connecting prevention, preparation, education, resilience, safety, health resources, professional expertise, and escalation when needed.",
  },

  medicalPositioning: {
    ES: "La medicina es una capacidad profesional dentro de la infraestructura de retaguardia de MMC. No constituye, aisladamente, la identidad institucional de la organización.",
    PT: "A medicina é uma capacidade profissional dentro da infraestrutura de retaguarda da MMC. Não constitui, isoladamente, a identidade institucional da organização.",
    EN: "Medicine is a professional capability within MMC's support infrastructure. It does not solely define the organization's institutional identity.",
  },
} as const;

export const MMC_LANGUAGE = {
  preferred: {
    care: "Cuidado",
    support: "Suporte",
    missionaryCare: "Cuidado Missionário",
    missionarySupport: "Retaguarda Missionária",
    accessSupport: "Acessar a Retaguarda",
    professionalSupport: "Suporte Profissional",
    clinicalSupport: "Apoio Clínico",
    resilience: "Resiliência",
    prevention: "Prevenção",
    preparation: "Preparação",
    safety: "Segurança",
    escalation: "Escalonamento",
    missionary: "Missionário",
    transculturalWorker: "Trabalhador Transcultural",
    families: "Famílias Missionárias",
    sendingOrganizations: "Organizações Enviadoras",
    professionalNetwork: "Rede Profissional",
  },

  avoidPublic: {
    requestAppointment: "Solicitar información institucional",
    scheduleAppointment: "Coordinar contacto institucional",
    requestMedicalCare: "Solicitar atendimento médico",
    clinic: "Clínica",
    hospital: "Hospital",
    healthInsurance: "Seguro de saúde",
    healthPlan: "Plano de saúde",
    coverage: "Cobertura",
    patientArea: "Área do paciente",
    chooseDoctor: "Escolha seu médico",
    onlineConsultation: "Consulta online",
    medicalMarketplace: "Marketplace médico",
  },

  clinicalOnly: {
    patient: "Paciente",
    consultation: "Contacto institucional",
    diagnosis: "Diagnóstico",
    treatment: "Tratamento",
    prescription: "Prescrição",
    medicalRecord: "Prontuário",
    telemedicine: "Telemedicina",
    clinicalFollowUp: "Seguimento clínico",
  },
} as const;

export const MMC_ROUTES = {
  home: "/",
  care: "/care",
  academy: "/resources",
  network: "/network",
  research: "/research",
  about: "/about",
  contact: "/contact",
  churches: "/church-engagement",
  gcn: "/about-gcn",
} as const;

export const MMC_CONTEXT = {
  PUBLIC: "public",
  RESTRICTED: "restricted",
  CLINICAL: "clinical",
} as const;

export type MMCContext = (typeof MMC_CONTEXT)[keyof typeof MMC_CONTEXT];

export const MMC_LEGAL_INSTITUTIONAL_MODE = {
  version: "1.0",
  mode: "INSTITUTIONAL_NON_OPERATIONAL",
  principles: {
    fundamental: "EL SITIO ES INSTITUCIONAL, NO CLÍNICAMENTE OPERATIVO.",
    aiPolicy: "La tecnología y la inteligencia artificial son herramientas de apoyo y no sustituyen el juicio clínico humano.",
    opsecPolicy: "EXPLICAR EL PRINCIPIO; PROTEGER EL SISTEMA.",
    disclaimerRule: "Un disclaimer no transforma una actividad clínica en una actividad no clínica.",
    dataMinimization: "MINIMIZE DATA — MAXIMIZE CLARITY.",
    frontDoorRule: "MMC WEBSITE = INSTITUTIONAL FRONT DOOR",
  },
  disclaimer: {
    ES: "El contenido público tiene finalidad institucional, educativa e informativa y no sustituye una evaluación médica profesional.",
    PT: "O conteúdo público tem finalidade institucional, educativa e informativa e não substitui uma avaliação médica profissional.",
    EN: "Public content is for institutional, educational, and informational purposes only and does not substitute professional medical evaluation.",
  },
  geographicExclusions: [
    "Central Asia",
    "South Asia",
    "10/40 Window",
    "Strategic focus: Ceuta → North Africa",
  ],
} as const;

