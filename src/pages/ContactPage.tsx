import React, { useState } from 'react';
import { MMCNavigation } from '../components/MMCNavigation';
import { MMCFooter } from '../components/MMCFooter';
import { useLanguage } from '../context/LanguageContext';

export function ContactPage() {
  const { language } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const t = (es: string, pt: string, en: string) =>
    language === 'PT' ? pt : language === 'EN' ? en : es;

  const subjectOptions = [
    t('Información institucional', 'Informação institucional', 'Institutional information'),
    t('Alianza con iglesia u organización', 'Parceria com igreja ou organização', 'Church or organization partnership'),
    t('Voluntariado', 'Voluntariado', 'Volunteering'),
    t('Sugerencia de contenido', 'Sugestão de conteúdo', 'Content suggestion'),
    t('Donaciones', 'Doações', 'Donations'),
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptedPrivacy) return;

    setStatus('sending');
    setErrorMessage('');

    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: name.trim(),
          lastName: '',
          email: email.trim(),
          subject: subject || subjectOptions[0],
          message: message.trim(),
          acceptedPrivacy,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setStatus('error');
        setErrorMessage(
          typeof data?.error === 'string'
            ? data.error
            : t(
                'No fue posible enviar el mensaje en este momento. Puedes escribir directamente a missionarymedicalcare@gmail.com.',
                'Não foi possível enviar a mensagem neste momento. Você pode escrever diretamente para missionarymedicalcare@gmail.com.',
                'Unable to send the message right now. You may write directly to missionarymedicalcare@gmail.com.'
              )
        );
        return;
      }

      setStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
      setAcceptedPrivacy(false);
    } catch {
      setStatus('error');
      setErrorMessage(
        t(
          'No fue posible conectar con el servidor de envío. Puedes escribir directamente a missionarymedicalcare@gmail.com.',
          'Não foi possível conectar ao servidor de envio. Você pode escrever diretamente para missionarymedicalcare@gmail.com.',
          'Unable to reach the mail server. You may write directly to missionarymedicalcare@gmail.com.'
        )
      );
    }
  };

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
              'Utiliza este canal para asuntos institucionales, alianzas, voluntariado, sugerencias de contenido y colaboración con Missionary Medical Care.',
              'Use este canal para assuntos institucionais, parcerias, voluntariado, sugestões de conteúdo e colaboração com a Missionary Medical Care.',
              'Use this channel for institutional matters, partnerships, volunteering, content suggestions, and collaboration with Missionary Medical Care.'
            )}
          </p>
          <p className="mt-3 text-sm text-slate-300">
            {t('Correo institucional directo:', 'E-mail institucional direto:', 'Direct institutional email:')}{' '}
            <a href="mailto:missionarymedicalcare@gmail.com" className="underline text-teal-300">
              missionarymedicalcare@gmail.com
            </a>
          </p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-14">
        <div className="p-5 bg-amber-50 border-l-4 border-amber-600 text-slate-900 text-sm leading-relaxed">
          {t(
            '⚠️ Canal exclusivamente institucional y educativo. Por seguridad y confidencialidad (Cuidar sin Exponer), NO envíes síntomas, fotografías médicas, analíticas, informes clínicos, datos de menores ni solicitudes de consulta por este formulario. En caso de urgencia, llama de inmediato a los servicios locales de emergencia.',
            '⚠️ Canal exclusivamente institucional e educativo. Por segurança e confidencialidade (Cuidar sem Expor), NÃO envie sintomas, fotografias médicas, exames, relatórios clínicos, dados de menores nem pedidos de consulta por este formulário. Em caso de urgência, ligue imediatamente para os serviços locais de emergência.',
            '⚠️ Strictly institutional and educational channel. For safety and confidentiality (Care without Exposure), DO NOT send symptoms, medical photos, lab tests, clinical reports, minors\' data, or consultation requests through this form. In an emergency, call local emergency services immediately.'
          )}
        </div>

        <form className="mt-8 grid gap-5" onSubmit={handleSubmit}>
          <label className="grid gap-2 font-bold">
            {t('Nombre completo', 'Nome completo', 'Full name')}
            <input
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border p-3 font-normal"
            />
          </label>

          <label className="grid gap-2 font-bold">
            Email
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border p-3 font-normal"
            />
          </label>

          <label className="grid gap-2 font-bold">
            {t('Asunto institucional', 'Assunto institucional', 'Institutional subject')}
            <select
              value={subject || subjectOptions[0]}
              onChange={(e) => setSubject(e.target.value)}
              className="border p-3 font-normal"
            >
              {subjectOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-2 font-bold">
            {t('Mensaje', 'Mensagem', 'Message')}
            <textarea
              required
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="border p-3 font-normal"
            />
          </label>

          <label className="flex items-start gap-3 text-sm leading-relaxed cursor-pointer">
            <input
              type="checkbox"
              required
              checked={acceptedPrivacy}
              onChange={(e) => setAcceptedPrivacy(e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0"
            />
            <span>
              {t(
                'He leído y acepto la Política de Privacidad. Comprendo que MMC es una iniciativa exclusivamente educativa, que este canal no ofrece atención médica ni respuesta a urgencias, y confirmo que NO estoy enviando datos clínicos personales.',
                'Li e aceito a Política de Privacidade. Compreendo que a MMC é uma iniciativa exclusivamente educativa, que este canal não oferece atendimento médico nem resposta a urgências, e confirmo que NÃO estou enviando dados clínicos pessoais.',
                'I have read and accept the Privacy Policy. I understand that MMC is a strictly educational initiative, that this channel does not offer medical care or emergency response, and I confirm that I am NOT sending personal clinical data.'
              )}
            </span>
          </label>

          <button
            type="submit"
            disabled={!acceptedPrivacy || status === 'sending'}
            className="bg-[#c84d3d] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold uppercase tracking-wider p-3 cursor-pointer"
          >
            {status === 'sending'
              ? t('ENVIANDO...', 'ENVIANDO...', 'SENDING...')
              : t('ENVIAR MENSAJE', 'ENVIAR MENSAGEM', 'SEND MESSAGE')}
          </button>

          {status === 'sent' && (
            <p role="status" className="p-4 bg-teal-50 border border-teal-300 text-teal-900 text-sm">
              {t(
                'Gracias. Tu mensaje institucional ha sido enviado correctamente.',
                'Obrigado. Sua mensagem institucional foi enviada com sucesso.',
                'Thank you. Your institutional message has been sent successfully.'
              )}
            </p>
          )}

          {status === 'error' && (
            <p role="alert" className="p-4 bg-red-50 border border-red-300 text-red-900 text-sm">
              {errorMessage}
            </p>
          )}
        </form>
      </section>
      <MMCFooter />
    </main>
  );
}
