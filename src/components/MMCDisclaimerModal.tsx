import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShieldCheck, Lock, Info, Check, ArrowRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { Link } from "react-router-dom";

const STORAGE_KEY = "mmc_disclaimer_accepted_v1";

export function MMCDisclaimerModal() {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      const accepted = localStorage.getItem(STORAGE_KEY);
      if (!accepted) {
        setIsOpen(true);
      }
    } catch {
      // In case localStorage is blocked by browser privacy settings
      setIsOpen(true);
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // ignore
    }
    setIsOpen(false);
  };

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === "PT") return pt;
    if (language === "EN") return en;
    return es;
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="bg-[#0F172A] border border-slate-700/90 text-white rounded-md max-w-xl w-full p-6 sm:p-8 shadow-2xl space-y-6 my-8 font-sans relative overflow-hidden"
        >
          {/* Subtle top accent gradient */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-500 via-[#0D9488] to-teal-400" />

          {/* Header */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-sm bg-[#1E293B] border border-teal-500/30 flex items-center justify-center text-[#0D9488] shrink-0 mt-0.5">
              <ShieldCheck className="w-6 h-6 text-[#0D9488]" />
            </div>
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-slate-800 border border-teal-500/30 text-[10px] font-bold tracking-widest text-teal-300 uppercase">
                <Lock className="w-3 h-3 text-[#0D9488]" />
                {getTranslation("AVISO INSTITUCIONAL", "AVISO INSTITUCIONAL", "INSTITUTIONAL NOTICE")}
              </div>
              <h2 className="text-xl sm:text-2xl font-heading font-extrabold text-white tracking-tight">
                {getTranslation(
                  "Aviso Legal e Institucional",
                  "Aviso Legal e Institucional",
                  "Legal & Institutional Notice"
                )}
              </h2>
            </div>
          </div>

          {/* Body Content */}
          <div className="space-y-3.5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-b border-slate-800/90 py-4 font-normal">
            <p className="text-white font-medium">
              {getTranslation(
                "Este sitio web oficial tiene finalidad exclusivamente institucional, educativa e informativa.",
                "Este website oficial tem finalidade exclusivamente institucional, educativa e informativa.",
                "This official website is strictly for institutional, educational, and informational purposes."
              )}
            </p>

            <ul className="space-y-2 text-slate-300 text-xs">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488] shrink-0 mt-1.5" />
                <span>
                  {getTranslation(
                    "MMC no opera como una clínica digital abierta al público general ni realiza consultas, diagnósticos o prescripciones directas a través de este portal.",
                    "A MMC não opera como clínica digital aberta ao público geral nem realiza consultas, diagnósticos ou prescrições médicas diretas através deste portal.",
                    "MMC does not operate as an open online clinic nor provide direct consultations, diagnoses, or prescriptions through this public portal."
                  )}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488] shrink-0 mt-1.5" />
                <span>
                  {getTranslation(
                    "Las capacidades de salud, resiliencia y retaguardia se articulan de manera coordinada para obreros transculturales, bajo rigurosa confidencialidad (Healthcare OPSEC).",
                    "As capacidades de saúde, resiliência e retaguarda são articuladas de maneira coordenada para obreiros transculturais, sob rigorosa confidencialidade (Healthcare OPSEC).",
                    "Health, resilience, and support capabilities are coordinated for cross-cultural workers under rigorous confidentiality (Healthcare OPSEC)."
                  )}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488] shrink-0 mt-1.5" />
                <span>
                  {getTranslation(
                    "El contenido no sustituye la evaluación médica profesional presencial ni los servicios locales de emergencia.",
                    "O conteúdo não substitui a avaliação médica profissional presencial nem os serviços locais de emergência.",
                    "The content does not substitute professional in-person medical evaluation or local emergency services."
                  )}
                </span>
              </li>
            </ul>
          </div>

          {/* Footer Action */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
            <button
              onClick={handleAccept}
              className="w-full sm:w-auto px-6 py-3 bg-[#0D9488] hover:bg-teal-600 text-white font-bold text-xs tracking-widest uppercase transition-all rounded-xs shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>
                {getTranslation(
                  "Entendido y Continuar",
                  "Entendido e Continuar",
                  "Understood & Continue"
                )}
              </span>
            </button>

            <Link
              to="/about"
              onClick={handleAccept}
              className="text-[11px] text-slate-400 hover:text-teal-300 transition-colors flex items-center gap-1 font-sans"
            >
              <span>{getTranslation("Conocer más sobre MMC", "Conhecer mais sobre a MMC", "Learn more about MMC")}</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
