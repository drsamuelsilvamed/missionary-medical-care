import { motion } from "motion/react";
import { MMCNavigation } from "../components/MMCNavigation";
import { MMCFooter } from "../components/MMCFooter";
import { ShieldCheck, Globe, BookOpen, CreditCard, Info } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function DonatePage() {
  const { language } = useLanguage();

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  return (
    <div className="bg-light-gray min-h-screen font-sans">
      <MMCNavigation />

      {/* Hero Section */}
      <section className="pt-32 pb-10 px-6 md:px-12 bg-charcoal text-white border-b border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-heading font-bold mb-6 text-mustard"
          >
            {getTranslation(
              'Apoya la educación preventiva en salud misionera.',
              'Apoie a educação preventiva em saúde missionária.',
              'Support preventive missionary health education.'
            )}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-gray-200"
          >
            {getTranslation(
              'Tu aporte apoya la producción de materiales educativos gratuitos y el mantenimiento de la infraestructura digital de MMC.',
              'Sua contribuição apoia a produção de materiais educativos gratuitos e a manutenção da infraestrutura digital da MMC.',
              'Your contribution supports the production of free educational materials and the maintenance of MMC\'s digital infrastructure.'
            )}
          </motion.p>
        </div>
      </section>

      {/* Donation Hero Visual */}
      <div className="max-w-3xl mx-auto px-6 pt-10 -mb-10">
        <div className="rounded-md overflow-hidden border border-slate-200 shadow-sm aspect-[21/8]">
          <img
            src="/images/media_1786044200125.jpg"
            alt={getTranslation('Sostenibilidad y Educación Preventiva', 'Sustentabilidade e Educação Preventiva', 'Sustainability and Preventive Education')}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Transparency & Checkout Section */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-3xl mx-auto bg-white rounded-sm overflow-hidden border border-light-gray">
          <div className="p-8 md:p-12 space-y-6">
            <div className="p-5 bg-slate-50 border border-slate-200 rounded-sm text-sm text-slate-700 space-y-3">
              <div className="flex items-center gap-2 font-bold text-slate-900">
                <Info size={18} className="text-[#0D9488]" />
                <span>
                  {getTranslation(
                    'Transparencia y Datos de la Cuenta Receptora',
                    'Transparência e Dados da Conta Receptora',
                    'Transparency and Receiving Account Details'
                  )}
                </span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm leading-relaxed">
                <li>
                  <strong>{getTranslation('Titular legal de la cuenta receptora:', 'Titular legal da conta receptora:', 'Legal holder of receiving account:')}</strong>{' '}
                  [INSERIR NOME LEGAL / RAZÃO SOCIAL]
                </li>
                <li>
                  <strong>{getTranslation('País e identificación fiscal:', 'País e identificação fiscal:', 'Country and tax ID:')}</strong>{' '}
                  [INSERIR PAÍS E NIT/CPF/NIF]
                </li>
                <li>
                  <strong>{getTranslation('Relación jurídica con el proyecto:', 'Relação jurídica com o projeto:', 'Legal relationship with the project:')}</strong>{' '}
                  {getTranslation(
                    'El enlace de Mercado Pago bajo el identificador «telesaudemissionaria» corresponde a la cuenta de recaudación vinculada a la iniciativa Missionary Medical Care (MMC).',
                    'O link do Mercado Pago sob o identificador «telesaudemissionaria» corresponde à conta de arrecadação vinculada à iniciativa Missionary Medical Care (MMC).',
                    'The Mercado Pago link under the identifier "telesaudemissionaria" corresponds to the collection account linked to the Missionary Medical Care (MMC) initiative.'
                  )}
                </li>
                <li>
                  <strong>{getTranslation('Finalidad de los fondos:', 'Finalidade dos fundos:', 'Purpose of funds:')}</strong>{' '}
                  {getTranslation(
                    'Producción de materiales educativos gratuitos y mantenimiento de infraestructura digital.',
                    'Produção de materiais educativos gratuitos e manutenção de infraestrutura digital.',
                    'Production of free educational materials and digital infrastructure maintenance.'
                  )}
                </li>
                <li>
                  <strong>{getTranslation('Naturaleza tributaria:', 'Natureza tributária:', 'Tax nature:')}</strong>{' '}
                  {getTranslation(
                    'Los aportes voluntarios no son deducibles de impuestos ni otorgan beneficios fiscales mientras no exista certificación fiscal oficial.',
                    'As contribuições voluntárias não são dedutíveis de impostos nem geram benefícios fiscais enquanto não houver certificação fiscal oficial.',
                    'Voluntary contributions are not tax-deductible and do not confer tax benefits without official tax-exempt certification.'
                  )}
                </li>
                <li>
                  <strong>{getTranslation('Reembolsos, recibos y cancelación:', 'Reembolsos, recibos e cancelamento:', 'Refunds, receipts, and cancellation:')}</strong>{' '}
                  {getTranslation(
                    'Para solicitar comprobantes, cancelación de aportes recurrentes o reembolsos (Ley N.º 453 art. 25–26), escribe a missionarymedicalcare@gmail.com.',
                    'Para solicitar comprovantes, cancelamento de contribuições recorrentes ou reembolsos (Lei N.º 453 art. 25–26), escreva para missionarymedicalcare@gmail.com.',
                    'To request receipts, cancellation of recurring contributions, or refunds, write to missionarymedicalcare@gmail.com.'
                  )}
                </li>
              </ul>
            </div>

            <div className="text-center text-xs sm:text-sm text-gray-600">
              {getTranslation(
                'El monto y método de pago se seleccionan directamente en el checkout oficial de Mercado Pago (procesado en Reales — BRL).',
                'O valor e o método de pagamento são selecionados diretamente no checkout oficial do Mercado Pago (processado em Reais — BRL).',
                'Amount and payment method are selected directly on the official Mercado Pago checkout (processed in Brazilian Reais — BRL).'
              )}
            </div>

            {/* MercadoPago Checkout */}
            <a
              href="https://link.mercadopago.com.br/telesaudemissionaria"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-[#E91E63] hover:bg-[#d81557] text-white py-4 rounded-sm font-bold tracking-widest uppercase transition-colors shadow-[#E91E63]/30"
            >
              <CreditCard size={20} /> {getTranslation('APOYAR CON MERCADOPAGO', 'APOIAR COM MERCADOPAGO', 'SUPPORT WITH MERCADOPAGO')}
            </a>

            <div className="flex flex-wrap items-center justify-center gap-6 pt-2 text-gray-500 text-sm">
              <div className="flex items-center gap-1.5">
                <ShieldCheck size={16} /> {getTranslation('Pago Seguro', 'Pagamento Seguro', 'Secure Payment')}
              </div>
              <div className="flex items-center gap-1.5">
                <Globe size={16} /> {getTranslation('Alcance Transcultural', 'Alcance Transcultural', 'Cross-Cultural Reach')}
              </div>
              <div className="flex items-center gap-1.5">
                <BookOpen size={16} /> {getTranslation('Educación Preventiva', 'Educação Preventiva', 'Preventive Education')}
              </div>
            </div>
          </div>
        </div>
      </section>

      <MMCFooter />
    </div>
  );
}
