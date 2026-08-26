import { motion } from "motion/react";
import { GCNNavigation } from "../components/GCNNavigation";
import { GCNFooter } from "../components/GCNFooter";
import { GCNFooterCTA } from "../components/GCNFooterCTA";
import { Heart } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function PrayerNetworkPage() {
  const { language } = useLanguage();

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  const requests = [
    {
      id: 1,
      category: getTranslation('Salud Médica', 'Saúde Médica', 'Medical Health'),
      confidentiality: getTranslation('Media', 'Média', 'Medium'),
      text: getTranslation(
        'Oremos por la familia misionera en el Sudeste Asiático. El padre está recibiendo tratamiento por malaria severa y necesita una evacuación médica si su estado no mejora en las próximas 48 horas.',
        'Oremos pela família missionária no Sudeste Asiático. O pai está recebendo tratamento para malária grave e precisa de evacuação médica se seu estado não melhorar nas próximas 48 horas.',
        'Let us pray for the missionary family in Southeast Asia. The father is receiving treatment for severe malaria and needs medical evacuation if his condition does not improve in the next 48 hours.'
      ),
    },
    {
      id: 2,
      category: getTranslation('OPSEC / Seguridad', 'OPSEC / Segurança', 'OPSEC / Security'),
      confidentiality: getTranslation('Alta', 'Alta', 'High'),
      text: getTranslation(
        'Intercedamos por nuestros hermanos sirviendo en una zona de conflicto activo en Medio Oriente. Oremos por protección digital y física mientras continúan brindando ayuda médica clandestina.',
        'Intercedamos por nossos irmãos servindo em uma zona de conflito ativo no Oriente Médio. Oremos por proteção digital e física enquanto continuam prestando ajuda médica clandestina.',
        'Let us intercede for our brothers serving in an active conflict zone in the Middle East. Pray for digital and physical protection as they continue providing clandestine medical help.'
      ),
    },
    {
      id: 3,
      category: getTranslation('Resiliencia Familiar', 'Resiliência Familiar', 'Family Resilience'),
      confidentiality: getTranslation('Baja', 'Baixa', 'Low'),
      text: getTranslation(
        'Oremos por los hijos (TCKs) de una familia sirviendo en la contextos transculturales que están atravesando un proceso difícil de adaptación cultural y acontextos restringidosiento.',
        'Oremos pelos filhos (TCKs) de uma família servindo na contextos transculturais que estão passando por um processo difícil de adaptação cultural e isolamento.',
        'Pray for the children (TCKs) of a family serving in the cross-cultural contexts who are going through a difficult process of cultural adaptation and isolation.'
      ),
    },
    {
      id: 4,
      category: getTranslation('Equipos Médicos MMC', 'Equipes Médicas MMC', 'MMC Medical Teams'),
      confidentiality: getTranslation('Media', 'Média', 'Medium'),
      text: getTranslation(
        'Que el Señor dé sabiduría y discernimiento a nuestros especialistas de Telessaúde Missionária que están atendiendo casos complejos a distancia con recursos limitados.',
        'Que o Senhor dê sabedoria e discernimento aos nossos especialistas da Telessaúde Missionária que estão atendendo casos complexos à distância com recursos limitados.',
        'May the Lord give wisdom and discernment to our Telessaúde Missionária specialists who are attending complex cases remotely with limited resources.'
      ),
    },
  ];

  return (
    <div className="bg-light-gray min-h-screen font-sans">
      <GCNNavigation />
      
      {/* Hero */}
      <section className="pt-32 pb-20 px-6 md:px-12 bg-charcoal text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-heading font-bold mb-6 text-mustard"
          >
            {getTranslation('Red de Intercesión y Oración', 'Rede de Intercessão e Oração', 'Intercession and Prayer Network')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-gray-200"
          >
            {getTranslation('Unidos en oración por la protección, salud y fortaleza de nuestros misioneros.', 'Unidos em oração pela proteção, saúde e fortaleza dos nossos missionários.', 'United in prayer for the protection, health, and strength of our missionaries.')}
          </motion.p>
        </div>
      </section>

      {/* Prayer Requests Grid */}
      <section className="py-20 px-6 md:px-12 bg-white">
        <div className="max-w-5xl mx-auto grid gap-8 md:grid-cols-2">
          {requests.map((req, idx) => (
            <motion.div
              key={req.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-light-gray border border-light-gray p-8 rounded-sm relative shadow-sm"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="bg-charcoal text-white text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wider">
                  {req.category}
                </span>
                <span
                  className={`text-xs font-sans font-bold px-3 py-1 rounded-sm uppercase tracking-wider ${req.confidentiality === getTranslation('Alta', 'Alta', 'High') ? "bg-[#E91E63]/10 text-[#E91E63]" : "bg-inst-blue/10 text-inst-blue"}`}
                >
                  {getTranslation('Confidencialidad', 'Confidencialidade', 'Confidentiality')}: {req.confidentiality}
                </span>
              </div>
              <p className="text-gray-700 leading-relaxed mb-8">
                {req.text}
              </p>
            </motion.div>
          ))}
        </div>
        
        {/* CTA */}
        <div className="mt-16 text-center">
          <a 
            href="mailto:contact@globalcarenetwork.med" 
            className="inline-flex items-center gap-2 px-8 py-4 rounded-sm font-bold text-sm uppercase tracking-widest transition-colors bg-mustard text-charcoal hover:bg-[#a07424]"
          >
            <Heart className="w-5 h-5" />
            {getTranslation('QUIERO ORAR POR LOS MISIONEROS', 'QUERO ORAR PELOS MISSIONÁRIOS', 'I WANT TO PRAY FOR THE MISSIONARIES')}
          </a>
        </div>
      </section>
      
      <GCNFooterCTA />
      <GCNFooter />
    </div>
  );
}
