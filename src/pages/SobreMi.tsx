import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { GCNNavigation } from '../components/GCNNavigation';
import { Link } from 'react-router-dom';
import { GCNFooter } from '../components/GCNFooter';
import { ArrowRight } from 'lucide-react';

export function SobreMi() {
 const { language } = useLanguage();

 const getTranslation = (es: string, pt: string, en: string) => {
   if (language === 'PT') return pt;
   if (language === 'EN') return en;
   return es;
 };

 return (
 <div className="min-h-screen bg-[#FDFBF7] font-sans selection:bg-[#48C3B4] selection:text-white flex flex-col">
 <GCNNavigation />
 
 {/* Header */}
 <header className="pt-40 pb-20 md:pt-48 md:pb-32 bg-[#1A1A1A] text-white px-6 md:px-12">
 <div className="max-w-4xl mx-auto">
 <motion.div
 initial={{ opacity: 0, y: 30 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ duration: 0.8, ease: "easeOut" }}
 >
 <h1 className="text-4xl md:text-5xl font-heading tracking-tight mb-4 text-mustard">
 Dr. Samuel Silva
 </h1>
 <h2 className="text-lg md:text-xl font-sans text-gray-300 font-light">
 {getTranslation(
   'Médico Misionero · Fundador de Missionary Medical Care',
   'Médico Missionário · Fundador da Missionary Medical Care',
   'Missionary Physician · Founder of Missionary Medical Care'
 )}
 </h2>
 <div className="text-sm md:text-base font-heading text-gray-300 mt-4 italic border-t border-white/10 pt-4 inline-block max-w-2xl">
 "{getTranslation(
   'Comenzar con humildad. Construir con excelencia. Crecer con credibilidad.',
   'Começar com humildade. Construir com excelência. Crescer com credibilidade.',
   'Start with humility. Build with excellence. Grow with credibility.'
 )}"
 </div>
 </motion.div>
 </div>
 </header>

 {/* Main Content */}
 <main className="flex-grow bg-[#FDFBF7] text-black py-16 px-6 md:px-12">
 <div className="w-full max-w-4xl mx-auto flex flex-col md:flex-row gap-12 lg:gap-16 items-start">
 
 {/* LEFT COLUMN: Professional Portrait */}
 <motion.div 
 initial={{ opacity: 0, y: 30 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ duration: 0.8, delay: 0.2 }}
 className="w-full md:w-[320px] shrink-0 flex justify-center md:justify-start"
 >
 <div className="relative p-2 bg-white border border-gray-150 shadow-sm max-w-[320px]">
 <img 
 src="/images/mi-foto (1).png" 
 alt="Dr. Samuel Silva" 
 className="w-full h-auto object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-500"
 />
 </div>
 </motion.div>

 {/* RIGHT COLUMN: Bio */}
 <motion.div 
 initial={{ opacity: 0, y: 30 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ duration: 0.8, delay: 0.3 }}
 className="flex-grow flex flex-col gap-6 font-sans font-light text-base md:text-lg text-gray-800 leading-relaxed"
 >
 <p>
 {getTranslation(
   'Con años de experiencia en salud global y telemedicina, el Dr. Samuel Silva ha dedicado su vida a proveer atención médica en algunos de los entornos más desafiantes del mundo. Su enfoque combina la excelencia clínica con un profundo sentido de vocación misionera.',
   'Com anos de experiência em saúde global e telemedicina, o Dr. Samuel Silva dedicou sua vida a fornecer assistência médica em alguns dos ambientes mais desafiadores do mundo. Sua abordagem combina excelência clínica com um profundo senso de vocação missionária.',
   'With years of experience in global health and telemedicine, Dr. Samuel Silva has dedicated his life to providing medical care in some of the most challenging environments in the world. His approach combines clinical excellence with a deep sense of missionary calling.'
 )}
 </p>
 <p>
 {getTranslation(
   'A través de Missionary Medical Care (MMC), busca transformar la manera en que los obreros transculturales y sus familias reciben cuidado médico, asegurando que nadie tenga que abandonar el campo por falta de apoyo en salud.',
   'Através da Missionary Medical Care (MMC), ele busca transformar a maneira como os trabalhadores transculturais e suas famílias recebem assistência médica, garantindo que ninguém tenha que deixar o campo por falta de apoio à saúde.',
   'Through Missionary Medical Care (MMC), he seeks to transform the way cross-cultural workers and their families receive medical care, ensuring no one has to leave the field due to a lack of health support.'
 )}
 </p>
 </motion.div>
 </div>

 {/* Footer Navigation Redirect CTA */}
 <section className="w-full max-w-4xl mx-auto mt-24 text-center border-t border-gray-200 pt-16">
 <Link 
 to="/history" 
 className="inline-flex items-center gap-3 px-8 py-4 bg-mustard text-charcoal font-sans tracking-widest uppercase text-xs font-bold hover:bg-yellow-500 transition-colors duration-300 shadow-sm rounded-sm"
 >
 {getTranslation('CONOCE LA HISTORIA DE MMC', 'CONHEÇA A HISTÓRIA DA MMC', 'LEARN THE STORY OF MMC')} <ArrowRight className="w-4 h-4" />
 </Link>
 </section>
 </main>

 <GCNFooter hideFounderLink={true} />
 </div>
 );
}
