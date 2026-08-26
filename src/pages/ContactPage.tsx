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
import React, { useState } from "react";
import { motion } from "motion/react";
import { useLanguage } from "../context/LanguageContext";
import { MMCNavigation } from "../components/MMCNavigation";
import { MMCFooter } from "../components/MMCFooter";
import {
  MessageSquare,
  Mail,
  Globe,
  CheckCircle,
  Send,
  ShieldCheck,
} from "lucide-react";

export function ContactPage() {
  const { language, setLanguage } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    country: "",
    profile: "",
    subject: "Soy misionero u obrero transcultural",
    message: "",
  });

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === "PT") return pt;
    if (language === "EN") return en;
    return es;
  };

  const content = {
    ES: {
      tag: "CONTACTO INSTITUCIONAL",
      title: "Entra en contacto con MMC",
      text: "Estamos aquí para conversar sobre misión, retaguardia, formación, alianzas y soporte para quienes fueron enviados.",
      whatsappLabel: "WhatsApp Oficial",
      emailLabel: "Correo Electrónico",
      languagesLabel: "Atención Multilingüe",
      formTitle: "Envíanos un Mensaje",
      firstName: "Nombre",
      lastName: "Apellido",
      email: "Correo Electrónico",
      country: "País",
      profile: "Perfil (Ej. Misionero, Pastor, Médico, Líder de Agencia...)",
      subject: "¿Cómo podemos ayudarte?",
      message: "Mensaje",
      submitBtn: "ENVIAR MENSAJE",
      subjects: [
        "Soy misionero u obrero transcultural",
        "Represento a una iglesia",
        "Represento a una organización misionera",
        "Quiero formar parte de la red profesional",
        "Quiero apoyar a la misión",
        "Tengo interés en investigación o formación",
        "Otro asunto",
      ],
      thankTitle: "¡Gracias!",
      thankMsg: "Hemos recibido tu mensaje. Nos comunicaremos a la brevedad.",
      openWhatsapp: "Abrir WhatsApp",
      sendAnother: "Enviar otro mensaje",
    },
    PT: {
      tag: "CONTATO INSTITUCIONAL",
      title: "Entre em contato com a MMC",
      text: "Estamos aqui para conversar sobre missão, retaguarda, formação, parceria e suporte para aqueles que foram enviados.",
      whatsappLabel: "WhatsApp Oficial",
      emailLabel: "E-mail Direto",
      languagesLabel: "Atendimento Multilíngue",
      formTitle: "Envie uma Mensagem",
      firstName: "Nome",
      lastName: "Sobrenome",
      email: "E-mail",
      country: "País",
      profile: "Perfil (Ex. Missionário, Pastor, Médico, Líder de Agência...)",
      subject: "Como podemos ajudar?",
      message: "Mensagem",
      submitBtn: "ENVIAR MENSAGEM",
      subjects: [
        "Sou missionário ou trabalhador transcultural",
        "Represento uma igreja",
        "Represento uma organização missionária",
        "Quero fazer parte da rede profissional",
        "Quero apoiar a missão",
        "Tenho interesse em pesquisa ou formação",
        "Outro assunto",
      ],
      thankTitle: "Obrigado!",
      thankMsg: "Recebemos sua mensagem. Entraremos em contato o mais breve possível.",
      openWhatsapp: "Abrir WhatsApp",
      sendAnother: "Enviar outra mensagem",
    },
    EN: {
      tag: "INSTITUTIONAL CONTACT",
      title: "Contact MMC",
      text: "We are here to talk about mission, support network, training, partnerships, and care for those who were sent.",
      whatsappLabel: "Official WhatsApp",
      emailLabel: "Email Address",
      languagesLabel: "Multilingual Support",
      formTitle: "Send a Message",
      firstName: "First Name",
      lastName: "Last Name",
      email: "Email Address",
      country: "Country",
      profile: "Profile (e.g., Missionary, Pastor, Physician, Agency Leader...)",
      subject: "How can we assist you?",
      message: "Message",
      submitBtn: "SEND MESSAGE",
      subjects: [
        "I am a missionary or cross-cultural worker",
        "I represent a church",
        "I represent a mission organization",
        "I want to join the professional network",
        "I want to support the mission",
        "I am interested in research or training",
        "Other inquiry",
      ],
      thankTitle: "Thank You!",
      thankMsg: "We have received your message. We will reach out shortly.",
      openWhatsapp: "Open WhatsApp",
      sendAnother: "Send another message",
    },
  };

  const t = content[language as "ES" | "PT" | "EN"] || content.ES;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, submissionId: crypto.randomUUID() }),
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] font-sans selection:bg-[#0D9488] selection:text-white flex flex-col">
      <MMCNavigation />
      <div className="pt-24"></div>

      <section className="py-12 px-4 md:px-12 flex-grow">
        <div className="max-w-6xl mx-auto bg-white border border-slate-200/90 rounded-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-sm">
          
          {/* Left Column: Info */}
          <div className="lg:col-span-5 bg-[#0F172A] text-white p-8 md:p-12 relative flex flex-col justify-between overflow-hidden">
            <div className="relative z-10 space-y-6">
              <span className="text-[#0D9488] uppercase tracking-[0.2em] text-xs font-bold block">
                {t.tag}
              </span>
              <h1 className="text-3xl md:text-5xl font-heading text-white font-extrabold tracking-tight">
                {t.title}
              </h1>
              <p className="text-slate-300 font-sans text-sm md:text-base leading-relaxed">
                {t.text}
              </p>
              <div className="rounded-sm overflow-hidden border border-slate-700 aspect-[16/9] shadow-sm my-4">
                <img
                  src="/images/media_1786044212213.jpg"
                  alt="Comunicação Institucional MMC"
                  className="w-full h-full object-cover"
                />
              </div>
              <hr className="border-slate-800 my-6" />

              <div className="space-y-6 text-sm">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-teal-950/80 text-[#0D9488] border border-teal-500/20 rounded-xs flex items-center justify-center shrink-0 mt-0.5">
                    <MessageSquare size={18} />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-slate-400 font-bold block">
                      {t.whatsappLabel}
                    </span>
                    <a
                      href="https://wa.me/59162439185"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white font-mono text-base font-bold hover:text-teal-400 transition-colors"
                    >
                      +591 62439185
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-slate-800 text-teal-400 border border-slate-700 rounded-xs flex items-center justify-center shrink-0 mt-0.5">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-slate-400 font-bold block">
                      {t.emailLabel}
                    </span>
                    <a
                      href="mailto:missionarymedicalcare@gmail.com"
                      className="text-white font-sans text-sm font-medium hover:text-teal-400 transition-colors break-all"
                    >
                      missionarymedicalcare@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 text-slate-300 bg-slate-800 rounded-xs flex items-center justify-center shrink-0 mt-0.5">
                    <Globe size={18} />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-slate-400 font-bold block">
                      {t.languagesLabel}
                    </span>
                    <div className="flex gap-3 text-xs text-slate-300 pt-1">
                      <button
                        onClick={() => setLanguage("ES")}
                        className={`hover:text-white ${language === "ES" ? "text-teal-400 font-bold" : ""}`}
                      >
                        Español
                      </button>
                      <span>|</span>
                      <button
                        onClick={() => setLanguage("PT")}
                        className={`hover:text-white ${language === "PT" ? "text-teal-400 font-bold" : ""}`}
                      >
                        Português
                      </button>
                      <span>|</span>
                      <button
                        onClick={() => setLanguage("EN")}
                        className={`hover:text-white ${language === "EN" ? "text-teal-400 font-bold" : ""}`}
                      >
                        English
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-8 text-xs text-slate-400 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#0D9488] shrink-0" />
              <span>
                {getTranslation('Comunicaciones protegidas y confidenciales.', 'Comunicações protegidas e confidenciais.', 'Protected and confidential communications.')}
              </span>
            </div>
          </div>

          {/* Right Column: Clean Form */}
          <div className="lg:col-span-7 p-8 md:p-12 bg-white flex flex-col justify-center">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6 py-8"
              >
                <div className="w-16 h-16 bg-teal-50 text-[#0D9488] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle size={36} />
                </div>
                <h2 className="text-3xl font-heading font-extrabold text-[#0F172A]">
                  {t.thankTitle}
                </h2>
                <p className="text-slate-600 font-sans text-base max-w-md mx-auto leading-relaxed">
                  {t.thankMsg}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                  <a
                    href="https://wa.me/59162439185"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#0D9488] text-white px-8 py-3.5 rounded-xs font-bold text-xs uppercase tracking-widest hover:bg-teal-600 transition-all flex items-center justify-center gap-2"
                  >
                    <MessageSquare size={16} /> {t.openWhatsapp}
                  </a>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        firstName: "",
                        lastName: "",
                        email: "",
                        country: "",
                        profile: "",
                        subject: t.subjects[0],
                        message: "",
                      });
                    }}
                    className="border border-slate-200 text-slate-700 px-6 py-3.5 rounded-xs font-bold text-xs uppercase tracking-widest hover:bg-slate-100 transition-all"
                  >
                    {t.sendAnother}
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h2 className="text-2xl md:text-3xl font-heading text-[#0F172A] font-extrabold tracking-tight">
                    {t.formTitle}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-bold text-slate-700 mb-1.5">
                      {t.firstName} *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) =>
                        setFormData({ ...formData, firstName: e.target.value })
                      }
                      placeholder={t.firstName}
                      className="w-full px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xs text-sm text-[#0F172A] focus:outline-none focus:border-[#0D9488]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-bold text-slate-700 mb-1.5">
                      {t.lastName}
                    </label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) =>
                        setFormData({ ...formData, lastName: e.target.value })
                      }
                      placeholder={t.lastName}
                      className="w-full px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xs text-sm text-[#0F172A] focus:outline-none focus:border-[#0D9488]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-slate-700 mb-1.5">
                    {t.email} *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="email@dominio.com"
                    className="w-full px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xs text-sm text-[#0F172A] focus:outline-none focus:border-[#0D9488]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-bold text-slate-700 mb-1.5">
                      {t.country}
                    </label>
                    <input
                      type="text"
                      value={formData.country}
                      onChange={(e) =>
                        setFormData({ ...formData, country: e.target.value })
                      }
                      placeholder={t.country}
                      className="w-full px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xs text-sm text-[#0F172A] focus:outline-none focus:border-[#0D9488]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-bold text-slate-700 mb-1.5">
                      {t.profile}
                    </label>
                    <input
                      type="text"
                      value={formData.profile}
                      onChange={(e) =>
                        setFormData({ ...formData, profile: e.target.value })
                      }
                      placeholder={t.profile}
                      className="w-full px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xs text-sm text-[#0F172A] focus:outline-none focus:border-[#0D9488]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-slate-700 mb-1.5">
                    {t.subject} *
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xs text-sm text-[#0F172A] focus:outline-none focus:border-[#0D9488]"
                  >
                    {t.subjects.map((subj, idx) => (
                      <option key={idx} value={subj}>
                        {subj}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-slate-700 mb-1.5">
                    {t.message} *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="..."
                    className="w-full px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xs text-sm text-[#0F172A] focus:outline-none focus:border-[#0D9488] resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xs font-sans font-bold text-xs uppercase tracking-[0.15em] bg-[#0D9488] text-white hover:bg-teal-600 cursor-pointer transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <Send size={16} />
                  {isSubmitting
                    ? language === "PT"
                      ? "ENVIANDO..."
                      : language === "EN"
                        ? "SENDING..."
                        : "ENVIANDO..."
                    : t.submitBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
      <MMCFooter />
    </main>
  );
}
