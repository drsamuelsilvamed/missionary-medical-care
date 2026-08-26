import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

interface MMCPrimaryCTAProps {
  href?: string;
  children?: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "outline";
}

export function MMCPrimaryCTA({
  href = "/care",
  children,
  className = "",
  variant = "primary",
}: MMCPrimaryCTAProps) {
  const { language } = useLanguage();

  const defaultLabel =
    language === "PT"
      ? "Acessar a Retaguarda"
      : language === "EN"
      ? "Access Support"
      : "Acceder a la Retaguardia";

  const content = children || defaultLabel;

  const baseStyles =
    "inline-flex items-center justify-center font-sans font-bold text-xs uppercase tracking-widest px-7 py-3.5 rounded-xs transition-all duration-200 shadow-md";

  const variantStyles = {
    primary: "bg-[#0D9488] hover:bg-teal-600 text-white",
    secondary: "bg-[#1E293B] hover:bg-slate-800 text-white border border-slate-700",
    outline: "bg-transparent border border-slate-300 hover:border-slate-400 text-slate-800",
  };

  const combinedClass = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a href={href} className={combinedClass}>
        {content}
      </a>
    );
  }

  return (
    <Link to={href} className={combinedClass}>
      {content}
    </Link>
  );
}
