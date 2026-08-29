import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { MMCNavigation } from '../components/MMCNavigation';
import { MMCFooter } from '../components/MMCFooter';
import {
  ArrowRight,
  BookOpen,
  ClipboardList,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Library,
  ListFilter,
  Search,
  PlayCircle,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';

type ResourceKind = 'all' | 'COURSE' | 'SERIES' | 'MISSIONARIES' | 'PROFESSIONALS' | 'CHURCHES' | 'AGENCIES' | 'FAMILIES';
type EpisodePdfStatus = 'available' | 'pending';

export function MMCAcademyPage() {
  const { language } = useLanguage();
  const [filter, setFilter] = useState<ResourceKind>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const tr = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  const emergenciesPlaylistUrl = 'https://youtube.com/playlist?list=PLD5DVsNerqA8&si=Qt-zrsByUX1-ubGp';
  const courseThumbnail = {
    ES: '/images/mmc-medicina-y-mision-es.png',
    PT: '/images/mmc-medicina-y-mision-pt.png',
    EN: '/images/mmc-medicina-y-mision-en.png',
  }[language];
  const emergenciesThumbnail = {
    ES: '/images/mmc-emergencias-campo-es.png',
    PT: '/images/mmc-emergencias-campo-pt.png',
    EN: '/images/mmc-emergencias-campo-en.png',
  }[language];

  const emergencyEpisodes: {
    code: string;
    episode: string;
    title: string;
    summary: string;
    flow: string[];
    highlights: string[];
    pdfStatus: EpisodePdfStatus;
    pdfUrl?: string;
  }[] = [
    {
      code: 'MMC-ACA-EMG-EP01',
      episode: tr('Episodio 1', 'Episódio 1', 'Episode 1'),
      title: tr('Cuando la ayuda está lejos', 'Quando a ajuda está longe', 'When help is far away'),
      summary: tr(
        'Guía práctica de repaso para reconocer gravedad, actuar con seguridad, pedir ayuda y decidir referencia o traslado en contextos remotos.',
        'Guia prática de revisão para reconhecer gravidade, agir com segurança, pedir ajuda e decidir encaminhamento ou traslado em contextos remotos.',
        'A practical review guide for recognizing severity, acting safely, requesting help, and deciding referral or transfer in remote contexts.'
      ),
      flow: [
        tr('Video', 'Vídeo', 'Video'),
        tr('Resumen', 'Resumo', 'Summary'),
        tr('Algoritmo', 'Algoritmo', 'Algorithm'),
        tr('Tarjeta de campo', 'Cartão de campo', 'Field card'),
        'PDF',
      ],
      highlights: [
        tr('Reconocer -> Estabilizar -> Decidir', 'Reconhecer -> Estabilizar -> Decidir', 'Recognize -> Stabilize -> Decide'),
        tr('Cinco preguntas ante una emergencia', 'Cinco perguntas diante de uma emergência', 'Five questions in an emergency'),
        tr('Tarjeta rápida de campo', 'Cartão rápido de campo', 'Quick field card'),
      ],
      pdfStatus: 'available',
      pdfUrl: '/resources/mmc-academia/emergencias-campo-misionero-ep01.pdf',
    },
  ];

  const paths = [
    {
      num: '01',
      title: tr('Comenzar desde lo fundamental', 'Começar pelo fundamental', 'Begin with the foundations'),
      body: tr(
        'Curso Fundacional 01: medicina, misión, salud, ciencia y ser humano.',
        'Curso Fundacional 01: medicina, missão, saúde, ciência e ser humano.',
        'Foundational Course 01: medicine, mission, health, science, and the human person.'
      ),
      to: '#curso-destacado',
    },
    {
      num: '02',
      title: tr('Prepararse para emergencias misioneras', 'Preparar-se para emergências missionárias', 'Prepare for mission-field emergencies'),
      body: tr(
        'Serie audiovisual práctica para situaciones donde la ayuda está lejos.',
        'Série audiovisual prática para situações em que a ajuda está longe.',
        'A practical audiovisual series for situations where help is far away.'
      ),
      to: '#series',
    },
    {
      num: '03',
      title: tr('Consultar PDFs y guías', 'Consultar PDFs e guias', 'Consult PDFs and guides'),
      body: tr(
        'Recursos descargables con estado, público, tema y limitaciones visibles.',
        'Recursos para download com estado, público, tema e limitações visíveis.',
        'Downloadable resources with visible status, audience, topic, and limitations.'
      ),
      to: '#biblioteca',
    },
    {
      num: '04',
      title: tr('Explorar áreas de formación', 'Explorar áreas de formação', 'Explore formation areas'),
      body: tr(
        'Mapa sobrio de temas actuales sin presentar como disponible lo que aún no existe.',
        'Mapa sóbrio de temas atuais sem apresentar como disponível o que ainda não existe.',
        'A sober map of current topics without presenting unavailable content as available.'
      ),
      to: '#areas',
    },
  ];

  const resources = [
    {
      kind: 'COURSE' as const,
      code: 'MMC-ACA-CUR-001',
      type: tr('Curso', 'Curso', 'Course'),
      title: tr('Curso Fundacional 01 - Medicina y Misión', 'Curso Fundacional 01 - Medicina e Missão', 'Foundational Course 01 - Medicine and Mission'),
      body: tr(
        'Estado BORRADOR. Español. 7 módulos y 21 lecciones confirmadas.',
        'Estado BORRADOR. Espanhol. 7 módulos e 21 lições confirmadas.',
        'BORRADOR status. Spanish. 7 modules and 21 confirmed lessons.'
      ),
      icon: BookOpen,
      categories: ['MISSIONARIES', 'PROFESSIONALS', 'CHURCHES', 'FAMILIES'],
      coverUrl: courseThumbnail,
      imageFit: 'cover',
      actionLabel: tr('Ver curso', 'Ver curso', 'View course'),
      to: '/academy/curso-01',
    },
    {
      kind: 'COURSE' as const,
      code: 'MMC-ACA-CUR-001-PDF-01',
      type: 'PDF',
      title: tr('Medicina y Misión - Episodio 01', 'Medicina e Missão - Episódio 01', 'Medicine and Mission - Episode 01'),
      body: tr(
        'Guía de estudio del Curso Fundacional 01 sobre antropología cristiana, salud, ciencia, dignidad humana e implicaciones para la práctica médica y misionera.',
        'Guia de estudo do Curso Fundacional 01 sobre antropologia cristã, saúde, ciência, dignidade humana e implicações para a prática médica e missionária.',
        'Study guide for Foundational Course 01 on Christian anthropology, health, science, human dignity, and implications for medical and missionary practice.'
      ),
      icon: FileText,
      categories: ['MISSIONARIES', 'PROFESSIONALS', 'CHURCHES', 'FAMILIES'],
      coverUrl: courseThumbnail,
      imageFit: 'cover',
      actionLabel: tr('Descargar PDF', 'Baixar PDF', 'Download PDF'),
      pdfUrl: '/resources/mmc-academia/medicina-y-mision-ep01.pdf',
    },
    {
      kind: 'SERIES' as const,
      code: 'MMC-ACA-SER-001',
      type: tr('Serie', 'Série', 'Series'),
      title: tr('Emergencias en el Campo Misionero', 'Emergências no Campo Missionário', 'Emergencies in the Mission Field'),
      body: tr(
        'Serie audiovisual en preparación progresiva.',
        'Série audiovisual em preparação progressiva.',
        'Audiovisual series in progressive preparation.'
      ),
      icon: PlayCircle,
      categories: ['MISSIONARIES', 'PROFESSIONALS', 'FAMILIES'],
      coverUrl: emergenciesThumbnail,
      imageFit: 'cover',
      actionLabel: tr('Abrir YouTube', 'Abrir YouTube', 'Open YouTube'),
      externalLink: emergenciesPlaylistUrl,
    },
    {
      kind: 'MISSIONARIES' as const,
      code: 'MMC-RES-PDF-001',
      type: 'PDF',
      title: tr('Donde no hay médico', 'Onde não há médico', 'Where There Is No Doctor'),
      body: tr(
        'Guía práctica de atención primaria y cuidado de salud para contextos rurales y de acceso limitado.',
        'Guia prático de atenção primária e cuidado de saúde para contextos rurais e de acesso limitado.',
        'Practical primary health care guide for rural and limited-access contexts.'
      ),
      icon: ClipboardList,
      categories: ['MISSIONARIES', 'FAMILIES', 'CHURCHES'],
      coverUrl: '/resources/donde-no-hay-doctor-cover.png',
      imageFit: 'contain',
      actionLabel: tr('Descargar PDF', 'Baixar PDF', 'Download PDF'),
      pdfUrl: '/resources/donde-no-hay-doctor.pdf',
    },
    {
      kind: 'PROFESSIONALS' as const,
      code: 'MMC-RES-EXT-001',
      type: tr('Recurso externo', 'Recurso externo', 'External resource'),
      title: 'iDoctus',
      body: tr(
        'Aplicación de referencia para médicos en español, con apoyo para consulta clínica y farmacológica.',
        'Aplicativo de referência para médicos em espanhol, com apoio para consulta clínica e farmacológica.',
        'Spanish-language reference app for physicians, supporting clinical and pharmacological consultation.'
      ),
      icon: Library,
      categories: ['PROFESSIONALS', 'MISSIONARIES'],
      coverUrl: '/resources/idoctus-logo.png',
      imageFit: 'contain',
      actionLabel: tr('Visitar recurso', 'Visitar recurso', 'Visit resource'),
      externalLink: 'https://idoctus.com/',
    },
    {
      kind: 'PROFESSIONALS' as const,
      code: 'MMC-RES-EXT-002',
      type: tr('Recurso externo', 'Recurso externo', 'External resource'),
      title: tr('MSD Manual Consumer Version', 'MSD Manual Consumer Version', 'MSD Manual Consumer Version'),
      body: tr(
        'Información médica clara, práctica y gratuita sobre enfermedades y tratamientos en lenguaje accesible.',
        'Informação médica clara, prática e gratuita sobre doenças e tratamentos em linguagem acessível.',
        'Clear, practical, free medical information about diseases and treatments in accessible language.'
      ),
      icon: FileText,
      categories: ['PROFESSIONALS', 'MISSIONARIES', 'FAMILIES'],
      coverUrl: '/resources/msd-logo.jpg',
      imageFit: 'contain',
      actionLabel: tr('Visitar recurso', 'Visitar recurso', 'Visit resource'),
      externalLink: 'https://www.msdmanuals.com/home',
    },
  ];

  const categoryLabel = (key: string) => ({
    MISSIONARIES: tr('Misionero', 'Missionário', 'Missionary'),
    CHURCHES: tr('Iglesia', 'Igreja', 'Church'),
    AGENCIES: tr('Agencia', 'Agência', 'Agency'),
    PROFESSIONALS: tr('Profesional de salud', 'Profissional de saúde', 'Health professional'),
    FAMILIES: tr('Familia', 'Família', 'Family'),
    COURSE: tr('Curso', 'Curso', 'Course'),
    SERIES: tr('Serie', 'Série', 'Series'),
  } as Record<string, string>)[key] ?? key;

  const visibleResources = resources.filter((resource) => {
    const matchesFilter =
      filter === 'all' ||
      resource.kind === filter ||
      resource.categories.includes(filter);
    const searchable = `${resource.code} ${resource.type} ${resource.title} ${resource.body} ${resource.categories.map(categoryLabel).join(' ')}`.toLowerCase();
    return matchesFilter && searchable.includes(searchQuery.toLowerCase());
  });

  const areas = [
    tr('Medicina y salud', 'Medicina e saúde', 'Medicine and health'),
    tr('Medicina transcultural y de campo', 'Medicina transcultural e de campo', 'Transcultural and field medicine'),
    tr('Emergencias misioneras', 'Emergências missionárias', 'Mission-field emergencies'),
    tr('Salud global', 'Saúde global', 'Global health'),
    tr('Bioética', 'Bioética', 'Bioethics'),
    tr('Ciencia, fe y cosmovisión', 'Ciência, fé e cosmovisão', 'Science, faith, and worldview'),
    tr('Telemedicina y salud digital', 'Telemedicina e saúde digital', 'Telemedicine and digital health'),
    tr('Inteligencia artificial y medicina', 'Inteligência artificial e medicina', 'Artificial intelligence and medicine'),
    tr('Seguridad, privacidad y OPSEC', 'Segurança, privacidade e OPSEC', 'Security, privacy, and OPSEC'),
    tr('Formación de profesionales y estudiantes', 'Formação de profissionais e estudantes', 'Formation for professionals and students'),
  ];

  return (
    <main className="mmc-academia-landing min-h-screen bg-[#fbfaf7] font-sans text-[#202020] flex flex-col selection:bg-[#d8433e] selection:text-white">
      <MMCNavigation />

      <section className="relative min-h-[760px] overflow-hidden bg-[#202020] pt-32 text-white">
        <img
          src="/images/mmc-academia-hero.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(32,32,32,.96),rgba(32,32,32,.72)_45%,rgba(32,32,32,.20))]" />
        <div className="relative z-10 mx-auto flex min-h-[640px] w-full max-w-[1180px] flex-col justify-center px-6 py-20">
          <p className="mb-5 text-[11px] font-black uppercase tracking-[.16em] text-[#f0b35b]">
            {tr('Ecosistema educativo de Missionary Medical Care', 'Ecossistema educativo da Missionary Medical Care', 'Educational ecosystem of Missionary Medical Care')}
          </p>
          <h1 className="max-w-4xl font-heading text-[clamp(4rem,8vw,8.5rem)] font-black leading-[.84] tracking-[-.07em] text-white">
            MMC Academia
          </h1>
          <p className="mt-8 max-w-2xl text-2xl font-bold leading-tight text-[#8ce5e7]">
            {tr('Formar para cuidar. Cuidar para servir.', 'Formar para cuidar. Cuidar para servir.', 'Train to care. Care to serve.')}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/82">
            {tr(
              'Una biblioteca educativa sobria y progresiva para cursos, series, videos, podcasts, artículos, PDFs y guías al servicio de misioneros, familias, iglesias, estudiantes y profesionales de salud.',
              'Uma biblioteca educativa sóbria e progressiva para cursos, séries, vídeos, podcasts, artigos, PDFs e guias a serviço de missionários, famílias, igrejas, estudantes e profissionais de saúde.',
              'A sober, progressive educational library for courses, series, videos, podcasts, articles, PDFs, and guides serving missionaries, families, churches, students, and health professionals.'
            )}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#empezar" className="inline-flex items-center justify-center gap-2 bg-[#d8433e] px-6 py-4 text-xs font-black uppercase tracking-[.12em] text-white transition hover:bg-[#b96743]">
              <GraduationCap size={18} />
              {tr('Comenzar a explorar', 'Começar a explorar', 'Start exploring')}
            </a>
            <a href="#biblioteca" className="inline-flex items-center justify-center gap-2 border border-white/60 px-6 py-4 text-xs font-black uppercase tracking-[.12em] text-white transition hover:bg-white hover:text-[#202020]">
              <Library size={18} />
              {tr('Ver materiales', 'Ver materiais', 'View materials')}
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#17323b] px-6 py-5 text-white">
        <div className="mx-auto flex w-[min(1180px,100%)] flex-wrap items-center gap-3 text-[11px] font-black uppercase tracking-[.12em] text-white/70">
          <span>{tr('Verdad', 'Verdade', 'Truth')}</span>
          <span>{'->'}</span>
          <span>{tr('Comprensión', 'Compreensão', 'Understanding')}</span>
          <span>{'->'}</span>
          <span>{tr('Competencia', 'Competência', 'Competence')}</span>
          <span>{'->'}</span>
          <span>{tr('Discernimiento', 'Discernimento', 'Discernment')}</span>
          <span>{'->'}</span>
          <span>{tr('Servicio', 'Serviço', 'Service')}</span>
        </div>
      </section>

      <section id="empezar" className="px-6 py-24">
        <div className="mx-auto w-[min(1180px,100%)]">
          <div className="max-w-3xl">
            <p className="mb-3 text-[11px] font-black uppercase tracking-[.16em] text-[#d8433e]">
              {tr('Ruta de entrada', 'Rota de entrada', 'Entry path')}
            </p>
            <h2 className="font-heading text-[clamp(2.8rem,5vw,5.8rem)] font-black leading-[.88] tracking-[-.055em] text-[#202020]">
              {tr('Por dónde empezar', 'Por onde começar', 'Start here')}
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[#565656]">
              {tr(
                'La biblioteca orienta sin abrumar: fundamentos, competencias prácticas, recursos descargables y áreas de formación diferenciadas.',
                'A biblioteca orienta sem sobrecarregar: fundamentos, competências práticas, recursos para download e áreas de formação diferenciadas.',
                'The library guides without overwhelming: foundations, practical competencies, downloadable resources, and distinct formation areas.'
              )}
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {paths.map((path) => (
              <a key={path.num} href={path.to} className="group flex min-h-[250px] flex-col border border-[#ded7cb] bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg">
                <span className="text-sm font-black text-[#d8433e]">{path.num}</span>
                <strong className="mt-12 block text-xl font-black leading-tight text-[#202020]">{path.title}</strong>
                <p className="mt-4 text-sm leading-6 text-[#646464]">{path.body}</p>
                <ArrowRight className="mt-auto text-[#287B78] transition group-hover:translate-x-1" size={18} />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="cursos" className="bg-[#f1f1ed] px-6 py-24">
        <div className="mx-auto w-[min(1180px,100%)]">
          <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
            <div>
              <p className="mb-3 text-[11px] font-black uppercase tracking-[.16em] text-[#d8433e]">
                {tr('Cursos', 'Cursos', 'Courses')}
              </p>
              <h2 className="font-heading text-[clamp(2.6rem,5vw,5rem)] font-black leading-[.9] tracking-[-.055em] text-[#202020]">
                {tr('Formación organizada por competencias', 'Formação organizada por competências', 'Formation organized by competencies')}
              </h2>
            </div>
            <p className="max-w-xl text-base leading-8 text-[#565656]">
              {tr(
                'Los cursos aparecen con estado documental, nivel, idioma y estructura confirmada. No se prometen certificados, fechas ni resultados no aprobados.',
                'Os cursos aparecem com estado documental, nível, idioma e estrutura confirmada. Não se prometem certificados, datas ou resultados não aprovados.',
                'Courses show documentary status, level, language, and confirmed structure. No certificates, dates, or unapproved outcomes are promised.'
              )}
            </p>
          </div>

          <article id="curso-destacado" className="mt-12 grid gap-8 bg-[#202020] p-8 text-white shadow-xl md:p-12 lg:grid-cols-[1fr_340px] lg:items-center">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[.14em] text-[#8ce5e7]">
                BORRADOR · ES · 7 {tr('módulos', 'módulos', 'modules')} · 21 {tr('lecciones', 'lições', 'lessons')}
              </p>
              <h3 className="mt-5 font-heading text-[clamp(2.4rem,4vw,4.7rem)] font-black leading-[.88] tracking-[-.055em] text-white">
                {tr('Curso Fundacional 01 - Medicina y Misión', 'Curso Fundacional 01 - Medicina e Missão', 'Foundational Course 01 - Medicine and Mission')}
              </h3>
              <p className="mt-5 text-xl font-bold text-[#8ce5e7]">
                {tr('Una visión cristiana de la salud, la ciencia y el ser humano', 'Uma visão cristã da saúde, da ciência e do ser humano', 'A Christian vision of health, science, and the human person')}
              </p>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/76">
                {tr(
                  'Base conceptual, teológica, ética, clínica y misionera para comprender la relación entre medicina, misión cristiana y cuidado responsable de misioneros.',
                  'Base conceitual, teológica, ética, clínica e missionária para compreender a relação entre medicina, missão cristã e cuidado responsável de missionários.',
                  'A conceptual, theological, ethical, clinical, and missional foundation for understanding the relationship between medicine, Christian mission, and responsible care for missionaries.'
                )}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link to="/academy/curso-01" className="inline-flex items-center justify-center gap-2 bg-[#d8433e] px-6 py-4 text-xs font-black uppercase tracking-[.12em] text-white transition hover:bg-[#b96743]">
                  <BookOpen size={17} />
                  {tr('Ver curso', 'Ver curso', 'View course')}
                </Link>
                <Link to="/academy/medicina-y-mision" className="inline-flex items-center justify-center gap-2 border border-white/40 px-6 py-4 text-xs font-black uppercase tracking-[.12em] text-white transition hover:bg-white hover:text-[#202020]">
                  {tr('Ver área', 'Ver área', 'View area')}
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
            <div className="border border-white/15 bg-white/5 p-5">
              <Stethoscope className="text-[#8ce5e7]" size={42} />
              <p className="mt-12 text-[11px] font-black uppercase tracking-[.14em] text-[#f0b35b]">
                {tr('Curso destacado actual', 'Curso em destaque atual', 'Current featured course')}
              </p>
              <p className="mt-3 text-sm leading-7 text-white/76">
                {tr(
                  'Contenido fundacional confirmado. Los demás recursos se incorporan de forma progresiva y revisada.',
                  'Conteúdo fundacional confirmado. Os demais recursos serão incorporados de forma progressiva e revisada.',
                  'Confirmed foundational content. Additional resources will be added progressively after review.'
                )}
              </p>
            </div>
          </article>
        </div>
      </section>

      <section id="series" className="px-6 py-24">
        <div className="mx-auto grid w-[min(1180px,100%)] gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div>
            <p className="mb-3 text-[11px] font-black uppercase tracking-[.16em] text-[#d8433e]">
              {tr('Series audiovisuales', 'Séries audiovisuais', 'Audiovisual series')}
            </p>
            <h2 className="font-heading text-[clamp(2.6rem,5vw,5.4rem)] font-black leading-[.88] tracking-[-.055em] text-[#202020]">
              {tr('Videos, playlists y podcasts', 'Vídeos, playlists e podcasts', 'Videos, playlists, and podcasts')}
            </h2>
          </div>
          <article className="bg-[#17323b] p-8 text-white md:p-10">
            <p className="text-[11px] font-black uppercase tracking-[.14em] text-[#f0b35b]">
              {tr('Serie actual', 'Série atual', 'Current series')}
            </p>
            <h3 className="mt-4 font-heading text-4xl font-black leading-none tracking-[-.04em] text-white">
              {tr('Emergencias en el Campo Misionero', 'Emergências no Campo Missionário', 'Emergencies in the Mission Field')}
            </h3>
            <p className="mt-4 text-lg font-bold text-[#8ce5e7]">
              {tr('Medicina práctica cuando la ayuda está lejos.', 'Medicina prática quando a ajuda está longe.', 'Practical medicine when help is far away.')}
            </p>
            <p className="mt-5 text-sm leading-7 text-white/76">
              {tr(
                'Espacio audiovisual para preparación, discernimiento, primeros pasos y criterios de derivación en contextos misioneros, sin reemplazar evaluación clínica ni responsabilidades locales.',
                'Espaço audiovisual para preparação, discernimento, primeiros passos e critérios de encaminhamento em contextos missionários, sem substituir avaliação clínica nem responsabilidades locais.',
                'An audiovisual space for preparation, discernment, first steps, and referral criteria in mission contexts, without replacing clinical evaluation or local responsibilities.'
              )}
            </p>
            <a
              href={emergenciesPlaylistUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 bg-white px-6 py-4 text-xs font-black uppercase tracking-[.12em] text-[#202020] transition hover:bg-[#f0b35b]"
            >
              <PlayCircle size={17} />
              {tr('Abrir YouTube', 'Abrir YouTube', 'Open YouTube')}
            </a>
          </article>

          <div className="lg:col-span-2">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="mb-2 text-[11px] font-black uppercase tracking-[.16em] text-[#287B78]">
                  {tr('Recursos por video', 'Recursos por vídeo', 'Video resources')}
                </p>
                <h3 className="font-heading text-[clamp(2rem,3.5vw,3.6rem)] font-black leading-none tracking-[-.045em] text-[#202020]">
                  {tr('PDFs asociados a cada episodio', 'PDFs associados a cada episódio', 'PDFs linked to each episode')}
                </h3>
              </div>
              <p className="max-w-md text-sm leading-6 text-[#646464]">
                {tr(
                  'Cada video puede recibir un PDF complementario con resumen, algoritmo, tarjeta rápida y limitaciones educativas visibles.',
                  'Cada vídeo pode receber um PDF complementar com resumo, algoritmo, cartão rápido e limitações educativas visíveis.',
                  'Each video can receive a companion PDF with summary, algorithm, quick card, and visible educational limitations.'
                )}
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {emergencyEpisodes.map((episode) => {
                const pdfAvailable = episode.pdfStatus === 'available' && Boolean(episode.pdfUrl);
                return (
                  <article key={episode.code} className="grid min-h-[360px] gap-6 border border-[#ded7cb] bg-white p-6 md:grid-cols-[150px_1fr]">
                    <div className="flex flex-col justify-between bg-[#f1f1ed] p-5">
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-[.14em] text-[#d8433e]">{episode.episode}</p>
                        <p className="mt-3 break-words text-sm font-black text-[#202020]">{episode.code}</p>
                      </div>
                      <FileText className="text-[#287B78]" size={34} aria-hidden="true" />
                    </div>

                    <div className="flex min-w-0 flex-col">
                      <strong className="block break-words text-2xl font-black leading-none tracking-[-.03em] text-[#202020]">
                        {episode.title}
                      </strong>
                      <p className="mt-4 text-sm leading-6 text-[#646464]">{episode.summary}</p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {episode.flow.map((step) => (
                          <span key={step} className="bg-[#17323b] px-3 py-2 text-[10px] font-black uppercase tracking-[.08em] text-white">
                            {step}
                          </span>
                        ))}
                      </div>

                      <ul className="mt-5 space-y-2">
                        {episode.highlights.map((highlight) => (
                          <li key={highlight} className="flex gap-2 text-sm font-bold leading-5 text-[#202020]">
                            <ShieldCheck className="mt-[1px] shrink-0 text-[#287B78]" size={16} aria-hidden="true" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>

                      {pdfAvailable ? (
                        <a
                          href={episode.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-auto inline-flex w-max items-center gap-2 pt-7 text-[11px] font-black uppercase tracking-[.12em] text-[#287B78] hover:text-[#d8433e]"
                        >
                          <Download size={17} />
                          {tr('Descargar PDF', 'Baixar PDF', 'Download PDF')}
                        </a>
                      ) : (
                        <span className="mt-auto inline-flex w-max items-center gap-2 pt-7 text-[11px] font-black uppercase tracking-[.12em] text-[#8a6d3b]">
                          <FileText size={17} />
                          {tr('PDF en preparación', 'PDF em preparação', 'PDF in preparation')}
                        </span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="biblioteca" className="bg-[#f1f1ed] px-6 py-24">
        <div className="mx-auto w-[min(1180px,100%)]">
          <div className="max-w-3xl">
            <p className="mb-3 text-[11px] font-black uppercase tracking-[.16em] text-[#d8433e]">
              {tr('Biblioteca', 'Biblioteca', 'Library')}
            </p>
            <h2 className="font-heading text-[clamp(2.6rem,5vw,5.4rem)] font-black leading-[.88] tracking-[-.055em] text-[#202020]">
              {tr('Materiales con trazabilidad', 'Materiais com rastreabilidade', 'Traceable materials')}
            </h2>
            <p className="mt-6 text-base leading-8 text-[#565656]">
              {tr(
                'Cada recurso debe registrar identificación, tipo, público, idioma, autor u organización, estado, uso permitido y limitaciones.',
                'Cada recurso deve registrar identificação, tipo, público, idioma, autor ou organização, estado, uso permitido e limitações.',
                'Each resource should record identification, type, audience, language, author or organization, status, permitted use, and limitations.'
              )}
            </p>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-[1fr_320px] lg:items-center">
            <div className="flex flex-wrap items-center gap-2">
              <ListFilter size={18} className="mr-2 text-[#287B78]" />
            {[
              ['all', tr('Todo', 'Tudo', 'All')],
              ['COURSE', tr('Cursos', 'Cursos', 'Courses')],
              ['SERIES', tr('Series', 'Séries', 'Series')],
              ['MISSIONARIES', tr('Misioneros', 'Missionários', 'Missionaries')],
              ['PROFESSIONALS', tr('Profesionales', 'Profissionais', 'Professionals')],
              ['CHURCHES', tr('Iglesias', 'Igrejas', 'Churches')],
              ['FAMILIES', tr('Familias', 'Famílias', 'Families')],
            ].map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setFilter(value as ResourceKind)}
                className={`px-4 py-2 text-[11px] font-black uppercase tracking-[.1em] transition ${
                  filter === value ? 'bg-[#287B78] text-white' : 'bg-white text-[#565656] hover:bg-[#202020] hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
            </div>
            <label className="flex items-center gap-3 border border-[#ded7cb] bg-white px-4 py-3">
              <Search size={18} className="text-[#287B78]" aria-hidden="true" />
              <input
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder={tr('Buscar recurso...', 'Buscar recurso...', 'Search resource...')}
                className="w-full bg-transparent text-sm outline-none"
              />
            </label>
          </div>

          <div className="mt-8 flex items-baseline gap-4">
            <span className="text-sm font-black text-[#d8433e]">0{visibleResources.length}</span>
            <h3 className="font-heading text-[clamp(2rem,3.5vw,3.6rem)] font-black leading-none tracking-[-.045em] text-[#202020]">
              {tr('Recursos seleccionados', 'Recursos selecionados', 'Selected resources')}
            </h3>
          </div>

          {visibleResources.length ? (
            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {visibleResources.map((resource, index) => {
              const Icon = resource.icon;
              return (
                <article key={resource.code} className="flex min-h-[460px] min-w-0 flex-col overflow-hidden border border-[#ded7cb] bg-white">
                  <div className="grid aspect-video place-items-center border-b border-[#ded7cb] bg-white p-0">
                    {'coverUrl' in resource && resource.coverUrl ? (
                      <img
                        src={resource.coverUrl}
                        alt={resource.title}
                        className={`h-full w-full ${resource.imageFit === 'contain' ? 'object-contain p-8' : 'object-cover'}`}
                      />
                    ) : (
                      <Icon className="text-[#287B78]" size={42} />
                    )}
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col p-7">
                    <p className="text-[10px] font-black uppercase tracking-[.14em] text-[#d8433e]">
                      0{index + 1} · {resource.type}
                    </p>
                    <h3 className="mt-2 text-sm font-black text-[#202020]">{resource.code}</h3>
                    <strong className="mt-5 block break-words text-[1.65rem] font-black leading-[.95] tracking-[-.03em] text-[#202020]">{resource.title}</strong>
                    <p className="mt-4 text-sm leading-6 text-[#646464]">{resource.body}</p>
                    <p className="mt-5 break-words text-[10px] font-black uppercase tracking-[.08em] text-[#287B78]">
                      {resource.categories.map(categoryLabel).join(' / ')}
                    </p>
                    {'pdfUrl' in resource && resource.pdfUrl ? (
                      <a href={resource.pdfUrl} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-2 pt-7 text-[11px] font-black uppercase tracking-[.12em] text-[#287B78] hover:text-[#d8433e]">
                        <Download size={17} />
                        {resource.actionLabel}
                      </a>
                    ) : 'externalLink' in resource && resource.externalLink ? (
                      <a href={resource.externalLink} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-2 pt-7 text-[11px] font-black uppercase tracking-[.12em] text-[#287B78] hover:text-[#d8433e]">
                        <ExternalLink size={17} />
                        {resource.actionLabel}
                      </a>
                    ) : 'to' in resource && resource.to ? (
                      <Link to={resource.to} className="mt-auto inline-flex items-center gap-2 pt-7 text-[11px] font-black uppercase tracking-[.12em] text-[#287B78] hover:text-[#d8433e]">
                        <ArrowRight size={17} />
                        {resource.actionLabel}
                      </Link>
                    ) : null}
                  </div>
                </article>
              );
            })}
            </div>
          ) : (
            <div className="mt-8 border border-[#ded7cb] bg-white p-12 text-center">
              <BookOpen className="mx-auto text-[#d8433e]" size={34} />
              <p className="mt-4 text-sm font-bold text-[#565656]">
                {tr('No encontramos recursos con estos criterios.', 'Não encontramos recursos com estes critérios.', 'No resources match these criteria.')}
              </p>
            </div>
          )}
        </div>
      </section>

      <section id="areas" className="px-6 py-24">
        <div className="mx-auto w-[min(1180px,100%)]">
          <div className="max-w-3xl">
            <p className="mb-3 text-[11px] font-black uppercase tracking-[.16em] text-[#d8433e]">
              {tr('Áreas de formación', 'Áreas de formação', 'Formation areas')}
            </p>
            <h2 className="font-heading text-[clamp(2.6rem,5vw,5.4rem)] font-black leading-[.88] tracking-[-.055em] text-[#202020]">
              {tr('Mapa académico inicial', 'Mapa acadêmico inicial', 'Initial academic map')}
            </h2>
            <p className="mt-6 text-base leading-8 text-[#565656]">
              {tr(
                'Las áreas muestran dirección curricular. La disponibilidad real dependerá de materiales revisados y aprobados.',
                'As áreas mostram direção curricular. A disponibilidade real dependerá de materiais revisados e aprovados.',
                'The areas show curricular direction. Real availability will depend on reviewed and approved materials.'
              )}
            </p>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {areas.map((area) => (
              <div key={area} className="min-h-[112px] border-l-4 border-[#287B78] bg-white p-5 text-sm font-black leading-tight text-[#202020] shadow-sm">
                {area}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#d8433e] px-6 py-20 text-white">
        <div className="mx-auto grid w-[min(1180px,100%)] gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div>
            <ShieldCheck size={38} />
            <p className="mt-4 text-[11px] font-black uppercase tracking-[.16em] text-white/82">
              {tr('Actualizaciones', 'Atualizações', 'Updates')}
            </p>
            <h2 className="mt-3 font-heading text-[clamp(2.4rem,5vw,5rem)] font-black leading-[.88] tracking-[-.055em] text-white">
              {tr('Crecimiento progresivo y responsable', 'Crescimento progressivo e responsável', 'Progressive and responsible growth')}
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-white/88">
            {tr(
              'Nuevos cursos, series y materiales serán incorporados gradualmente. La página evita prometer cantidades, profesores, certificados o fechas que aún no estén confirmados.',
              'Novos cursos, séries e materiais serão incorporados gradualmente. A página evita prometer quantidades, professores, certificados ou datas que ainda não estejam confirmados.',
              'New courses, series, and materials will be incorporated gradually. The page avoids promising quantities, teachers, certificates, or dates that are not yet confirmed.'
            )}
          </p>
        </div>
      </section>

      <MMCFooter />
    </main>
  );
}
