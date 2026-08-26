import { useState } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { GCNNavigation } from '../components/GCNNavigation';
import { BookOpen, FileText, ClipboardList, Search, Download, ExternalLink, Youtube, Play, Sparkles } from 'lucide-react';
import { GCNFooter } from '../components/GCNFooter';

export function ResourcesPage() {
  const { t, language } = useLanguage();
  const [isPlayingPlaylist, setIsPlayingPlaylist] = useState(false);

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  const localizedThumbnails: Record<string, string> = {
    ES: '/images/mmc_playlist_thumb_es.jpg',
    PT: '/images/mmc_playlist_thumb_pt.jpg',
    EN: '/images/mmc_playlist_thumb_en.jpg',
  };

  const currentThumbnail = localizedThumbnails[language] || localizedThumbnails.ES;

  const [activeFilter, setActiveFilter] = useState<'ALL' | 'MISSIONARIES' | 'CHURCHES' | 'AGENCIES' | 'PROFESSIONALS' | 'FAMILIES'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const resources = [
    {
      id: 1,
      icon: ClipboardList,
      title: t('gcn.resources.item1.title'),
      desc: t('gcn.resources.item1.desc'),
      categories: ['MISSIONARIES'],
      pdfUrl: '/resources/donde-no-hay-doctor.pdf',
      coverUrl: '/resources/donde-no-hay-doctor-cover.png'
    },
    {
      id: 2,
      icon: BookOpen,
      title: t('gcn.resources.item2.title'),
      desc: t('gcn.resources.item2.desc'),
      categories: ['PROFESSIONALS', 'MISSIONARIES'],
      externalLink: 'https://idoctus.com/',
      coverUrl: '/resources/idoctus-logo.png'
    },
    {
      id: 4,
      icon: FileText,
      title: t('gcn.resources.item4.title'),
      desc: t('gcn.resources.item4.desc'),
      categories: ['PROFESSIONALS', 'MISSIONARIES'],
      externalLink: 'https://www.msdmanuals.com/home',
      coverUrl: '/resources/msd-logo.jpg'
    }
  ];

  const filteredResources = resources.filter(res => {
    const matchesFilter = activeFilter === 'ALL' || res.categories.includes(activeFilter);
    const matchesSearch = res.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      res.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-light-gray font-sans selection:bg-inst-blue selection:text-white flex flex-col">
      {/* Resources Banner */}
      <div className="max-w-4xl mx-auto px-6 pt-32 -mb-20">
        <div className="rounded-md overflow-hidden border border-slate-200 shadow-sm aspect-[21/8]">
          <img
            src="/images/site (6).png"
            alt="Recursos e Publicações MMC"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      <GCNNavigation />

      {/* Hero Section - Compact Height */}
      <section className="pt-32 pb-12 md:pt-36 md:pb-14 bg-charcoal text-white px-6 md:px-12 relative overflow-hidden flex items-center justify-center border-b border-white/10">
        <div 
          className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
          style={{ 
            backgroundImage: "url('/world-map.svg')", 
            backgroundSize: 'cover', 
            backgroundPosition: 'center', 
            backgroundRepeat: 'no-repeat',
            filter: 'invert(1) brightness(2)'
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-charcoal z-0 opacity-80 pointer-events-none"></div>

        <div className="w-full max-w-5xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading tracking-tight leading-[1.2] mb-6">
              {t('gcn.resources.title.header')}
            </h1>
            <p className="text-xl md:text-2xl font-light text-gray-300 max-w-3xl mx-auto leading-relaxed">
              {t('gcn.resources.subtitle.header')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECCIÓN ESPECIAL DESTACADA: MEDICINA Y MISIÓN CON THUMBNAILS POR IDIOMA */}
      <section className="py-12 px-6 md:px-12 bg-black text-white border-b border-white/10 shadow-lg">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Información de la Playlist */}
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-mustard/20 border border-mustard/40 rounded-full text-mustard text-xs font-bold uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                {getTranslation('SERIE AUDIOVISUAL MMC', 'SÉRIE AUDIOVISUAL MMC', 'MMC AUDIOVISUAL SERIES')}
              </div>

              <h2 className="text-3xl md:text-4xl font-heading text-white font-bold leading-tight">
                {getTranslation('MEDICINA Y MISIÓN', 'MEDICINA E MISSÃO', 'MEDICINE & MISSION')}
              </h2>

              <p className="text-gray-300 font-light text-sm md:text-base leading-relaxed">
                {getTranslation(
                  'Serie de capacitaciones, testimonios y reflexiones sobre el cuidado integral de la salud, medicina transcultural y telesalud al servicio de los enviados.',
                  'Série de capacitações, testemunhos e reflexões sobre o cuidado integral da saúde, medicina transcultural e telessaúde ao serviço dos enviados.',
                  'A series of trainings, testimonies, and reflections on comprehensive health care, cross-cultural medicine, and telehealth serving workers in the field.'
                )}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href="https://youtube.com/playlist?list=PLW5K2DQoyeEU&si=noakGKyypGVpzPQq"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-6 py-3 bg-[#FF0000] hover:bg-[#CC0000] text-white font-bold text-xs uppercase tracking-widest rounded-sm transition-all shadow-md"
                >
                  <Youtube className="w-5 h-5" />
                  {getTranslation('VER LISTA EN YOUTUBE', 'VER PLAYLIST NO YOUTUBE', 'WATCH PLAYLIST ON YOUTUBE')}
                </a>
              </div>
            </div>

            {/* Reproductor de YouTube o Thumbnail Personalizada Multilingüe */}
            <div className="lg:col-span-7">
              <div className="relative aspect-video rounded-sm overflow-hidden border border-white/20 shadow-2xl bg-charcoal group">
                {!isPlayingPlaylist ? (
                  <div 
                    onClick={() => setIsPlayingPlaylist(true)}
                    className="relative w-full h-full cursor-pointer overflow-hidden"
                  >
                    {/* Thumbnail por Idioma (ES / PT / EN) */}
                    <img 
                      src={currentThumbnail} 
                      alt="Medicina y Misión Thumbnail" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                    
                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors flex flex-col items-center justify-center gap-3">
                      <div className="w-16 h-16 md:w-20 md:h-20 bg-[#FF0000] text-white rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                        <Play className="w-8 h-8 md:w-10 md:h-10 fill-current ml-1" />
                      </div>
                      <span className="text-white text-xs font-bold uppercase tracking-widest bg-black/60 px-3 py-1 rounded-full border border-white/20">
                        {getTranslation('REPRODUCIR SERIE', 'REPRODUZIR SÉRIE', 'PLAY SERIES')}
                      </span>
                    </div>
                  </div>
                ) : (
                  <iframe
                    src="https://www.youtube.com/embed/videoseries?list=PLW5K2DQoyeEU&autoplay=1"
                    title="Playlist Medicina y Misión - Missionary Medical Care"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="w-full h-full border-0"
                  ></iframe>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Interactive Toolbar: Filter Tabs + Search bar */}
      <section className="py-8 px-6 md:px-12 bg-white border-b border-gray-150 sticky top-0 z-30 shadow-xs">
        <div className="w-full max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Tabs */}
          <div className="flex flex-wrap gap-2 justify-center">
            {[
              { key: 'ALL', label: t('gcn.resources.filter.all') },
              { key: 'MISSIONARIES', label: t('gcn.resources.filter.missionaries') },
              { key: 'CHURCHES', label: t('gcn.resources.filter.churches') },
              { key: 'AGENCIES', label: t('gcn.resources.filter.agencies') },
              { key: 'PROFESSIONALS', label: t('gcn.resources.filter.professionals') },
              { key: 'FAMILIES', label: t('gcn.resources.filter.families') }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveFilter(tab.key as any)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-300 rounded-sm border ${
                  activeFilter === tab.key 
                    ? 'bg-inst-blue border-inst-blue text-white shadow-xs' 
                    : 'bg-white border-gray-200 text-gray-600 hover:border-gray-400'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder={t('gcn.resources.search')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-sm text-sm focus:outline-hidden focus:border-inst-blue focus:ring-1 focus:ring-[#48C3B4] transition-all bg-[#FAFAFA]"
            />
          </div>
        </div>
      </section>

      {/* Grid of resources */}
      <section className="py-16 px-6 md:px-12 bg-[#F9F8F6] flex-grow">
        <div className="w-full max-w-5xl mx-auto">
          {filteredResources.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredResources.map((res, idx) => (
                <motion.div
                  key={res.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="bg-white border border-gray-150 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col rounded-sm overflow-hidden h-full"
                >
                  {res.coverUrl && (
                    <div className="w-full aspect-[4/3] bg-white border-b border-gray-150 relative flex items-center justify-center p-6">
                      <img src={res.coverUrl} alt={res.title} className="w-full h-full object-contain" />
                    </div>
                  )}
                  <div className="p-8 flex flex-col gap-4 flex-grow">
                    {!res.coverUrl && (
                      <div className="w-12 h-12 bg-inst-blue/10 flex items-center justify-center rounded-full text-inst-blue shrink-0">
                        <res.icon className="w-6 h-6" strokeWidth={1.5} />
                      </div>
                    )}
                    <h3 className="text-xl font-heading text-[#1A1A1A] font-semibold">{res.title}</h3>
                    <p className="text-gray-600 font-light text-base leading-relaxed">{res.desc}</p>
                    
                    {/* Category badges */}
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {res.categories.map(cat => {
                        let label = cat;
                        if (cat === 'MISSIONARIES') label = getTranslation('Misionero', 'Missionário', 'Missionary');
                        if (cat === 'CHURCHES') label = getTranslation('Iglesia', 'Igreja', 'Church');
                        if (cat === 'AGENCIES') label = getTranslation('Agencia', 'Agência', 'Agency');
                        if (cat === 'PROFESSIONALS') label = getTranslation('Profesional', 'Profissional', 'Professional');
                        if (cat === 'FAMILIES') label = getTranslation('Familia', 'Família', 'Family');
                        
                        return (
                          <span key={cat} className="px-2.5 py-0.5 bg-gray-150 text-[10px] text-gray-500 font-semibold tracking-wider uppercase rounded-sm">
                            {label}
                          </span>
                        );
                      })}
                    </div>

                    {(res as any).pdfUrl ? (
                      <a 
                        href={(res as any).pdfUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="mt-auto pt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-inst-blue hover:text-inst-blue transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        {getTranslation('Descargar PDF', 'Baixar PDF', 'Download PDF')}
                      </a>
                    ) : (res as any).externalLink ? (
                      <a 
                        href={(res as any).externalLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="mt-auto pt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-inst-blue hover:text-blue-700 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        {getTranslation('Visitar Sitio Web', 'Visitar Site', 'Visit Website')}
                      </a>
                    ) : (
                      <div className="mt-auto pt-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
                        {getTranslation('Próximamente disponible', 'Em breve disponível', 'Coming soon')}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white border border-gray-150 rounded-sm">
              <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 font-medium mb-2">{getTranslation('Estamos preparando nuevos recursos para el campo.', 'Estamos preparando novos recursos para o campo.', 'We are preparing new resources for the field.')}</p>
              <p className="text-gray-400 text-sm">{getTranslation('Vuelve pronto o contáctanos para recibir orientación.', 'Volte em breve ou entre em contato para receber orientação.', 'Come back soon or contact us for guidance.')}</p>
            </div>
          )}
        </div>
      </section>

      <GCNFooter />
    </main>
  );
}
