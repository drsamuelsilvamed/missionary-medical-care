import { Mail, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MMCNavigation } from '../components/MMCNavigation';
import { MMCFooter } from '../components/MMCFooter';
import { useLanguage } from '../context/LanguageContext';

export function ContactPage() {
  const { language } = useLanguage();

  const t = (es: string, pt: string, en: string) =>
    language === 'PT' ? pt : language === 'EN' ? en : es;

  return (
    <main>
      <MMCNavigation />
      <section className="pt-40 pb-16 px-6 bg-[#202020] text-white">
        <div className="max-w-4xl mx-auto">
          <p className="text-teal-300 text-xs font-bold tracking-widest">MMC</p>
          <h1 className="text-5xl font-black mt-4">
            {t('Contacto institucional', 'Contato institucional', 'Institutional Contact')}
          </h1>
          <p className="mt-5 text-lg">
            {t(
              'Utiliza este canal digital para asuntos institucionales, alianzas educativas, sugerencias de contenido y colaboración con Iniciativa Educativa Missionary Medical Care (MMC).',
              'Use este canal digital para assuntos institucionais, parcerias educativas, sugestões de conteúdo e colaboração com a Iniciativa Educativa Missionary Medical Care (MMC).',
              'Use this digital channel for institutional matters, educational partnerships, content suggestions, and collaboration with Iniciativa Educativa Missionary Medical Care (MMC).'
            )}
          </p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-14 space-y-8">
        <div className="p-5 bg-amber-50 border-l-4 border-amber-600 text-slate-900 text-sm leading-relaxed">
          {t(
            '⚠️ Canal exclusivamente institucional y educativo. Por seguridad y confidencialidad (Cuidar sin Exponer), NO envíes síntomas, fotografías médicas, analíticas, informes clínicos, datos de menores ni solicitudes de consulta por correo electrónico. En caso de urgencia, llama de inmediato a los servicios locales de emergencia.',
            '⚠️ Canal exclusivamente institucional e educativo. Por segurança e confidencialidade (Cuidar sem Expor), NÃO envie sintomas, fotografias médicas, exames, relatórios clínicos, dados de menores nem pedidos de consulta por e-mail. Em caso de urgência, ligue imediatamente para os serviços locais de emergência.',
            '⚠️ Strictly institutional and educational channel. For safety and confidentiality (Care without Exposure), DO NOT send symptoms, medical photos, lab tests, clinical reports, minors\' data, or consultation requests by email. In an emergency, call local emergency services immediately.'
          )}
        </div>

        <div className="border border-slate-200 bg-white p-8 space-y-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0d9488]">
            <ShieldCheck size={16} />
            <span>{t('Canal digital único (OPSEC)', 'Canal digital único (OPSEC)', 'Single digital channel (OPSEC)')}</span>
          </div>

          <h2 className="text-2xl font-bold text-slate-900">
            {t('Correo electrónico institucional', 'E-mail institucional', 'Institutional email')}
          </h2>

          <p className="text-sm text-slate-600 leading-relaxed">
            {t(
              'Para reducir riesgos de exposición de datos, este portal no utiliza formularios web ni recopila información personal en línea. Puedes comunicarte directamente a través de:',
              'Para reduzir riscos de exposição de dados, este portal não utiliza formulários web nem coleta informações pessoais online. Você pode entrar em contato diretamente por:',
              'To minimize data exposure risks, this portal does not use web forms or collect personal data online. You may reach us directly at:'
            )}
          </p>

          <div className="p-4 bg-slate-50 border border-slate-200 font-mono text-sm sm:text-base text-slate-900 select-all">
            missionarymedicalcare@gmail.com
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="mailto:missionarymedicalcare@gmail.com?subject=MMC%20%E2%80%94%20Contacto%20institucional"
              className="inline-flex items-center gap-2 bg-[#c84d3d] hover:bg-[#b23d2e] text-white font-bold uppercase tracking-wider px-6 py-3 text-xs transition-colors"
            >
              <Mail size={16} />
              {t('ESCRIBIR A MMC', 'ESCREVER PARA MMC', 'WRITE TO MMC')}
            </a>

            <Link to="/privacidad" className="text-xs font-semibold text-slate-600 underline hover:text-slate-900">
              {t('Ver Política de Privacidad y OPSEC', 'Ver Política de Privacidade e OPSEC', 'View Privacy & OPSEC Policy')}
            </Link>
          </div>
        </div>
      </section>
      <MMCFooter />
    </main>
  );
}
