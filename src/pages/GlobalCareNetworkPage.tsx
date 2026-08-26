import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { GCNNavigation } from "../components/GCNNavigation";
import { GCNFooter } from "../components/GCNFooter";
import { AIBadge } from "../components/AIBadge";
import {
  ArrowRight,
  ArrowDown,
  Heart,
  Network,
  HandHeart,
  Sparkles,
} from "lucide-react";

export function GlobalCareNetworkPage() {
  const { language } = useLanguage();
  
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };
  
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  return (
    <main className="min-h-screen bg-light-gray font-sans selection:bg-inst-blue selection:text-white flex flex-col">
      <GCNNavigation />
      
      {/* 1. HERO - Solely the Missionary Medical Care Banner Graphic Full Width & Height */}
      <section className="pt-16 pb-0 md:pt-20 bg-[#050505] text-white relative overflow-hidden flex items-center justify-center border-b-4 border-mustard shadow-xl">
        <div className="w-full mx-auto flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="w-full flex justify-center"
          >
            <img 
              src="" 
              alt="Missionary Medical Care - International Christian Health Network" 
              className="w-full h-auto max-h-[550px] object-contain drop-shadow-2xl" 
            />
          </motion.div>
        </div>
      </section>

      {/* INTRO EN LA PÁGINA (Texto principal y CTAs debajo del Hero) */}
      <section className="py-14 md:py-16 px-6 md:px-12 bg-charcoal text-white text-center border-b border-white/10 shadow-sm">
        <div className="w-full max-w-4xl mx-auto space-y-6">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="space-y-5">
            
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-md rounded-full border border-mustard/40">
              <Sparkles className="w-3.5 h-3.5 text-mustard" />
              <span className="text-mustard uppercase tracking-[0.25em] text-[11px] font-bold">
                MISSIONARY MEDICAL CARE
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-5xl font-heading tracking-tight leading-[1.15] text-white font-extrabold">
              {getTranslation('Cuidamos de quienes ', 'Cuidamos de quem ', 'We care for those ')}
              <span className="text-teal-400">
                {getTranslation('fueron enviados.', 'foi enviado.', 'who were sent.')}
              </span>
            </h1>

            {/* Subtitle / Description */}
            <p className="text-base md:text-xl font-light text-gray-200 max-w-3xl mx-auto leading-relaxed">
              {getTranslation(
                'Una red cristiana que integra salud, cuidado y misión para apoyar a los misioneros donde sirven.',
                'Uma rede cristã que integra saúde, cuidado e missão para apoiar os missionários onde servem.',
                'A Christian network integrating health, care, and mission to support missionaries where they serve.'
              )}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 pt-4">
              <Link 
                to="/about" 
                className="w-full md:w-auto px-7 py-3.5 bg-white/10 border border-white/30 text-white font-bold text-xs tracking-widest uppercase transition-all rounded-sm hover:bg-white/20 hover:border-white"
              >
                {getTranslation('CONOCE MMC', 'CONHEÇA A MMC', 'DISCOVER MMC')}
              </Link>
              <Link 
                to="/contact" 
                className="w-full md:w-auto px-7 py-3.5 bg-inst-blue text-white font-bold text-xs tracking-widest uppercase transition-all rounded-sm hover:bg-inst-blue/90 shadow-md"
              >
                {getTranslation('NECESITO APOYO', 'PRECISO DE APOIO', 'I NEED SUPPORT')}
              </Link>
              <Link 
                to="/donate" 
                className="w-full md:w-auto px-7 py-3.5 bg-mustard text-charcoal font-bold text-xs tracking-widest uppercase transition-all rounded-sm hover:bg-mustard/90 shadow-md"
              >
                {getTranslation('DONAR', 'DOAR', 'DONATE')}
              </Link>
            </div>

          </motion.div>
        </div>
      </section>

      {/* 2. EL PROBLEMA - Realistic Family Telemedicine Photo */}
      <section className="py-20 md:py-24 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative rounded-sm overflow-hidden border border-light-gray aspect-[4/3] md:order-1 shadow-md">
              <img src="" alt="Los misioneros no deberían servir solos" className="w-full h-full object-cover" />
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="space-y-6 md:order-2">
              <h2 className="text-3xl md:text-4xl font-heading text-charcoal leading-tight">
                {getTranslation('Los misioneros no deberían servir solos.', 'Os missionários não deveriam servir sozinhos.', 'Missionaries should not serve alone.')}
              </h2>
              <p className="text-charcoal text-base md:text-lg font-light leading-relaxed">
                {getTranslation(
                  'La distancia, el acontextos restringidosiento y la falta de acceso a servicios de salud pueden transformar una dificultad médica en una crisis misionera.',
                  'A distância, o isolamento e a falta de acesso a serviços de saúde podem transformar uma dificuldade médica em uma crise missionária.',
                  'Distance, isolation, and lack of access to health services can turn a medical difficulty into a missionary crisis.'
                )}
              </p>
              <div className="pt-2">
                <Link to="/what-we-do" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-inst-blue hover:underline">
                  {getTranslation('CÓMO RESPONDEMOS', 'COMO RESPONDEMOS', 'HOW WE RESPOND')}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. QUÉ ES MMC */}
      <section className="py-20 md:py-24 px-6 md:px-12 bg-light-gray">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-heading text-charcoal">
              {getTranslation('Una red para cuidar a quienes están en el campo.', 'Uma rede para cuidar de quem está no campo.', 'A network to care for those in the field.')}
            </h2>
          </div>
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div variants={fadeUp} className="bg-white border border-light-gray p-8 rounded-sm shadow-sm flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-inst-blue/10 flex items-center justify-center rounded-full text-inst-blue mb-5">
                <Heart className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <h3 className="text-sm font-bold tracking-widest text-charcoal mb-3 uppercase">{getTranslation('CUIDAR', 'CUIDAR', 'CARE')}</h3>
              <p className="text-[#404040] text-sm font-light leading-relaxed">
                {getTranslation('Salud física, emocional y espiritual para quienes sirven en contextos misioneros.', 'Saúde física, emocional e espiritual para quem serve em contextos missionários.', 'Physical, emotional, and spiritual health for those serving in missionary contexts.')}
              </p>
            </motion.div>
            <motion.div variants={fadeUp} className="bg-white border border-light-gray p-8 rounded-sm shadow-sm flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-mustard/10 flex items-center justify-center rounded-full text-mustard mb-5">
                <Network className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <h3 className="text-sm font-bold tracking-widest text-charcoal mb-3 uppercase">{getTranslation('CONECTAR', 'CONECTAR', 'CONNECT')}</h3>
              <p className="text-[#404040] text-sm font-light leading-relaxed">
                {getTranslation('Conectamos misioneros con profesionales, recursos y redes de apoyo.', 'Conectamos missionários com profissionais, recursos e redes de apoio.', 'We connect missionaries with professionals, resources, and support networks.')}
              </p>
            </motion.div>
            <motion.div variants={fadeUp} className="bg-white border border-light-gray p-8 rounded-sm shadow-sm flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-inst-blue/10 flex items-center justify-center rounded-full text-inst-blue mb-5">
                <HandHeart className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <h3 className="text-sm font-bold tracking-widest text-charcoal mb-3 uppercase">{getTranslation('SOSTENER', 'SUSTENTAR', 'SUSTAIN')}</h3>
              <p className="text-[#404040] text-sm font-light leading-relaxed">
                {getTranslation('Ayudamos a iglesias y aliados a cuidar mejor a quienes enviaron.', 'Ajudamos igrejas e aliados a cuidar melhor de quem enviaram.', 'We help churches and partners better care for those they sent.')}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 4. CÓMO FUNCIONA */}
      <section className="py-20 md:py-24 px-6 md:px-12 bg-charcoal text-white text-center">
        <div className="max-w-4xl mx-auto space-y-10">
          <h2 className="text-3xl md:text-4xl font-heading text-white">
            {getTranslation('De la necesidad al cuidado.', 'Da necessidade ao cuidado.', 'From need to care.')}
          </h2>
          <div className="flex flex-col items-center justify-center py-2">
            {[
              getTranslation('MISIONERO', 'MISSIONÁRIO', 'MISSIONARY'),
              getTranslation('SOLICITA APOYO', 'SOLICITA APOIO', 'REQUESTS SUPPORT'),
              getTranslation('MMC CONECTA', 'A MMC CONECTA', 'MMC CONNECTS'),
              getTranslation('PROFESIONALES / RED', 'PROFISSIONAIS / REDE', 'PROFESSIONALS / NETWORK'),
              getTranslation('CUIDADO CONTINUO', 'CUIDADO CONTÍNUO', 'CONTINUOUS CARE')
            ].map((step, idx, arr) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="px-6 py-3.5 bg-[#2A2A2A] border border-[#3A3A3A] rounded-full text-xs font-bold tracking-widest text-white w-64 text-center shadow-sm">
                  {step}
                </div>
                {idx < arr.length - 1 && (
                  <ArrowDown className="w-4 h-4 text-mustard my-2.5 opacity-80" />
                )}
              </div>
            ))}
          </div>
          <p className="text-gray-300 text-base md:text-lg font-light max-w-2xl mx-auto">
            {getTranslation(
              'Cuando surge una necesidad, ayudamos a conectar al misionero con la persona, el recurso o la red adecuada.',
              'Quando surge uma necessidade, ajudamos a conectar o missionário com a pessoa, o recurso ou a rede adequada.',
              'When a need arises, we help connect the missionary with the right person, resource, or network.'
            )}
          </p>
          <div className="pt-2">
            <Link to="/what-we-do" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-inst-blue hover:text-white transition-colors">
              {getTranslation('CONOCE NUESTRO MODELO', 'CONHEÇA NOSSO MODELO', 'LEARN ABOUT OUR MODEL')}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. HISTORIA / IMPACTO */}
      <section className="py-20 md:py-24 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative rounded-sm overflow-hidden border border-light-gray aspect-[4/3] shadow-sm">
              <img src="" alt="El cuidado llega donde hace falta" className="w-full h-full object-cover" />
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="space-y-5">
              <h2 className="text-3xl md:text-4xl font-heading text-charcoal leading-tight">
                {getTranslation('El cuidado llega donde hace falta.', 'O cuidado chega onde é necessário.', 'Care reaches where it\'s needed.')}
              </h2>
              <div className="space-y-3 pt-2 border-l-4 border-inst-blue pl-5">
                <span className="text-xs font-bold tracking-widest text-inst-blue uppercase">
                  {getTranslation('Leste de África', 'Leste da África', 'East Africa')}
                </span>
                <p className="text-base md:text-lg text-charcoal font-light italic leading-relaxed">
                  "Nossa filha pequena foi acometida por uma virose. Fomos à farmácia local e nos passaram um antibiótico muito forte. Lembrei da comunidade da Telessaúde Missionária e mandei mensagem. A equipe médica nos atendeu rapidamente, nos orientou e passou uma medicação com menos efeitos colaterais. Em dois dias, ela já estava bem melhor."
                </p>
                <p className="text-xs font-bold tracking-widest text-charcoal uppercase pt-1">
                  {getTranslation('MISIONERO EN EL CAMPO', 'MISSIONÁRIO NO CAMPO', 'MISSIONARY IN THE FIELD')}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 pt-4">
                <Link to="/patient-stories" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-inst-blue hover:underline">
                  {getTranslation('LEER LA HISTORIA', 'LER A HISTÓRIA', 'READ THE STORY')}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/stories" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-charcoal hover:underline">
                  {getTranslation('VER MÁS HISTORIAS', 'VER MAIS HISTÓRIAS', 'SEE MORE STORIES')}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. PARTICIPA */}
      <section className="py-20 md:py-24 px-6 md:px-12 bg-light-gray">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-heading text-charcoal">
              {getTranslation('La misión también necesita una retaguardia.', 'A missão também precisa de uma retaguarda.', 'The mission also needs a rearguard.')}
            </h2>
          </div>
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div variants={fadeUp} className="bg-white p-8 rounded-sm shadow-sm border border-light-gray hover:border-inst-blue transition-all group flex flex-col h-full">
              <h3 className="text-base font-bold tracking-widest text-charcoal mb-3 uppercase">{getTranslation('ORAR', 'ORAR', 'PRAY')}</h3>
              <p className="text-[#404040] text-sm font-light mb-6 flex-grow">
                {getTranslation('Sostén a los misioneros en oración.', 'Sustente os missionários em oração.', 'Sustain missionaries in prayer.')}
              </p>
              <Link to="/contact" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-inst-blue">
                {getTranslation('ORAR', 'ORAR', 'PRAY')}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            <motion.div variants={fadeUp} className="bg-white p-8 rounded-sm shadow-sm border border-light-gray hover:border-mustard transition-all group flex flex-col h-full">
              <h3 className="text-base font-bold tracking-widest text-charcoal mb-3 uppercase">{getTranslation('DAR', 'DAR', 'GIVE')}</h3>
              <p className="text-[#404040] text-sm font-light mb-6 flex-grow">
                {getTranslation('Ayuda a sostener el cuidado médico y humano.', 'Ajude a sustentar o cuidado médico e humano.', 'Help sustain medical and human care.')}
              </p>
              <Link to="/donate" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-mustard">
                {getTranslation('DONAR', 'DOAR', 'DONATE')}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            <motion.div variants={fadeUp} className="bg-white p-8 rounded-sm shadow-sm border border-light-gray hover:border-inst-blue transition-all group flex flex-col h-full">
              <h3 className="text-base font-bold tracking-widest text-charcoal mb-3 uppercase">{getTranslation('SERVIR', 'SERVIR', 'SERVE')}</h3>
              <p className="text-[#404040] text-sm font-light mb-6 flex-grow">
                {getTranslation('Pon tu profesión, experiencia o tiempo al servicio del campo.', 'Coloque sua profissão, experiência ou tempo ao serviço do campo.', 'Put your profession, experience, or time at the service of the field.')}
              </p>
              <Link to="/volunteer" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-inst-blue">
                {getTranslation('SERVIR', 'SERVIR', 'SERVE')}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 7. CTA FINAL */}
      <section className="py-20 md:py-24 px-6 md:px-12 bg-inst-blue text-white">
        <div className="w-full max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-heading tracking-tight leading-tight">
            {getTranslation('Haz la diferencia hoy mismo.', 'Faça a diferença hoje mesmo.', 'Make a difference today.')}
          </h2>
          <p className="text-lg font-light text-[#e0f2fe] max-w-2xl mx-auto">
            {getTranslation('Únete a la red que cuida a quienes están en el frente.', 'Junte-se à rede que cuida de quem está na linha de frente.', 'Join the network that cares for those on the front lines.')}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <Link to="/donate" className="w-full sm:w-auto px-7 py-3.5 bg-mustard text-charcoal font-bold text-xs tracking-widest uppercase transition-colors rounded-sm hover:bg-mustard/90">
              {getTranslation('DONAR', 'DOAR', 'DONATE')}
            </Link>
            <Link to="/volunteer" className="w-full sm:w-auto px-7 py-3.5 bg-charcoal text-white font-bold text-xs tracking-widest uppercase transition-colors rounded-sm hover:bg-charcoal/90">
              {getTranslation('SERVIR', 'SERVIR', 'SERVE')}
            </Link>
            <Link to="/contact" className="w-full sm:w-auto px-7 py-3.5 bg-transparent border border-white text-white font-bold text-xs tracking-widest uppercase transition-colors rounded-sm hover:bg-white/10">
              {getTranslation('CONTACTAR', 'CONTATAR', 'CONTACT')}
            </Link>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <GCNFooter />
    </main>
  );
}
