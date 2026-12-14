import { useLanguage } from '../context/LanguageContext';

export function AcademyEducationalNotice() {
  const { language } = useLanguage();
  const t = (es: string, pt: string, en: string) =>
    language === 'PT' ? pt : language === 'EN' ? en : es;

  return (
    <section className="mx-auto w-[min(980px,100%)] px-6 pb-10 pt-4">
      <div className="border-l-4 border-[#0d9488] bg-slate-50 p-5 text-xs sm:text-sm text-slate-700 leading-relaxed">
        {t(
          'Material exclusivamente educativo. Coordinación editorial: Iniciativa Educativa Missionary Medical Care (MMC) · Fecha de revisión: 12/2026 · Fuentes: Guías clínicas y organismos sanitarios de referencia. No sustituye atención médica presencial ni protocolos locales de emergencia.',
          'Material exclusivamente educativo. Coordenação editorial: Iniciativa Educativa Missionary Medical Care (MMC) · Data de revisão: 12/2026 · Fontes: Diretrizes clínicas e organismos de saúde de referência. Não substitui atendimento médico presencial nem protocolos locais de emergência.',
          'Strictly educational material. Editorial coordination: Iniciativa Educativa Missionary Medical Care (MMC) · Review date: 12/2026 · Sources: Reference clinical guidelines and public health bodies. Does not replace in-person medical care or local emergency protocols.'
        )}
      </div>
    </section>
  );
}
