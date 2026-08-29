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
  Library,
  ListFilter,
  Search,
} from 'lucide-react';

type ResourceKind = 'all' | 'COURSE' | 'MISSIONARIES' | 'PROFESSIONALS' | 'CHURCHES' | 'AGENCIES' | 'FAMILIES';

export function MMCAcademyPage() {
  const { language } = useLanguage();
  const [filter, setFilter] = useState<ResourceKind>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const tr = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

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

  const resources = [
    {
      kind: 'COURSE' as const,
      code: 'MMC-ACA-CUR-001',
      type: tr('Curso', 'Curso', 'Course'),
      title: tr('Curso Fundacional 01 - Medicina y Misión', 'Curso Fundacional 01 - Medicina e Missão', 'Foundational Course 01 - Medicine and Mission'),
      body: tr(
        'Base inicial para comprender medicina, misión, salud, ciencia y ser humano.',
        'Base inicial para compreender medicina, missão, saúde, ciência e ser humano.',
        'Initial foundation for understanding medicine, mission, health, science, and the human person.'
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
      code: 'MMC-ACA-CUR-002',
      type: tr('Curso', 'Curso', 'Course'),
      title: tr('Emergencias en el Campo Misionero', 'Emergências no Campo Missionário', 'Mission Field Emergencies'),
      body: tr(
        'Videos y PDFs breves para preparar primeros pasos seguros cuando la ayuda está lejos.',
        'Vídeos e PDFs breves para preparar primeiros passos seguros quando a ajuda está longe.',
        'Short videos and PDFs for safe first steps when help is far away.'
      ),
      icon: BookOpen,
      categories: ['MISSIONARIES', 'PROFESSIONALS', 'FAMILIES'],
      coverUrl: emergenciesThumbnail,
      imageFit: 'cover',
      actionLabel: tr('Ver curso', 'Ver curso', 'View course'),
      to: '/academy/emergencias-campo-misionero',
    },
    {
      kind: 'MISSIONARIES' as const,
      code: 'MMC-RES-PDF-001',
      type: 'PDF',
      title: tr('Donde no hay médico', 'Onde não há médico', 'Where There Is No Doctor'),
      body: tr(
        'Guía práctica de atención primaria para contextos rurales y de acceso limitado.',
        'Guia prática de atenção primária para contextos rurais e de acesso limitado.',
        'Practical primary care guide for rural and limited-access contexts.'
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
        'Aplicación de referencia para consulta clínica y farmacológica.',
        'Aplicativo de referência para consulta clínica e farmacológica.',
        'Reference app for clinical and pharmacological consultation.'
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
      title: 'MSD Manual Consumer Version',
      body: tr(
        'Información médica clara sobre enfermedades y tratamientos en lenguaje accesible.',
        'Informação médica clara sobre doenças e tratamentos em linguagem acessível.',
        'Clear medical information about diseases and treatments in accessible language.'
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
  } as Record<string, string>)[key] ?? key;

  const visibleResources = resources.filter((resource) => {
    const matchesFilter =
      filter === 'all' ||
      resource.kind === filter ||
      resource.categories.includes(filter);
    const searchable = `${resource.code} ${resource.type} ${resource.title} ${resource.body} ${resource.categories.map(categoryLabel).join(' ')}`.toLowerCase();
    return matchesFilter && searchable.includes(searchQuery.toLowerCase());
  });

  return (
    <main className="mmc-academia-landing flex min-h-screen flex-col bg-[#fbfaf7] font-sans text-[#202020] selection:bg-[#d8433e] selection:text-white">
      <MMCNavigation />

      <section className="relative min-h-[520px] overflow-hidden bg-[#202020] pt-28 text-white">
        <img
          src="/images/mmc-academia-hero.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(32,32,32,.96),rgba(32,32,32,.72)_52%,rgba(32,32,32,.20))]" />
        <div className="relative z-10 mx-auto flex min-h-[410px] w-full max-w-[1180px] flex-col justify-center px-6 py-14">
          <p className="mb-4 text-[11px] font-black uppercase tracking-[.16em] text-[#f0b35b]">
            {tr('Formación y recursos', 'Formação e recursos', 'Training and resources')}
          </p>
          <h1 className="max-w-4xl font-heading text-[clamp(3.3rem,7vw,7.2rem)] font-black leading-[.86] tracking-[-.06em] text-white">
            MMC Academia
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-7 text-white/84">
            {tr(
              'Cursos y materiales prácticos para cuidar mejor en contextos misioneros.',
              'Cursos e materiais práticos para cuidar melhor em contextos missionários.',
              'Courses and practical materials for better care in mission contexts.'
            )}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href="#biblioteca" className="inline-flex items-center justify-center gap-2 bg-[#d8433e] px-6 py-4 text-xs font-black uppercase tracking-[.12em] text-white transition hover:bg-[#b96743]">
              <Search size={18} />
              {tr('Buscar contenido', 'Buscar conteúdo', 'Search content')}
            </a>
            <a href="#biblioteca" className="inline-flex items-center justify-center gap-2 border border-white/60 px-6 py-4 text-xs font-black uppercase tracking-[.12em] text-white transition hover:bg-white hover:text-[#202020]">
              <BookOpen size={18} />
              {tr('Ver cursos', 'Ver cursos', 'View courses')}
            </a>
          </div>
        </div>
      </section>

      <section id="biblioteca" className="bg-[#f1f1ed] px-6 py-16">
        <div className="mx-auto w-[min(1180px,100%)]">
          <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
            <div>
              <p className="mb-3 text-[11px] font-black uppercase tracking-[.16em] text-[#d8433e]">
                {tr('Biblioteca', 'Biblioteca', 'Library')}
              </p>
              <h2 className="font-heading text-[clamp(2.4rem,4vw,4.6rem)] font-black leading-[.9] tracking-[-.05em] text-[#202020]">
                {tr('Encontrar rápido', 'Encontrar rápido', 'Find it fast')}
              </h2>
            </div>
            <label className="flex items-center gap-3 border border-[#ded7cb] bg-white px-4 py-4">
              <Search size={18} className="text-[#287B78]" aria-hidden="true" />
              <input
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder={tr('Buscar curso, guía o recurso...', 'Buscar curso, guia ou recurso...', 'Search course, guide, or resource...')}
                className="w-full bg-transparent text-sm outline-none"
              />
            </label>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <ListFilter size={18} className="mr-2 text-[#287B78]" />
            {[
              ['all', tr('Todo', 'Tudo', 'All')],
              ['COURSE', tr('Cursos', 'Cursos', 'Courses')],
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

          {visibleResources.length ? (
            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {visibleResources.map((resource) => {
                const Icon = resource.icon;
                return (
                  <article key={resource.code} className="flex min-h-[390px] min-w-0 flex-col overflow-hidden border border-[#ded7cb] bg-white">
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
                    <div className="flex min-w-0 flex-1 flex-col p-6">
                      <p className="text-[10px] font-black uppercase tracking-[.14em] text-[#d8433e]">
                        {resource.type}
                      </p>
                      <strong className="mt-4 block break-words text-[1.45rem] font-black leading-[.98] tracking-[-.03em] text-[#202020]">{resource.title}</strong>
                      <p className="mt-4 text-sm leading-6 text-[#646464]">{resource.body}</p>
                      {'pdfUrl' in resource && resource.pdfUrl ? (
                        <a href={resource.pdfUrl} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-2 pt-6 text-[11px] font-black uppercase tracking-[.12em] text-[#287B78] hover:text-[#d8433e]">
                          <Download size={17} />
                          {resource.actionLabel}
                        </a>
                      ) : 'externalLink' in resource && resource.externalLink ? (
                        <a href={resource.externalLink} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-2 pt-6 text-[11px] font-black uppercase tracking-[.12em] text-[#287B78] hover:text-[#d8433e]">
                          <ExternalLink size={17} />
                          {resource.actionLabel}
                        </a>
                      ) : 'to' in resource && resource.to ? (
                        <Link to={resource.to} className="mt-auto inline-flex items-center gap-2 pt-6 text-[11px] font-black uppercase tracking-[.12em] text-[#287B78] hover:text-[#d8433e]">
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
      <MMCFooter />
    </main>
  );
}
