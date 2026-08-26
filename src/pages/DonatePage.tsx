import React, { useState } from "react";
import { motion } from "motion/react";
import { MMCNavigation } from "../components/MMCNavigation";
import { MMCFooter } from "../components/MMCFooter";
import { GCNFooterCTA } from "../components/GCNFooterCTA";
import { Heart, ShieldCheck, Globe, CreditCard } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function DonatePage() {
  const { language } = useLanguage();
  const [frequency, setFrequency] = useState<"one-time" | "monthly">("monthly");
  const [amount, setAmount] = useState<number | null>(50);
  const [customAmount, setCustomAmount] = useState<string>("");
  const amounts = [25, 50, 100, 250, 500];

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  const handleAmountClick = (val: number) => {
    setAmount(val);
    setCustomAmount("");
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomAmount(e.target.value);
    setAmount(null);
  };

  return (
    <div className="bg-light-gray min-h-screen font-sans">
      <MMCNavigation />
      
      {/* Hero Section - Compact Height */}
      <section className="pt-32 pb-10 px-6 md:px-12 bg-charcoal text-white border-b border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-heading font-bold mb-6 text-mustard"
          >
            {getTranslation('Apoya la red de cuidado misionero.', 'Apoie a rede de cuidado missionário.', 'Support the missionary care network.')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-gray-200"
          >
            {getTranslation('Tu donación ayuda a llevar atención médica, acompañamiento continuo y cuidado integral a quienes sirven en lugares remotos.', 'Sua doação ajuda a levar atenção médica, acompanhamento contínuo e cuidado integral a quem serve em lugares remotos.', 'Your donation helps bring medical care, continuous guidance, and comprehensive care to those serving in remote locations.')}
          </motion.p>
        </div>
      </section>

      {/* Donation Hero Visual */}
      <div className="max-w-3xl mx-auto px-6 pt-10 -mb-10">
        <div className="rounded-md overflow-hidden border border-slate-200 shadow-sm aspect-[21/8]">
          <img
            src="/images/media_1786044200125.jpg"
            alt="Sustentabilidade e Generosidade"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Donation Form Section */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-3xl mx-auto bg-white rounded-sm overflow-hidden border border-light-gray">
          <div className="p-8 md:p-12">
            {/* Frequency Toggle */}
            <div className="flex justify-center mb-10">
              <div className="inline-flex bg-light-gray rounded-full p-1 border border-light-gray">
                <button
                  onClick={() => setFrequency("one-time")}
                  className={`px-6 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider transition-all ${frequency === "one-time" ? "bg-charcoal text-white shadow-sm" : "text-gray-500 hover:text-charcoal"}`}
                >
                  {getTranslation('UNA VEZ', 'AVULSO', 'ONE-TIME')}
                </button>
                <button
                  onClick={() => setFrequency("monthly")}
                  className={`px-6 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider transition-all ${frequency === "monthly" ? "bg-charcoal text-white shadow-sm" : "text-gray-500 hover:text-charcoal"}`}
                >
                  {getTranslation('MENSUAL', 'MENSAL', 'MONTHLY')}
                </button>
              </div>
            </div>

            {/* Amounts Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-2">
              {amounts.map((val) => (
                <button
                  key={val}
                  onClick={() => handleAmountClick(val)}
                  className={`py-4 rounded-sm text-xl font-bold transition-all border-2 ${amount === val ? "border-[#E91E63] bg-[#E91E63]/10 text-[#E91E63]" : "border-light-gray text-charcoal hover:border-[#2C82C9] hover:bg-[#2C82C9]/5"}`}
                >
                  ${val}
                </button>
              ))}
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">
                  $
                </span>
                <input
                  type="number"
                  placeholder={getTranslation('Otro', 'Outro', 'Other')}
                  value={customAmount}
                  onChange={handleCustomAmountChange}
                  className={`w-full h-full py-4 pl-8 pr-4 rounded-sm text-xl font-bold transition-all border-2 outline-none ${amount === null && customAmount !== "" ? "border-[#E91E63] bg-[#E91E63]/10 text-[#E91E63]" : "border-light-gray text-charcoal focus:border-[#2C82C9]"}`}
                />
              </div>
            </div>
            <div className="mb-6 text-center text-sm text-gray-500 italic">
              {getTranslation(
                'Montos en USD. Donación procesada por MercadoPago en Reales (BRL).',
                'Valores em USD. Doação processada pelo MercadoPago em Reais (BRL).',
                'Amounts in USD. Donation processed by MercadoPago in Brazilian Reais (BRL).'
              )}
            </div>

            {/* MercadoPago Checkout */}
            <a
              href="https://link.mercadopago.com.br/telesaudemissionaria"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-[#E91E63] hover:bg-[#d81557] text-white py-4 rounded-sm font-bold tracking-widest uppercase transition-colors shadow-[#E91E63]/30"
            >
              <CreditCard size={20} /> {getTranslation('DONAR CON MERCADOPAGO', 'DOAR COM MERCADOPAGO', 'DONATE WITH MERCADOPAGO')}
            </a>

            <div className="flex items-center justify-center gap-6 mt-8 text-gray-400 text-sm">
              <div className="flex items-center gap-1.5">
                <ShieldCheck size={16} /> {getTranslation('Pago Seguro', 'Pagamento Seguro', 'Secure Payment')}
              </div>
              <div className="flex items-center gap-1.5">
                <Globe size={16} /> {getTranslation('Impacto Global', 'Impacto Global', 'Global Impact')}
              </div>
              <div className="flex items-center gap-1.5">
                <Heart size={16} /> {getTranslation('Salud Integral', 'Saúde Integral', 'Comprehensive Health')}
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <MMCFooter />
    </div>
  );
}
