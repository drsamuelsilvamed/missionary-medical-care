import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { MMCNavigation } from '../components/MMCNavigation';
import { MMCFooter } from '../components/MMCFooter';
import { AcademyEducationalNotice } from '../components/AcademyEducationalNotice';
import {
  ArrowLeft,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Download,
  PlayCircle,
} from 'lucide-react';

type CourseLesson = string | {
  title: string;
  pdfUrl: string;
  youtubeUrl?: string;
};

export function MedicinaYMisionCoursePage() {
  const { language } = useLanguage();
  const [openModule, setOpenModule] = useState<number | null>(1);

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  const medicineMissionPlaylistUrl = 'https://youtube.com/playlist?list=PLW5K2DQoyeEU&si=bdMBrlgeZEhCBEgM';

  const modules = [
    {
      num: '01',
      title: getTranslation('Antropología Cristiana de la Salud', 'Antropologia Cristã da Saúde', 'Christian Anthropology of Health'),
      lessons: [
        {
          title: getTranslation('¿Qué significa ser humano?', 'O que significa ser humano?', 'What does it mean to be human?'),
          youtubeUrl: 'https://www.youtube.com/watch?v=Eu-Rs9qm02s',
          pdfUrl: '/resources/mmc-academia/medicina-y-mision-ep01-que-significa-ser-humano.pdf',
        },
        {
          title: getTranslation('¿Somos solamente cuerpo y cerebro?', 'Somos apenas corpo e cérebro?', 'Are we solely body and brain?'),
          youtubeUrl: 'https://www.youtube.com/watch?v=Td7ONoMdRfE',
          pdfUrl: '/resources/mmc-academia/medicina-y-mision-ep02-somos-solamente-cuerpo-y-cerebro.pdf',
        },
        {
          title: getTranslation('LA DIGNIDAD HUMANA - ¿DE DÓNDE VIENE NUESTRO VALOR?', 'A DIGNIDADE HUMANA - DE ONDE VEM O NOSSO VALOR?', 'HUMAN DIGNITY - WHERE DOES OUR VALUE COME FROM?'),
          youtubeUrl: 'https://www.youtube.com/watch?v=VO_oNZPkyeQ',
          pdfUrl: '/resources/mmc-academia/medicina-y-mision-ep03-la-dignidad-humana.pdf',
        },
      ] satisfies CourseLesson[],
    },
    {
      num: '02',
      title: getTranslation('Enfermedad y Sanación', 'Doença e Cura', 'Disease & Healing'),
      lessons: [
        getTranslation('¿Por qué enfermamos?', 'Por que adoecemos?', 'Why do we fall ill?'),
        getTranslation('¿Por qué Dios permite el sufrimiento?', 'Por que Deus permite o sofrimento?', 'Why does God permit suffering?'),
        getTranslation('¿Qué significa realmente sanar?', 'O que significa realmente curar?', 'What does healing truly mean?'),
      ],
    },
    {
      num: '03',
      title: getTranslation('Práctica Clínica y Cuidado Integral', 'Prática Clínica e Cuidado Integral', 'Clinical Practice & Holistic Care'),
      lessons: [
        getTranslation('¿Puede la medicina tratar solamente enfermedades?', 'A medicina pode tratar apenas doenças?', 'Can medicine treat only diseases?'),
        getTranslation('El paciente no es su diagnóstico', 'O paciente não é o seu diagnóstico', 'The patient is not their diagnosis'),
        getTranslation('Medicina encarnada: cuidar a la persona completa', 'Medicina encarnada: cuidar da pessoa completa', 'Incarnational medicine: caring for the whole person'),
      ],
    },
    {
      num: '04',
      title: getTranslation('Bioética Cristiana', 'Bioética Cristã', 'Christian Bioethics'),
      lessons: [
        getTranslation('¿Quién decide sobre la vida?', 'Quem decide sobre a vida?', 'Who decides regarding life?'),
        getTranslation('Aborto, eutanasia y el valor de la vida humana', 'Aborto, eutanásia e o valor da vida humana', 'Abortion, euthanasia, and the value of human life'),
        getTranslation('¿Qué significa respetar la autonomía del paciente?', 'O que significa respeitar a autonomia do paciente?', 'What does respecting patient autonomy truly mean?'),
      ],
    },
    {
      num: '05',
      title: getTranslation('Sufrimiento, Muerte y Esperanza', 'Sofrimento, Morte e Esperança', 'Suffering, Death & Hope'),
      lessons: [
        getTranslation('Cuando la medicina ya no puede curar', 'Quando a medicina já não pode curar', 'When medicine can no longer cure'),
        getTranslation('¿Es la muerte el fracaso de la medicina?', 'A morte é o fracasso da medicina?', 'Is death the ultimate failure of medicine?'),
        getTranslation('La esperanza cristiana frente a la muerte', 'A esperança cristã diante da morte', 'Christian hope in the face of death'),
      ],
    },
    {
      num: '06',
      title: getTranslation('Medicina Misionera y Salud Global', 'Medicina Missionária e Saúde Global', 'Missionary Medicine & Global Health'),
      lessons: [
        getTranslation('¿Por qué los cristianos hacen medicina?', 'Por que os cristãos praticam a medicina?', 'Why do Christians practice medicine?'),
        getTranslation('Medicina, pobreza y justicia', 'Medicina, pobreza e justiça', 'Medicine, poverty, and justice'),
        getTranslation('El médico como servidor: misión sin manipulación', 'O médico como servidor: missão sem manipulação', 'The physician as servant: mission without manipulation'),
      ],
    },
    {
      num: '07',
      title: getTranslation('Ciencia, Tecnología e Inteligencia Artificial', 'Ciência, Tecnologia e Inteligência Artificial', 'Science, Technology & Artificial Intelligence'),
      lessons: [
        getTranslation('¿Puede la ciencia explicar todo?', 'A ciência pode explicar tudo?', 'Can science explain everything?'),
        getTranslation('¿Qué ocurre cuando la medicina se encuentra con la inteligencia artificial?', 'O que acontece quando a medicina encontra a inteligência artificial?', 'What happens when medicine meets artificial intelligence?'),
        getTranslation('¿Qué significa ser humano en la era de la IA?', 'O que significa ser humano na era da IA?', 'What does it mean to be human in the age of AI?'),
      ],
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
              MMC Academia · {getTranslation('Curso Fundacional 01', 'Curso Fundacional 01', 'Foundational Course 01')}
            </p>
            <h1 className="font-heading text-[clamp(3rem,7vw,7rem)] font-black leading-[.86] tracking-[-.06em] text-white">
              {getTranslation('Medicina y Misión', 'Medicina e Missão', 'Medicine & Mission')}
            </h1>
          </div>
          <div className="max-w-xl">
            <p className="text-xl font-bold leading-tight text-[#8ce5e7]">
              {getTranslation(
                'Una visión cristiana de la salud, la ciencia y el ser humano.',
                'Uma visão cristã da saúde, da ciência e do ser humano.',
                'A Christian view of health, science, and the human person.'
              )}
            </p>
            <p className="mt-5 text-sm leading-7 text-white/76">
              {getTranslation(
                'Programa inicial de 7 módulos y 21 lecciones para comprender, cuidar y servir con responsabilidad.',
                'Programa inicial de 7 módulos e 21 lições para compreender, cuidar e servir com responsabilidade.',
                'Initial program with 7 modules and 21 lessons for understanding, caring, and serving responsibly.'
              )}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="#programa"
                className="inline-flex items-center justify-center gap-2 bg-[#d8433e] px-6 py-4 text-xs font-black uppercase tracking-[.12em] text-white transition hover:bg-[#b96743]"
              >
                <BookOpen size={17} />
                {getTranslation('Ver programa', 'Ver programa', 'View syllabus')}
              </a>
              <a
                href={medicineMissionPlaylistUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-white/50 px-6 py-4 text-xs font-black uppercase tracking-[.12em] text-white transition hover:bg-white hover:text-[#202020]"
              >
                <PlayCircle size={17} />
                {getTranslation('Ver en YouTube', 'Ver no YouTube', 'Watch on YouTube')}
              </a>
            </div>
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
                {getTranslation('Lecciones del curso', 'Lições do curso', 'Course lessons')}
              </h2>
            </div>
            <p className="text-sm font-bold uppercase tracking-[.1em] text-[#287B78]">
              7 {getTranslation('módulos', 'módulos', 'modules')} · 21 {getTranslation('lecciones', 'lições', 'lessons')}
            </p>
          </div>

          <div className="space-y-3">
            {modules.map((module, index) => {
              const moduleIndex = index + 1;
              const isExpanded = openModule === moduleIndex;
              return (
                <article key={module.num} className="overflow-hidden border border-[#ded7cb] bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenModule(isExpanded ? null : moduleIndex)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-[#fbfaf7]"
                  >
                    <div className="min-w-0">
                      <p className="text-[10px] font-black uppercase tracking-[.14em] text-[#d8433e]">
                        {getTranslation('Módulo', 'Módulo', 'Module')} {module.num}
                      </p>
                      <h3 className="mt-2 break-words text-xl font-black leading-tight tracking-[-.02em] text-[#202020]">
                        {module.title}
                      </h3>
                    </div>
                    {isExpanded ? <ChevronUp className="shrink-0 text-[#287B78]" size={22} /> : <ChevronDown className="shrink-0 text-[#287B78]" size={22} />}
                  </button>

                  {isExpanded && (
                    <div className="border-t border-[#ded7cb] bg-[#fbfaf7] p-5">
                      <ol className="space-y-2">
                        {module.lessons.map((lesson, lessonIndex) => {
                          const lessonTitle = typeof lesson === 'string' ? lesson : lesson.title;
                          const pdfUrl = typeof lesson === 'string' ? undefined : lesson.pdfUrl;
                          const youtubeUrl = typeof lesson === 'string' ? undefined : lesson.youtubeUrl;
                          return (
                          <li key={lessonTitle} className="flex flex-col gap-3 border border-[#e4ded3] bg-white p-3 text-sm font-bold leading-5 text-[#202020] sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex gap-3">
                              <span className="shrink-0 text-[#287B78]">{String(index * 3 + lessonIndex + 1).padStart(2, '0')}</span>
                              <span>{lessonTitle}</span>
                            </div>
                            {youtubeUrl || pdfUrl ? (
                              <div className="flex shrink-0 flex-wrap gap-3">
                                {youtubeUrl ? (
                                  <a
                                    href={youtubeUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex w-max items-center gap-2 text-[11px] font-black uppercase tracking-[.12em] text-[#17323b] hover:text-[#d8433e]"
                                  >
                                    <PlayCircle size={16} />
                                    {getTranslation('Ver video', 'Ver vídeo', 'Watch video')}
                                  </a>
                                ) : null}
                                {pdfUrl ? (
                                  <a
                                    href={pdfUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex w-max items-center gap-2 text-[11px] font-black uppercase tracking-[.12em] text-[#287B78] hover:text-[#d8433e]"
                                  >
                                    <Download size={16} />
                                    {getTranslation('Descargar PDF', 'Baixar PDF', 'Download PDF')}
                                  </a>
                                ) : null}
                              </div>
                            ) : null}
                          </li>
                        );
                        })}
                      </ol>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <AcademyEducationalNotice />
      <MMCFooter />
    </main>
  );
}
