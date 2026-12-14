import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { MMCNavigation } from '../components/MMCNavigation';
import { MMCFooter } from '../components/MMCFooter';
import { AcademyEducationalNotice } from '../components/AcademyEducationalNotice';
import {
  ArrowLeft,
  Download,
  PlayCircle,
} from 'lucide-react';

export function EmergenciasCampoCoursePage() {
  const { language } = useLanguage();

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  const coursePlaylistUrl = 'https://www.youtube.com/playlist?list=PLYqIlcOFMcWs';
  const episodeOneUrl = 'https://youtu.be/ggCLJIEN5qc';
  const episodeTwoUrl = 'https://youtu.be/HfoUcg-tpRo';
  const episodeThreeUrl = 'https://www.youtube.com/watch?v=zpxyVF0XNj4';

  const videos = [
    {
      number: '01',
      code: 'MMC-ACA-EMG-EP01',
      title: getTranslation('Cuando la ayuda está lejos', 'Quando a ajuda está longe', 'When help is far away'),
      body: getTranslation(
        'Primeros pasos para reconocer peligro, actuar con seguridad y pedir ayuda a tiempo.',
        'Primeiros passos para reconhecer perigo, agir com segurança e pedir ajuda a tempo.',
        'First steps to recognize danger, act safely, and ask for help in time.'
      ),
      youtubeUrl: episodeOneUrl,
      pdfUrl: '/resources/mmc-academia/emergencias-campo-misionero-ep01.pdf',
    },
    {
      number: '02',
      code: 'MMC-ACA-EMG-EP02',
      title: getTranslation('¿Es realmente una emergencia?', 'É realmente uma emergência?', 'Is it really an emergency?'),
      body: getTranslation(
        'Reconoce señales de alarma, describe lo que observas y busca ayuda sin esperar un diagnóstico.',
        'Reconheça sinais de alarme, descreva o que observa e procure ajuda sem esperar um diagnóstico.',
        'Recognize warning signs, describe what you observe, and seek help without waiting for a diagnosis.'
      ),
      youtubeUrl: episodeTwoUrl,
      pdfUrl: '/resources/mmc-academia/emergencias-campo-misionero-ep02-es-realmente-una-emergencia.pdf',
    },
    {
      number: '03',
      code: 'MMC-ACA-EMG-EP03',
      title: getTranslation('ABCDE: mirar antes de actuar', 'ABCDE: olhar antes de agir', 'ABCDE: look before acting'),
      body: getTranslation(
        'Cómo establecer prioridades en una emergencia.',
        'Como estabelecer prioridades em uma emergência.',
        'How to set priorities in an emergency.'
      ),
      youtubeUrl: episodeThreeUrl,
      pdfUrl: '/resources/mmc-academia/emergencias-campo-misionero-ep03-los-primeros-minutos.pdf',
    },
    {
      number: '04',
      code: 'MMC-ACA-EMG-EP04',
      title: getTranslation('Cuando falta el aire: vía aérea y respiración', 'Quando falta o ar: via aérea e respiração', 'When Air Is Not Enough: Airway and Breathing'),
      body: getTranslation(
        'Cómo observar si el aire puede pasar, reconocer dificultad respiratoria y pedir ayuda a tiempo.',
        'Como observar se o ar consegue passar, reconhecer dificuldade respiratória e pedir ajuda a tempo.',
        'How to observe whether air can pass, recognize breathing difficulty, and ask for help in time.'
      ),
      youtubeUrl: 'https://youtu.be/THdi3qWrilM',
      pdfUrl: '/resources/mmc-academia/emergencias-campo-misionero-ep04-cuando-falta-el-aire.pdf',
    },
    {
      number: '05',
      code: 'MMC-ACA-EMG-EP05',
      title: getTranslation('Cuando la sangre no para: heridas y sangrado abundante', 'Quando o sangue não para: feridas e sangramento abundante', 'When Bleeding Does Not Stop: Wounds and Heavy Bleeding'),
      body: getTranslation(
        'Cómo controlar un sangrado, reconocer señales de peligro, proteger a la persona y organizar ayuda a tiempo.',
        'Como controlar um sangramento, reconhecer sinais de perigo, proteger a pessoa e organizar ajuda a tempo.',
        'How to control bleeding, recognize danger signs, protect the person, and organize help in time.'
      ),
      youtubeUrl: 'https://youtu.be/4V5jMWPsIrU',
      pdfUrl: '/resources/mmc-academia/emergencias-campo-misionero-ep05-cuando-la-sangre-no-para.pdf',
    },
  ];

  return (
    <main className="flex min-h-screen flex-col bg-[#fbfaf7] font-sans text-[#202020] selection:bg-[#d8433e] selection:text-white">
      <MMCNavigation />

      <section className="bg-[#202020] px-6 pb-16 pt-32 text-white">
        <div className="mx-auto grid w-[min(1180px,100%)] gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
          <div>
            <Link
              to="/resources"
              className="mb-8 inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[.14em] text-white/70 transition hover:text-white"
            >
              <ArrowLeft size={16} />
              {getTranslation('Volver a MMC Academia', 'Voltar à MMC Academia', 'Back to MMC Academia')}
            </Link>
            <p className="mb-4 text-[11px] font-black uppercase tracking-[.16em] text-[#f0b35b]">
              MMC Academia · {getTranslation('Curso', 'Curso', 'Course')}
            </p>
            <h1 className="font-heading text-[clamp(3rem,7vw,7rem)] font-black leading-[.86] tracking-[-.06em] text-white">
              {getTranslation('Emergencias en el Campo Misionero', 'Emergências no Campo Missionário', 'Mission Field Emergencies')}
            </h1>
          </div>
          <div className="max-w-xl">
            <p className="text-xl font-bold leading-tight text-[#8ce5e7]">
              {getTranslation(
                'Medicina práctica cuando la ayuda está lejos.',
                'Medicina prática quando a ajuda está longe.',
                'Practical medicine when help is far away.'
              )}
            </p>
            <p className="mt-5 text-sm leading-7 text-white/76">
              {getTranslation(
                'Videos y PDFs breves para preparar primeros pasos seguros en contextos misioneros.',
                'Vídeos e PDFs breves para preparar primeiros passos seguros em contextos missionários.',
                'Short videos and PDFs for preparing safe first steps in mission contexts.'
              )}
            </p>
          </div>
        </div>
      </section>

      <section id="programa" className="bg-[#f1f1ed] px-6 py-16">
        <div className="mx-auto w-[min(980px,100%)]">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 text-[11px] font-black uppercase tracking-[.16em] text-[#d8433e]">
                {getTranslation('Programa', 'Programa', 'Syllabus')}
              </p>
              <h2 className="font-heading text-[clamp(2.4rem,4vw,4.8rem)] font-black leading-[.9] tracking-[-.05em] text-[#202020]">
                {getTranslation('Videos del curso', 'Vídeos do curso', 'Course videos')}
              </h2>
            </div>
            <p className="text-sm font-bold uppercase tracking-[.1em] text-[#287B78]">
              {videos.length} {getTranslation('lecciones disponibles', 'lições disponíveis', 'lessons available')}
            </p>
          </div>

          <div className="space-y-3">
            {videos.map((video) => (
              <article key={video.code} className="grid gap-4 border border-[#ded7cb] bg-white p-5 sm:grid-cols-[72px_1fr] sm:items-center">
                <div className="flex h-14 w-14 items-center justify-center bg-[#17323b] text-lg font-black text-white">
                  {video.number}
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-black uppercase tracking-[.14em] text-[#d8433e]">
                    {video.code}
                  </p>
                  <h3 className="mt-2 break-words text-2xl font-black leading-tight tracking-[-.03em] text-[#202020]">
                    {video.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-[#646464]">
                    {video.body}
                  </p>
                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    {'youtubeUrl' in video ? (
                      <a
                        href={video.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 bg-[#17323b] px-5 py-4 text-xs font-black uppercase tracking-[.12em] text-white transition hover:bg-[#287B78]"
                      >
                        <PlayCircle size={17} />
                        {getTranslation('Ver en YouTube', 'Ver no YouTube', 'Watch on YouTube')}
                      </a>
                    ) : null}
                    <a
                      href={video.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 border border-[#17323b] px-5 py-4 text-xs font-black uppercase tracking-[.12em] text-[#17323b] transition hover:bg-[#17323b] hover:text-white"
                    >
                      <Download size={17} />
                      {getTranslation('Descargar PDF', 'Baixar PDF', 'Download PDF')}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <AcademyEducationalNotice />
      <MMCFooter />
    </main>
  );
}
