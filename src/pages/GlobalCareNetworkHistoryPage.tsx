import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { GCNNavigation } from '../components/GCNNavigation';
import { GCNFooter } from '../components/GCNFooter';

export function GlobalCareNetworkHistoryPage() {
  const { language } = useLanguage();

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  const timeline = [
    {
      year: '2011',
      title: getTranslation('Un comienzo sencillo.', 'Um começo simples.', 'A simple beginning.'),
      desc: getTranslation(
        'El trabajo misionero y médico comenzó en Bolivia, marcado por el servicio directo y el contacto con comunidades locales.',
        'O trabalho missionário e médico começou na Bolívia, marcado pelo serviço direto e o contato com comunidades locais.',
        'Missionary and medical work began in Bolivia, marked by direct service and contact with local communities.'
      ),
    },
    {
      year: '2011–2022',
      title: getTranslation('Años de servicio directo.', 'Anos de serviço direto.', 'Years of direct service.'),
      desc: getTranslation(
        'Atención médica en comunidades rurales, apoyo a equipos misioneros y acompañamiento en situaciones de salud complejas.',
        'Atendimento médico em comunidades ruraiss, apoio a equipes missionárias e acompanhamento em situações de saúde complexas.',
        'Medical care in rural communities, support for missionary teams, and accompaniment in complex health situations.'
      ),
    },
    {
      year: '2023',
      title: getTranslation('Una identidad que toma forma.', 'Uma identidade que ganha forma.', 'An identity taking shape.'),
      desc: getTranslation(
        'La experiencia acumulada comienza a consolidarse bajo la identidad de Missionary Medical Care.',
        'A experiência acumulada começa a se consolidar sob a identidade da Missionary Medical Care.',
        'The accumulated experience begins to consolidate under the identity of Missionary Medical Care.'
      ),
    },
    {
      year: '2024–2026',
      title: getTranslation('Una visión que se amplía.', 'Uma visão que se amplia.', 'An expanding vision.'),
      desc: getTranslation(
        'La experiencia adquirida durante años de servicio comienza a transformarse en una estructura internacional.',
        'A experiência adquirida durante anos de serviço começa a se transformar em uma estrutura internacional.',
        'The experience gained during years of service begins to transform into an international structure.'
      ),
    },
    {
      year: 'HOY',
      title: getTranslation('Una red en construcción.', 'Uma rede em construção.', 'A network under construction.'),
      desc: getTranslation(
        'MMC continúa desarrollando su identidad, estructura y capacidad institucional para conectar necesidades de campo con profesionales y recursos.',
        'A MMC continua desenvolvendo sua identidade, estrutura e capacidade institucional para conectar necessidades de campo com profissionais e recursos.',
        'MMC continues to develop its identity, structure, and institutional capacity to connect field needs with professionals and resources.'
      ),
    }
  ];

  return (
    <main className="min-h-screen bg-light-gray font-sans selection:bg-inst-blue selection:text-white flex flex-col">
      {/* History Banner */}
      <div className="max-w-4xl mx-auto px-6 pt-32 -mb-20">
        <div className="rounded-md overflow-hidden border border-slate-200 shadow-sm aspect-[21/8]">
          <img
            src="/images/site (7).jpg"
            alt="História da Rede e Evolução MMC"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      <GCNNavigation />

      {/* Hero Section - Compact Height */}
      <section className="pt-32 pb-12 md:pt-36 md:pb-16 px-6 md:px-12 bg-charcoal text-white text-center border-b border-white/10">
        <div className="w-full max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="space-y-4"
          >
            <span className="text-inst-blue uppercase tracking-[0.2em] text-xs font-bold block">
              {getTranslation('NUESTRA HISTORIA', 'NOSSA HISTÓRIA', 'OUR HISTORY')}
            </span>
            <h1 className="text-3xl md:text-5xl font-heading text-white tracking-tight">
              {getTranslation('Una historia que comenzó con servicio', 'Uma história que começou com serviço', 'A history that began with service')}
            </h1>
            <p className="text-base md:text-lg font-light text-gray-300 max-w-2xl mx-auto leading-relaxed pt-1">
              {getTranslation(
                'De la medicina directa en el campo a una red internacional dedicada a cuidar a quienes fueron enviados.',
                'Da medicina direta no campo a uma rede internacional dedicada a cuidar de quem foi enviado.',
                'From direct field medicine to an international network dedicated to caring for those who were sent.'
              )}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 px-6 md:px-12 bg-light-gray">
        <div className="w-full max-w-3xl mx-auto">
          <div className="relative border-l-2 border-inst-blue/40 ml-4 md:ml-8">
            {timeline.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="mb-12 last:mb-0 pl-8 md:pl-12 relative"
              >
                {/* Timeline dot */}
                <div className="absolute left-[-9px] top-1.5 w-4 h-4 rounded-full bg-inst-blue shadow-[0_0_0_4px_rgba(44,130,201,0.2)]"></div>
                
                <span className="text-mustard font-bold tracking-widest text-sm mb-1 block uppercase">{item.year}</span>
                <div className="bg-white p-6 md:p-8 shadow-sm border border-light-gray rounded-sm">
                  <h2 className="text-xl font-heading text-charcoal mb-2 font-bold">{item.title}</h2>
                  <p className="text-gray-600 font-light leading-relaxed text-sm md:text-base">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Outro Section */}
      <section className="py-16 px-6 md:px-12 bg-charcoal text-center text-white border-t border-white/10">
        <div className="w-full max-w-3xl mx-auto space-y-4">
          <h3 className="text-xs uppercase tracking-widest font-bold text-mustard">
            {getTranslation('PERSPECTIVA DE FUTURO', 'PERSPECTIVA DE FUTURO', 'FUTURE PERSPECTIVE')}
          </h3>
          <p className="text-lg md:text-xl font-heading leading-relaxed text-gray-300">
            {getTranslation(
              'MMC continúa desarrollándose con humildad, excelencia y credibilidad para servir a las iglesias y misioneros en todo el mundo.',
              'A MMC continua se desenvolvendo com humildade, excelência e credibilidade para servir às igrejas e missionários em todo o mundo.',
              'MMC continues to develop with humility, excellence, and credibility to serve churches and missionaries worldwide.'
            )}
          </p>
        </div>
      </section>

      <GCNFooter />
    </main>
  );
}
