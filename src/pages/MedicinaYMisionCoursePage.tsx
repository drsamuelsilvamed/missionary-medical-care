import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { MMCNavigation } from '../components/MMCNavigation';
import { MMCFooter } from '../components/MMCFooter';
import {
  GraduationCap,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  ShieldCheck,
  Heart,
  Globe2,
  Tv,
} from 'lucide-react';

export function MedicinaYMisionCoursePage() {
  const { language } = useLanguage();
  const [openModule, setOpenModule] = useState<number | null>(1);

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  const modules = [
    {
      num: '01',
      title: getTranslation(
        'Antropología Cristiana de la Salud',
        'Antropologia Cristã da Saúde',
        'Christian Anthropology of Health'
      ),
      lessons: [
        {
          num: '01',
          title: getTranslation(
            '¿Qué significa ser humano?',
            'O que significa ser humano?',
            'What does it mean to be human?'
          ),
          status: getTranslation('Disponible', 'Disponível', 'Available'),
        },
        {
          num: '02',
          title: getTranslation(
            '¿Somos solamente cuerpo y cerebro?',
            'Somos apenas corpo e cérebro?',
            'Are we solely body and brain?'
          ),
          status: getTranslation('Próximamente', 'Em breve', 'Coming Soon'),
        },
        {
          num: '03',
          title: getTranslation(
            'La dignidad humana: ¿de dónde viene nuestro valor?',
            'A dignidade humana: de onde vem o nosso valor?',
            'Human dignity: where does our value originate?'
          ),
          status: getTranslation('Próximamente', 'Em breve', 'Coming Soon'),
        },
      ],
    },
    {
      num: '02',
      title: getTranslation(
        'Enfermedad y Sanación',
        'Doença e Cura',
        'Disease & Healing'
      ),
      lessons: [
        {
          num: '04',
          title: getTranslation(
            '¿Por qué enfermamos?',
            'Por que adoecemos?',
            'Why do we fall ill?'
          ),
          status: getTranslation('Próximamente', 'Em breve', 'Coming Soon'),
        },
        {
          num: '05',
          title: getTranslation(
            '¿Por qué Dios permite el sufrimiento?',
            'Por que Deus permite o sofrimento?',
            'Why does God permit suffering?'
          ),
          status: getTranslation('Próximamente', 'Em breve', 'Coming Soon'),
        },
        {
          num: '06',
          title: getTranslation(
            '¿Qué significa realmente sanar?',
            'O que significa realmente curar?',
            'What does healing truly mean?'
          ),
          status: getTranslation('Próximamente', 'Em breve', 'Coming Soon'),
        },
      ],
    },
    {
      num: '03',
      title: getTranslation(
        'Práctica Clínica y Cuidado Integral',
        'Prática Clínica e Cuidado Integral',
        'Clinical Practice & Holistic Care'
      ),
      lessons: [
        {
          num: '07',
          title: getTranslation(
            '¿Puede la medicina tratar solamente enfermedades?',
            'A medicina pode tratar apenas doenças?',
            'Can medicine treat only diseases?'
          ),
          status: getTranslation('Próximamente', 'Em breve', 'Coming Soon'),
        },
        {
          num: '08',
          title: getTranslation(
            'El paciente no es su diagnóstico',
            'O paciente não é o seu diagnóstico',
            'The patient is not their diagnosis'
          ),
          status: getTranslation('Próximamente', 'Em breve', 'Coming Soon'),
        },
        {
          num: '09',
          title: getTranslation(
            'Medicina encarnada: cuidar a la persona completa',
            'Medicina encarnada: cuidar da pessoa completa',
            'Incarnational medicine: caring for the whole person'
          ),
          status: getTranslation('Próximamente', 'Em breve', 'Coming Soon'),
        },
      ],
    },
    {
      num: '04',
      title: getTranslation(
        'Bioética Cristiana',
        'Bioética Cristã',
        'Christian Bioethics'
      ),
      lessons: [
        {
          num: '10',
          title: getTranslation(
            '¿Quién decide sobre la vida?',
            'Quem decide sobre a vida?',
            'Who decides regarding life?'
          ),
          status: getTranslation('Próximamente', 'Em breve', 'Coming Soon'),
        },
        {
          num: '11',
          title: getTranslation(
            'Aborto, eutanasia y el valor de la vida humana',
            'Aborto, eutanásia e o valor da vida humana',
            'Abortion, euthanasia, and the value of human life'
          ),
          status: getTranslation('Próximamente', 'Em breve', 'Coming Soon'),
        },
        {
          num: '12',
          title: getTranslation(
            '¿Qué significa respetar la autonomía del paciente?',
            'O que significa respeitar a autonomia do paciente?',
            'What does respecting patient autonomy truly mean?'
          ),
          status: getTranslation('Próximamente', 'Em breve', 'Coming Soon'),
        },
      ],
    },
    {
      num: '05',
      title: getTranslation(
        'Sufrimiento, Muerte y Esperanza',
        'Sofrimento, Morte e Esperança',
        'Suffering, Death & Hope'
      ),
      lessons: [
        {
          num: '13',
          title: getTranslation(
            'Cuando la medicina ya no puede curar',
            'Quando a medicina já não pode curar',
            'When medicine can no longer cure'
          ),
          status: getTranslation('Próximamente', 'Em breve', 'Coming Soon'),
        },
        {
          num: '14',
          title: getTranslation(
            '¿Es la muerte el fracaso de la medicina?',
            'A morte é o fracasso da medicina?',
            'Is death the ultimate failure of medicine?'
          ),
          status: getTranslation('Próximamente', 'Em breve', 'Coming Soon'),
        },
        {
          num: '15',
          title: getTranslation(
            'La esperanza cristiana frente a la muerte',
            'A esperança cristã diante da morte',
            'Christian hope in the face of death'
          ),
          status: getTranslation('Próximamente', 'Em breve', 'Coming Soon'),
        },
      ],
    },
    {
      num: '06',
      title: getTranslation(
        'Medicina Misionera y Salud Global',
        'Medicina Missionária e Saúde Global',
        'Missionary Medicine & Global Health'
      ),
      lessons: [
        {
          num: '16',
          title: getTranslation(
            '¿Por qué los cristianos hacen medicina?',
            'Por que os cristãos praticam a medicina?',
            'Why do Christians practice medicine?'
          ),
          status: getTranslation('Próximamente', 'Em breve', 'Coming Soon'),
        },
        {
          num: '17',
          title: getTranslation(
            'Medicina, pobreza y justicia',
            'Medicina, pobreza e justiça',
            'Medicine, poverty, and justice'
          ),
          status: getTranslation('Próximamente', 'Em breve', 'Coming Soon'),
        },
        {
          num: '18',
          title: getTranslation(
            'El médico como servidor: misión sin manipulación',
            'O médico como servidor: missão sem manipulação',
            'The physician as servant: mission without manipulation'
          ),
          status: getTranslation('Próximamente', 'Em breve', 'Coming Soon'),
        },
      ],
    },
    {
      num: '07',
      title: getTranslation(
        'Ciencia, Tecnología e Inteligencia Artificial',
        'Ciência, Tecnologia e Inteligência Artificial',
        'Science, Technology & Artificial Intelligence'
      ),
      lessons: [
        {
          num: '19',
          title: getTranslation(
            '¿Puede la ciencia explicar todo?',
            'A ciência pode explicar tudo?',
            'Can science explain everything?'
          ),
          status: getTranslation('Próximamente', 'Em breve', 'Coming Soon'),
        },
        {
          num: '20',
          title: getTranslation(
            '¿Qué ocurre cuando la medicina se encuentra con la inteligencia artificial?',
            'O que acontece quando a medicina encontra a inteligência artificial?',
            'What happens when medicine meets artificial intelligence?'
          ),
          status: getTranslation('Próximamente', 'Em breve', 'Coming Soon'),
        },
        {
          num: '21',
          title: getTranslation(
            '¿Qué significa ser humano en la era de la IA?',
            'O que significa ser humano na era da IA?',
            'What does it mean to be human in the age of AI?'
          ),
          status: getTranslation('Próximamente', 'Em breve', 'Coming Soon'),
        },
      ],
    },
  ];

  const objectives = [
    getTranslation(
      'Comprender una antropología cristiana de la salud.',
      'Compreender uma antropologia cristã da saúde.',
      'Understand a Christian anthropology of health.'
    ),
    getTranslation(
      'Reconocer la dignidad humana como fundamento del cuidado.',
      'Reconhecer a dignidade humana como fundamento do cuidado.',
      'Recognize human dignity as the foundation of care.'
    ),
    getTranslation(
      'Integrar evidencia científica y reflexión ética.',
      'Integrar evidência científica e reflexão ética.',
      'Integrate scientific evidence and ethical reflection.'
    ),
    getTranslation(
      'Analizar sufrimiento, enfermedad y muerte desde una perspectiva cristiana.',
      'Analisar sofrimento, doença e morte a partir de uma perspectiva cristã.',
      'Analyze suffering, disease, and death from a Christian perspective.'
    ),
    getTranslation(
      'Comprender la medicina como servicio al prójimo.',
      'Compreender a medicina como serviço ao próximo.',
      'Understand medicine as service to one\'s neighbor.'
    ),
    getTranslation(
      'Examinar los fundamentos éticos de la medicina misionera.',
      'Examinar os fundamentos éticos da medicina missionária.',
      'Examine the ethical foundations of missionary medicine.'
    ),
    getTranslation(
      'Evaluar críticamente el papel de la tecnología y la IA.',
      'Avaliar criticamente o papel da tecnologia e da IA.',
      'Critically evaluate the role of technology and AI.'
    ),
    getTranslation(
      'Relacionar excelencia médica, misión y responsabilidad cristiana.',
      'Relacionar excelência médica, missão e responsabilidade cristã.',
      'Connect medical excellence, mission, and Christian responsibility.'
    ),
  ];

  const referenceCategories = [
    getTranslation('Biblia y Teología Cristiana', 'Bíblia e Teologia Cristã', 'Bible & Christian Theology'),
    getTranslation('Misiones y Trabajo Transcultural', 'Missões e Trabalho Transcultural', 'Missions & Cross-Cultural Work'),
    getTranslation('Medicina Basada en Evidencia', 'Medicina Baseada em Evidências', 'Evidence-Based Medicine'),
    getTranslation('Bioética Clínica', 'Bioética Clínica', 'Clinical Bioethics'),
    getTranslation('Salud Global y Comunitaria', 'Saúde Global e Comunitária', 'Global & Community Health'),
    getTranslation('Inteligencia Artificial y Salud Digital', 'Inteligência Artificial e Saúde Digital', 'Artificial Intelligence & Digital Health'),
  ];

  const subsequentCourses = [
    {
      code: '01',
      title: getTranslation('Medicina y Misión', 'Medicina e Missão', 'Medicine & Mission'),
      badge: getTranslation('CURSO FUNDACIONAL', 'CURSO FUNDACIONAL', 'FOUNDATIONAL COURSE'),
      isCurrent: true,
    },
    {
      code: '02',
      title: getTranslation('Cultura y Misión', 'Cultura e Missão', 'Culture & Mission'),
      badge: getTranslation('Próximamente', 'Em breve', 'Coming Soon'),
      isCurrent: false,
    },
    {
      code: '03',
      title: getTranslation('Seguridad y Misión', 'Segurança e Missão', 'Security & Mission'),
      badge: getTranslation('Próximamente', 'Em breve', 'Coming Soon'),
      isCurrent: false,
    },
    {
      code: '04',
      title: getTranslation('Tecnología y Misión', 'Tecnologia e Missão', 'Technology & Mission'),
      badge: getTranslation('Próximamente', 'Em breve', 'Coming Soon'),
      isCurrent: false,
    },
    {
      code: '05',
      title: getTranslation('Resiliencia y Misión', 'Resiliência e Missão', 'Resilience & Mission'),
      badge: getTranslation('Próximamente', 'Em breve', 'Coming Soon'),
      isCurrent: false,
    },
  ];

  return (
    <main className="min-h-screen bg-[#F8FAFC] font-sans text-slate-800 flex flex-col selection:bg-[#0D9488] selection:text-white">
      <MMCNavigation />

      {/* 1. HERO ACADÉMICO */}
      <section className="pt-32 md:pt-40 pb-20 md:pb-28 bg-[#0F172A] text-white border-b border-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-900/20 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 md:px-12 text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-800/90 border border-teal-500/30">
            <GraduationCap className="w-4 h-4 text-[#0D9488]" />
            <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-widest text-teal-300 font-sans">
              MMC ACADEMY · {getTranslation('CURSO FUNDACIONAL 01', 'CURSO FUNDACIONAL 01', 'FOUNDATIONAL COURSE 01')}
            </span>
          </div>

          <div className="space-y-4">
            <h1 className="font-heading font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-white leading-tight">
              {getTranslation('MEDICINA Y MISIÓN', 'MEDICINA E MISSÃO', 'MEDICINE & MISSION')}
            </h1>
            <p className="text-base sm:text-xl md:text-2xl text-teal-400 font-sans font-semibold max-w-3xl mx-auto">
              {getTranslation(
                'Una visión cristiana de la salud, la ciencia y el ser humano.',
                'Uma visão cristã da saúde, da ciência e do ser humano.',
                'A Christian perspective on health, science, and the human being.'
              )}
            </p>
          </div>

          <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed font-sans">
            {getTranslation(
              'Una formación para comprender al ser humano, cuidar con excelencia y servir en misión desde una cosmovisión cristiana.',
              'Uma formação para compreender o ser humano, cuidar com excelência e servir em missão a partir de uma cosmovisão cristã.',
              'An educational program to understand the human person, care with excellence, and serve in mission from a Christian worldview.'
            )}
          </p>

          {/* Master Slogan Trio */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-semibold tracking-wider text-slate-200 uppercase font-sans">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
              {getTranslation('Comprender al ser humano', 'Compreender o ser humano', 'Understand the human person')}
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
              {getTranslation('Cuidar con excelencia', 'Cuidar com excelência', 'Care with excellence')}
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
              {getTranslation('Servir con propósito', 'Servir com propósito', 'Serve with purpose')}
            </span>
          </div>

          {/* Metadata Strip */}
          <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto text-left">
            <div className="bg-[#1E293B]/80 border border-slate-700/80 p-3.5 rounded-sm">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                {getTranslation('ESTRUCTURA', 'ESTRUTURA', 'STRUCTURE')}
              </span>
              <span className="text-xs sm:text-sm font-bold text-white font-sans">
                {getTranslation('7 Módulos · 21 Lecciones', '7 Módulos · 21 Lições', '7 Modules · 21 Lessons')}
              </span>
            </div>
            <div className="bg-[#1E293B]/80 border border-slate-700/80 p-3.5 rounded-sm">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                {getTranslation('NIVEL', 'NÍVEL', 'LEVEL')}
              </span>
              <span className="text-xs sm:text-sm font-bold text-white font-sans">
                {getTranslation('Fundacional', 'Fundacional', 'Foundational')}
              </span>
            </div>
            <div className="bg-[#1E293B]/80 border border-slate-700/80 p-3.5 rounded-sm">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                {getTranslation('IDIOMA', 'IDIOMA', 'LANGUAGE')}
              </span>
              <span className="text-xs sm:text-sm font-bold text-white font-sans">
                Español
              </span>
            </div>
            <div className="bg-[#1E293B]/80 border border-slate-700/80 p-3.5 rounded-sm">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                {getTranslation('ÁREAS', 'ÁREAS', 'FIELDS')}
              </span>
              <span className="text-xs sm:text-sm font-bold text-teal-300 font-sans">
                Medicina · Fe · Bioética
              </span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#curriculo"
              className="w-full sm:w-auto px-8 py-3.5 bg-[#0D9488] hover:bg-teal-600 text-white font-bold text-xs tracking-widest uppercase transition-all rounded-xs shadow-md inline-flex items-center justify-center gap-2"
            >
              <BookOpen className="w-4 h-4" />
              <span>{getTranslation('Explorar el Programa', 'Explorar o Programa', 'Explore Syllabus')}</span>
            </a>
            <a
              href="https://youtube.com/playlist?list=PLW5K2DQoyeEU&si=GVRhmnYR22jWktHc"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 bg-transparent hover:bg-white/10 text-white border border-slate-600 hover:border-slate-400 font-bold text-xs tracking-widest uppercase transition-all rounded-xs backdrop-blur-xs shadow-sm inline-flex items-center justify-center gap-2"
            >
              <Tv className="w-4 h-4 text-teal-400" />
              <span>{getTranslation('Ver la Serie', 'Ver a Série', 'Watch the Series')}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. ¿QUÉ ES ESTE CURSO? */}
      <section className="py-20 px-6 md:px-12 bg-white border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#0D9488] bg-teal-50 px-3.5 py-1 rounded-xs border border-teal-100 font-sans inline-block">
            {getTranslation('PRESENTACIÓN ACADÉMICA', 'APRESENTAÇÃO ACADÊMICA', 'ACADEMIC OVERVIEW')}
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl text-[#0F172A] font-extrabold tracking-tight">
            {getTranslation(
              '¿Qué es Medicina y Misión?',
              'O que é Medicina e Missão?',
              'What is Medicine & Mission?'
            )}
          </h2>

          <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-sans font-normal">
            {getTranslation(
              'Medicina y Misión es el Curso Fundacional 01 de MMC Academy. Explora cómo nuestra comprensión del ser humano transforma nuestra manera de comprender la salud, la enfermedad, el sufrimiento, la medicina, la ética, la misión y la tecnología.',
              'Medicina e Missão é o Curso Fundacional 01 da MMC Academy. Explora como a nossa compreensão do ser humano transforma a nossa maneira de compreender a saúde, a doença, o sofrimento, a medicina, a ética, a missão e a tecnologia.',
              'Medicine & Mission is Foundational Course 01 of MMC Academy. It explores how our understanding of the human person transforms our understanding of health, disease, suffering, healthcare, ethics, missions, and technology.'
            )}
          </p>

          <p className="text-slate-600 text-base leading-relaxed font-sans">
            {getTranslation(
              'El curso integra fe cristiana, ciencia, medicina, bioética y misión sin reducir ninguna de estas áreas a la otra.',
              'O curso integra fé cristã, ciência, medicina, bioética e missão sem reduzir nenhuma dessas áreas à outra.',
              'The course integrates Christian faith, science, medicine, bioethics, and mission without reducing any of these disciplines to one another.'
            )}
          </p>

          <div className="p-4 bg-slate-50 border-l-4 border-slate-400 rounded-r-sm text-xs text-slate-500 italic font-sans">
            {getTranslation(
              'Nota institucional: Este curso tiene carácter estrictamente educativo y no sustituye formación médica profesional, asesoramiento clínico ni atención sanitaria.',
              'Nota institucional: Este curso tem caráter estritamente educativo e não substitui formação médica profissional, aconselhamento clínico nem atenção sanitária.',
              'Institutional notice: This course is strictly educational and does not substitute professional medical training, clinical advice, or healthcare services.'
            )}
          </div>
        </div>
      </section>

      {/* 3. PREGUNTA CENTRAL (Pausa Editorial) */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-[#0F172A] text-white border-b border-slate-800">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#0D9488] font-sans block">
            {getTranslation('PREGUNTA CENTRAL', 'PERGUNTA CENTRAL', 'CENTRAL QUESTION')}
          </span>
          <blockquote className="font-heading text-2xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-slate-100 tracking-tight">
            {getTranslation(
              '“¿Qué cambia en nuestra manera de entender y ejercer la medicina cuando entendemos al ser humano desde una cosmovisión cristiana?”',
              '“O que muda na nossa maneira de entender e exercer a medicina quando compreendemos o ser humano a partir de uma cosmovisão cristã?”',
              '“What changes in our way of understanding and practicing medicine when we understand the human person from a Christian worldview?”'
            )}
          </blockquote>
        </div>
      </section>

      {/* 4. TESIS DEL CURSO */}
      <section className="py-20 px-6 md:px-12 bg-white border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#0D9488] bg-teal-50 px-3.5 py-1 rounded-xs border border-teal-100 font-sans inline-block">
            {getTranslation('TESIS DEL CURSO', 'TESE DO CURSO', 'COURSE THESIS')}
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl text-[#0F172A] font-extrabold tracking-tight leading-snug">
            {getTranslation(
              'La manera en que entendemos al ser humano determina cómo entendemos la enfermedad, la dignidad, el sufrimiento, la medicina, la ética, la tecnología y nuestra responsabilidad hacia el prójimo.',
              'A maneira como entendemos o ser humano determina como entendemos a doença, a dignidade, o sofrimento, a medicina, a ética, a tecnologia e a nossa responsabilidade para com o próximo.',
              'The way we understand the human person determines how we understand disease, dignity, suffering, medicine, ethics, technology, and our responsibility toward our neighbor.'
            )}
          </h2>
        </div>
      </section>

      {/* 5. OBJETIVOS DE APRENDIZAJE */}
      <section className="py-20 md:py-24 px-6 md:px-12 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#0D9488] bg-teal-50 px-3.5 py-1 rounded-xs border border-teal-100 font-sans inline-block">
              {getTranslation('OBJETIVOS', 'OBJETIVOS', 'OBJECTIVES')}
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl text-[#0F172A] font-extrabold tracking-tight">
              {getTranslation('Objetivos de Aprendizaje', 'Objetivos de Aprendizagem', 'Learning Objectives')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {objectives.map((obj, idx) => (
              <div
                key={idx}
                className="p-5 rounded-md bg-white border border-slate-200/90 shadow-xs flex items-start gap-3.5"
              >
                <div className="w-6 h-6 rounded-full bg-teal-50 border border-teal-200 text-[#0D9488] flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold font-sans">
                  {idx + 1}
                </div>
                <p className="text-slate-700 text-sm font-medium leading-relaxed font-sans">
                  {obj}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PROGRAMA DEL CURSO (7 Módulos / 21 Lecciones) */}
      <section id="curriculo" className="py-20 md:py-28 px-6 md:px-12 bg-white border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#0D9488] bg-teal-50 px-3.5 py-1 rounded-xs border border-teal-100 font-sans inline-block">
              {getTranslation('CURRÍCULO ACADÉMICO', 'CURRÍCULO ACADÊMICO', 'ACADEMIC SYLLABUS')}
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl text-[#0F172A] font-extrabold tracking-tight">
              {getTranslation('Programa del Curso', 'Programa do Curso', 'Course Syllabus')}
            </h2>
            <p className="text-slate-600 text-sm md:text-base font-sans">
              {getTranslation(
                '7 módulos interdisciplinarios y 21 lecciones temáticas estructuradas.',
                '7 módulos interdisciplinares e 21 lições temáticas estruturadas.',
                '7 interdisciplinary modules and 21 structured thematic lessons.'
              )}
            </p>
          </div>

          <div className="space-y-4">
            {modules.map((mod, idx) => {
              const modIndex = idx + 1;
              const isExpanded = openModule === modIndex;
              return (
                <div
                  key={idx}
                  className="border border-slate-200 rounded-md overflow-hidden transition-all bg-[#F8FAFC]"
                >
                  <button
                    onClick={() => setOpenModule(isExpanded ? null : modIndex)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-slate-100/60 transition-colors cursor-pointer"
                  >
                    <div className="space-y-1">
                      <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#0D9488] font-sans block">
                        {getTranslation('MÓDULO', 'MÓDULO', 'MODULE')} {mod.num}
                      </span>
                      <h3 className="font-heading font-bold text-lg sm:text-xl text-[#0F172A]">
                        {mod.title}
                      </h3>
                    </div>
                    <div className="text-slate-400">
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-6 pb-6 pt-2 border-t border-slate-200 bg-white space-y-3">
                      {mod.lessons.map((les, lIdx) => (
                        <div
                          key={lIdx}
                          className="flex items-center justify-between p-3.5 rounded-sm bg-slate-50 border border-slate-200/70 text-xs sm:text-sm font-sans gap-3"
                        >
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-xs font-bold text-slate-400">
                              {les.num}
                            </span>
                            <span className="font-medium text-[#0F172A]">
                              {les.title}
                            </span>
                          </div>
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-xs shrink-0 ${
                              les.status === 'Disponible' || les.status === 'Disponível' || les.status === 'Available'
                                ? 'bg-teal-50 text-[#0D9488] border border-teal-200'
                                : 'bg-slate-100 text-slate-500 border border-slate-200'
                            }`}
                          >
                            {les.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. ESTRUCTURA PEDAGÓGICA (Cómo Aprendemos) */}
      <section className="py-20 md:py-24 px-6 md:px-12 bg-[#0F172A] text-white border-b border-slate-800">
        <div className="max-w-4xl mx-auto space-y-10 text-center">
          <div className="space-y-3">
            <span className="text-[10.5px] font-bold uppercase tracking-widest text-teal-400 font-sans inline-block">
              {getTranslation('MÉTODO PEDAGÓGICO', 'MÉTODO PEDAGÓGICO', 'PEDAGOGICAL MODEL')}
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl text-white font-extrabold tracking-tight">
              {getTranslation('Cómo Aprendemos', 'Como Aprendemos', 'How We Learn')}
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto font-sans">
              {getTranslation(
                'Cada lección parte de una pregunta, examina la evidencia disponible, identifica los presupuestos de interpretación, considera la perspectiva cristiana y termina con implicaciones prácticas.',
                'Cada lição parte de uma pergunta, examina as evidências disponíveis, identifica os pressupostos de interpretação, considera a perspectiva cristã e termina com implicações práticas.',
                'Each lesson begins with a question, examines available evidence, identifies interpretive presuppositions, considers the Christian worldview, and concludes with practical applications.'
              )}
            </p>
          </div>

          {/* Model Flow */}
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto font-sans text-xs sm:text-sm font-bold text-slate-200">
            <span className="px-3.5 py-2 rounded-xs bg-[#1E293B] border border-slate-700 text-teal-300">
              {getTranslation('PREGUNTA', 'PERGUNTA', 'QUESTION')}
            </span>
            <span className="text-slate-500">→</span>
            <span className="px-3.5 py-2 rounded-xs bg-[#1E293B] border border-slate-700">
              {getTranslation('EVIDENCIA', 'EVIDÊNCIA', 'EVIDENCE')}
            </span>
            <span className="text-slate-500">→</span>
            <span className="px-3.5 py-2 rounded-xs bg-[#1E293B] border border-slate-700">
              {getTranslation('INTERPRETACIÓN', 'INTERPRETAÇÃO', 'INTERPRETATION')}
            </span>
            <span className="text-slate-500">→</span>
            <span className="px-3.5 py-2 rounded-xs bg-[#1E293B] border border-slate-700">
              {getTranslation('COSMOVISIÓN', 'COSMOVISÃO', 'WORLDVIEW')}
            </span>
            <span className="text-slate-500">→</span>
            <span className="px-3.5 py-2 rounded-xs bg-[#1E293B] border border-slate-700 text-teal-300">
              {getTranslation('PERSPECTIVA CRISTIANA', 'PERSPECTIVA CRISTÃ', 'CHRISTIAN PERSPECTIVE')}
            </span>
            <span className="text-slate-500">→</span>
            <span className="px-3.5 py-2 rounded-xs bg-[#1E293B] border border-slate-700">
              {getTranslation('ANÁLISIS ÉTICO', 'ANÁLISE ÉTICA', 'ETHICAL ANALYSIS')}
            </span>
            <span className="text-slate-500">→</span>
            <span className="px-3.5 py-2 rounded-xs bg-[#0D9488] text-white">
              {getTranslation('APLICACIÓN', 'APLICAÇÃO', 'APPLICATION')}
            </span>
          </div>
        </div>
      </section>

      {/* 8. MEDICINA ENCARNADA & MISIÓN SIN MANIPULACIÓN */}
      <section className="py-20 px-6 md:px-12 bg-white border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          
          {/* Medicina Encarnada */}
          <div className="p-8 rounded-md bg-[#F8FAFC] border border-slate-200/90 space-y-4 shadow-xs">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#0D9488] font-sans">
              {getTranslation('CONCEPTO INTELECTUAL', 'CONCEITO INTELECTUAL', 'CORE CONCEPT')}
            </span>
            <h3 className="font-heading font-bold text-2xl text-[#0F172A]">
              {getTranslation('Medicina Encarnada', 'Medicina Encarnada', 'Incarnational Medicine')}
            </h3>
            <p className="text-sm font-semibold text-[#0D9488] font-sans italic">
              {getTranslation(
                '“Ver a la persona antes que al diagnóstico.”',
                '“Ver a pessoa antes do diagnóstico.”',
                '“Seeing the person before the diagnosis.”'
              )}
            </p>
            <p className="text-slate-600 text-sm leading-relaxed font-sans font-normal">
              {getTranslation(
                'La medicina no encuentra solamente enfermedades. Encuentra personas con historias, relaciones, vulnerabilidades, responsabilidades y dignidad.',
                'A medicina não encontra apenas doenças. Encontra pessoas com histórias, relações, vulnerabilidades, responsabilidades e dignidade.',
                'Medicine does not merely encounter diseases. It encounters human persons with histories, relationships, vulnerabilities, responsibilities, and intrinsic dignity.'
              )}
            </p>
          </div>

          {/* Misión sin Manipulación */}
          <div className="p-8 rounded-md bg-[#F8FAFC] border border-slate-200/90 space-y-4 shadow-xs">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#0D9488] font-sans">
              {getTranslation('ÉTICA Y MISIÓN', 'ÉTICA E MISSÃO', 'ETHICS & MISSION')}
            </span>
            <h3 className="font-heading font-bold text-2xl text-[#0F172A]">
              {getTranslation('Misión sin Manipulación', 'Missão sem Manipulação', 'Mission Without Manipulation')}
            </h3>
            <p className="text-sm font-semibold text-[#0D9488] font-sans italic">
              {getTranslation(
                '“La atención médica nunca debe estar condicionada a la aceptación del Evangelio.”',
                '“A assistência médica nunca deve ser condicionada à aceitação do Evangelho.”',
                '“Healthcare delivery must never be conditional on accepting the Gospel.”'
              )}
            </p>
            <p className="text-slate-600 text-sm leading-relaxed font-sans font-normal">
              {getTranslation(
                'La excelencia clínica, el respeto por la dignidad humana y la libertad de conciencia forman parte de la integridad del servicio cristiano.',
                'A excelência clínica, o respeito pela dignidade humana e a liberdade de consciência fazem parte da integridade do serviço cristão.',
                'Clinical excellence, respect for human dignity, and freedom of conscience are essential to the integrity of Christian service.'
              )}
            </p>
          </div>

        </div>
      </section>

      {/* 9. CIENCIA, FE Y TECNOLOGÍA (Arco Curricular Circular) */}
      <section className="py-20 px-6 md:px-12 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-3">
            <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#0D9488] bg-teal-50 px-3.5 py-1 rounded-xs border border-teal-100 font-sans inline-block">
              {getTranslation('ARCO CURRICULAR', 'ARCO CURRICULAR', 'CURRICULAR ARC')}
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl text-[#0F172A] font-extrabold tracking-tight">
              {getTranslation(
                'El curso termina donde comienza una nueva pregunta.',
                'O curso termina onde começa uma nova pergunta.',
                'The course ends where a new question begins.'
              )}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-3xl mx-auto">
            <div className="p-6 bg-white border border-slate-200/90 rounded-md shadow-xs space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 font-sans">
                {getTranslation('LECCIÓN 01', 'LIÇÃO 01', 'LESSON 01')}
              </span>
              <h4 className="font-heading font-bold text-lg text-[#0F172A]">
                {getTranslation('¿Qué significa ser humano?', 'O que significa ser humano?', 'What does it mean to be human?')}
              </h4>
              <p className="text-xs text-slate-500 font-sans">
                {getTranslation('Fundamento antropológico de la persona y la salud.', 'Fundamento antropológico da pessoa e da saúde.', 'Anthropological foundation of personhood and health.')}
              </p>
            </div>

            <div className="p-6 bg-[#0F172A] text-white border border-slate-700 rounded-md shadow-xs space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-teal-400 font-sans">
                {getTranslation('LECCIÓN 21', 'LIÇÃO 21', 'LESSON 21')}
              </span>
              <h4 className="font-heading font-bold text-lg text-white">
                {getTranslation('¿Qué significa ser humano en la era de la IA?', 'O que significa ser humano na era da IA?', 'What does it mean to be human in the age of AI?')}
              </h4>
              <p className="text-xs text-slate-300 font-sans">
                {getTranslation('Ética, tecnología y juicio clínico humano.', 'Ética, tecnologia e julgamento clínico humano.', 'Ethics, technology, and human clinical judgment.')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 10. BASES DE REFERENCIA */}
      <section className="py-20 px-6 md:px-12 bg-white border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-3">
            <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#0D9488] bg-teal-50 px-3.5 py-1 rounded-xs border border-teal-100 font-sans inline-block">
              {getTranslation('FUNDAMENTACIÓN', 'FUNDAMENTAÇÃO', 'FOUNDATIONS')}
            </span>
            <h2 className="font-heading text-3xl text-[#0F172A] font-extrabold tracking-tight">
              {getTranslation('Bases de Referencia', 'Bases de Referência', 'Reference Foundations')}
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            {referenceCategories.map((cat, idx) => (
              <div
                key={idx}
                className="p-4 bg-[#F8FAFC] border border-slate-200/80 rounded-md text-xs font-semibold text-slate-700 font-sans flex items-center gap-2 shadow-2xs"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488] shrink-0" />
                <span>{cat}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. CONEXIÓN CON LA ACADEMIA — CURSOS QUE SIGUEN */}
      <section className="py-20 px-6 md:px-12 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#0D9488] bg-teal-50 px-3.5 py-1 rounded-xs border border-teal-100 font-sans inline-block">
              {getTranslation('ARQUITECTURA FORMATIVA', 'ARQUITETURA FORMATIVA', 'ACADEMIC SEQUENCE')}
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl text-[#0F172A] font-extrabold tracking-tight">
              {getTranslation('Cursos del Programa', 'Cursos do Programa', 'Curricular Sequence')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {subsequentCourses.map((c, idx) => (
              <div
                key={idx}
                className={`p-5 rounded-md border flex flex-col justify-between space-y-4 shadow-xs ${
                  c.isCurrent
                    ? 'bg-[#0F172A] text-white border-teal-500/40'
                    : 'bg-white text-slate-700 border-slate-200/90'
                }`}
              >
                <div className="space-y-2">
                  <span className={`text-xs font-mono font-bold block ${c.isCurrent ? 'text-teal-400' : 'text-slate-400'}`}>
                    {c.code}
                  </span>
                  <h4 className="font-heading font-bold text-base leading-snug">
                    {c.title}
                  </h4>
                </div>
                <span
                  className={`text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-xs inline-block text-center ${
                    c.isCurrent
                      ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
                      : 'bg-slate-100 text-slate-500 border border-slate-200'
                  }`}
                >
                  {c.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. CTA FINAL */}
      <section className="py-20 px-6 md:px-12 bg-[#0F172A] text-white">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {getTranslation('Explora Medicina y Misión', 'Explore Medicina e Missão', 'Explore Medicine & Mission')}
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-sans font-normal leading-relaxed">
            {getTranslation(
              'Comprender al ser humano. Cuidar con excelencia. Servir con propósito.',
              'Compreender o ser humano. Cuidar com excelência. Servir com propósito.',
              'Understand the human person. Care with excellence. Serve with purpose.'
            )}
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#curriculo"
              className="w-full sm:w-auto px-8 py-3.5 bg-[#0D9488] hover:bg-teal-600 text-white font-bold text-xs tracking-widest uppercase transition-all rounded-xs shadow-md inline-flex items-center justify-center gap-2"
            >
              <BookOpen className="w-4 h-4" />
              <span>{getTranslation('Explorar el Curso', 'Explorar o Curso', 'Explore Course')}</span>
            </a>
            <a
              href="https://youtube.com/playlist?list=PLW5K2DQoyeEU&si=GVRhmnYR22jWktHc"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 bg-transparent hover:bg-white/10 text-white border border-slate-600 hover:border-slate-400 font-bold text-xs tracking-widest uppercase transition-all rounded-xs shadow-sm inline-flex items-center justify-center gap-2"
            >
              <Tv className="w-4 h-4 text-teal-400" />
              <span>{getTranslation('Ver la Serie', 'Ver a Série', 'Watch the Series')}</span>
            </a>
            <Link
              to="/academy"
              className="w-full sm:w-auto px-8 py-3.5 bg-transparent hover:bg-white/10 text-slate-300 border border-slate-700 hover:border-slate-500 font-bold text-xs tracking-widest uppercase transition-all rounded-xs shadow-sm inline-flex items-center justify-center gap-2"
            >
              <span>{getTranslation('MMC Academy', 'MMC Academy', 'MMC Academy')}</span>
            </Link>
          </div>
        </div>
      </section>

      <MMCFooter />
    </main>
  );
}
