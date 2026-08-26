import { motion } from "motion/react";
import { GCNNavigation } from "../components/GCNNavigation";
import { GCNFooter } from "../components/GCNFooter";
import { GCNFooterCTA } from "../components/GCNFooterCTA";
import { useLanguage } from "../context/LanguageContext";
import { Quote } from "lucide-react";

export function PatientStoriesPage() {
  const { language } = useLanguage();

  const getTranslation = (es: string, pt: string, en: string) => {
    if (language === 'PT') return pt;
    if (language === 'EN') return en;
    return es;
  };

  const stories = [
    {
      id: 1,
      region: getTranslation('África Oriental', 'Leste da África', 'East Africa'),
      content: getTranslation(
        'Nuestra hija pequeña se enfermó con un virus. Fuimos a la farmacia local y nos recetaron un antibiótico muy fuerte. Recordé a la comunidad de Telemedicina Misionera y les envié un mensaje. El equipo médico nos atendió rápidamente, nos orientó y nos dio un medicamento con menos efectos secundarios. En dos días, ella ya estaba mucho mejor. Si no fuera por este apoyo, le habríamos dado un medicamento que podría haberle causado daño. Estamos muy agradecidos por esta atención en una región de difícil acceso.',
        'Nossa filha pequena foi acometida por uma virose. Fomos à farmácia local e nos passaram um antibiótico muito forte. Lembrei da comunidade da Telessaúde Missionária e mandei mensagem. A equipe médica nos atendeu rapidamente, nos orientou e passou uma medicação com menos efeitos colaterais. Em dois dias, ela já estava bem melhor. Se não fosse esse apoio, teríamos dado um remédio que poderia ter causado danos. Somos muito gratos por esse cuidado em uma região de difícil acesso.',
        'Our young daughter came down with a virus. We went to the local pharmacy and they gave us a very strong antibiotic. I remembered the Missionary Telemedicine community and sent a message. The medical team responded quickly, guided us, and recommended a medication with fewer side effects. In two days, she was much better. If not for this support, we would have given her a medicine that could have caused harm. We are so grateful for this care in a hard-to-reach region.'
      )
    },
    {
      id: 2,
      region: getTranslation('Cordillera de los Andes, América del Sur', 'Cordilheira dos Andes, América do Sul', 'Andes Mountain Range, South America'),
      content: getTranslation(
        'Quiero agradecer al equipo médico que me ayudó con la condición de salud por la que estaba pasando. Gracias a Dios, ahora estoy más tranquila con sus explicaciones. Esto marca una diferencia total, especialmente haciendo misiones en un pequeño pueblo en medio de las montañas donde la atención médica es muy restringida. Tenerlos como apoyo es fundamental. Dios bendiga a cada profesional involucrado.',
        'Quero agradecer pelo atendimento da equipe médica que me ajudou em relação ao estado de saúde que eu estava passando. Graças a Deus, agora estou mais tranquila com as explicações. Isso faz total diferença, principalmente fazendo missões em uma cidadezinha no meio das montanhas, onde o atendimento médico é bem restrito. Ter vocês como apoio é fundamental. Deus abençoe cada profissional envolvido.',
        'I want to thank the medical team who helped me with my health situation. Thank God, I am now much more at ease with their explanations. This makes a total difference, especially doing missions in a tiny mountain village where medical care is very limited. Having your support is essential. God bless each professional involved.'
      )
    },
    {
      id: 3,
      region: getTranslation('Región Ribereña, América del Sur', 'Região Ribeirinha, América do Sul', 'Riverside Region, South America'),
      content: getTranslation(
        'Una misionera recién casada tenía mucho dolor y malestar, pensando que era una enfermedad grave. Como no había atención médica local, solo un laboratorio, el equipo la guió a distancia sobre qué exámenes realizar, sospechando un embarazo. Los resultados lo confirmaron: ¡cinco semanas de embarazo! La pareja estaba muy feliz. Con el diagnóstico a distancia, pudo ser derivada para atención prenatal en la ciudad más cercana.',
        'Uma missionária recém-casada estava com muitas dores e mal-estar, pensando ser uma doença grave. Como não havia atendimento médico no local, apenas um laboratório, a equipe orientou à distância quais exames ela deveria fazer, suspeitando de gestação. Os resultados confirmaram: grávida de cinco semanas! O casal ficou muito feliz. Com o diagnóstico à distância, ela pôde ser encaminhada para fazer o pré-natal na cidade mais próxima.',
        'A newlywed missionary was experiencing severe pain and discomfort, thinking it was a serious illness. Since there was no local doctor, only a basic lab, the team guided her remotely on which tests to get, suspecting pregnancy. The results confirmed it: five weeks pregnant! The couple was overjoyed. With the remote diagnosis, she was able to be referred for prenatal care in the nearest city.'
      )
    },
    {
      id: 4,
      region: getTranslation('Comunidad Quilombola, América del Sur', 'Comunidade Quilombola, América do Sul', 'Quilombola Community, South America'),
      content: getTranslation(
        'Acompañamos a una misionera embarazada en una región de difícil acceso. Entró en trabajo de parto en la misma base misionera, sin tiempo para llegar al hospital. El equipo brindó soporte y orientación a distancia para ayudar en el momento. El bebé nació sano. Luego del nacimiento llegó la ambulancia y los trasladó al hospital. Continuamos el seguimiento pediátrico y orientando a la madre primeriza. Una verdadera bendición.',
        'Acompanhamos uma missionária grávida em uma região de difícil acesso. Ela entrou em trabalho de parto na própria base missionária, não dando tempo de chegar ao hospital. A equipe deu suporte e orientação à distância para auxiliar no momento. O bebê nasceu saudável. Após o nascimento, a ambulância chegou e os levou ao hospital. Continuamos o acompanhamento pediátrico e orientando a mãe de primeira viagem. Uma verdadeira bênção e prova do cuidado do Senhor.',
        'We supported a pregnant missionary in a remote region. She went into labor right at the mission base with no time to reach a hospital. The medical team provided remote guidance to assist during the birth. The baby was born healthy. Afterward, the ambulance arrived to take them to the hospital. We continued pediatric follow-up and guidance for the first-time mother. A true blessing.'
      )
    },
    {
      id: 5,
      region: getTranslation('Interior, América del Sur', 'Interior, América do Sul', 'Inland Region, South America'),
      content: getTranslation(
        'Llevaba un año y medio sin poder dormir bien debido a un fuerte dolor en el hombro, incapaz incluso de levantar el brazo. Nuestra región está muy alejada de la ciudad, sin recursos de salud. Después de una consulta en línea y un tratamiento presencial durante un viaje, los dolores desaparecieron. ¡Pude levantar el brazo otra vez! Alabo a Dios por Telemedicina.',
        'Eu estava há um ano e meio sem conseguir ter uma noite de sono agradável devido a fortes dores no ombro, sem conseguir sequer levantar o braço. A região onde estamos fica muito distante da cidade, sem recursos de saúde. Após um atendimento online e um encontro presencial para aplicações durante uma viagem, as dores sumiram. Pude levantar meu braço novamente! Foi um momento de muita emoção. Louvo a Deus pela Telessaúde.',
        'I had gone a year and a half without a good night\'s sleep due to severe shoulder pain, unable to even lift my arm. Our region is far from the city with no health resources. After an online consultation and in-person care during a trip, the pain completely disappeared. I could raise my arm again! I praise God for Missionary Telemedicine.'
      )
    },
    {
      id: 6,
      region: getTranslation('Sertão, América del Sur', 'Sertão, América do Sul', 'Sertão Region, South America'),
      content: getTranslation(
        'Necesité orientación médica para mi hija en sus primeros días de vida y me comuniqué con Telemedicina Misionera. Fui muy bien atendida y recibí orientaciones esenciales. Al finalizar la llamada, el médico hizo una oración por nuestra familia. Sentí una profunda paz y provisión instantánea. Doy testimonio para edificar la fe y alabar a Dios por esta iniciativa.',
        'Precisei de orientação médica para minha filha nos primeiros dias de vida e entrei em contato com a Telessaúde Missionária. Fui muito bem atendida e recebi orientações essenciais. No final da ligação, o médico fez uma oração pela nossa família. Quando a ligação terminou, senti uma graça de Deus para aquele momento e a providência foi instantânea. Testemunho para edificar a fé e louvar a Deus por essa iniciativa que abençoa missionários pelo mundo.',
        'I needed medical guidance for my newborn daughter and reached out to Missionary Telemedicine. I received essential guidance quickly. At the end of the call, the doctor prayed for our family. I felt God\'s grace instantly. A testimony to build faith and praise God for this initiative.'
      )
    }
  ];

  return (
    <div className="bg-light-gray min-h-screen font-sans flex flex-col">
      <GCNNavigation />
      
      {/* Hero Section - Compact Height */}
      <section className="pt-32 pb-12 md:pt-36 md:pb-14 px-6 md:px-12 bg-charcoal text-white text-center border-b border-white/10">
        <div className="max-w-4xl mx-auto pb-4">
        <div className="rounded-md overflow-hidden border border-slate-200 shadow-sm aspect-[21/8]">
          <img
            src="/images/site (3).webp"
            alt="Cuidado e Resiliência das Famílias"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      <div className="max-w-4xl mx-auto space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-heading font-bold text-mustard"
          >
            {getTranslation('Historias de Cuidado', 'Histórias de Cuidado', 'Stories of Care')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-base md:text-lg text-gray-200 max-w-2xl mx-auto font-light"
          >
            {getTranslation(
              'Testimonios anónimos de misioneros y familias que recibieron apoyo en el campo.',
              'Testemunhos anônimos de missionários e famílias que receberam apoio no campo.',
              'Anonymized testimonies from missionaries and families who received support in the field.'
            )}
          </motion.p>
          <p className="text-xs text-gray-400 max-w-2xl mx-auto">
            {getTranslation(
              'Los relatos se presentan de forma anonimizada para proteger la privacidad, la seguridad y la confidencialidad de las familias.',
              'Os relatos são apresentados de forma anonimizada para proteger a privacidade, a segurança e a confidencialidade das famílias.',
              'Stories are anonymized to protect the privacy, safety, and confidentiality of families.'
            )}
          </p>
        </div>
      </section>

      {/* Stories Grid - No Photos, Pure Text Testimonies */}
      <section className="py-16 md:py-20 px-6 md:px-12 flex-grow">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {stories.map((story, idx) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="bg-white rounded-sm p-8 shadow-sm hover:shadow-md transition-all border border-light-gray flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="bg-inst-blue/10 text-inst-blue text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      {story.region}
                    </span>
                    <Quote className="w-6 h-6 text-mustard opacity-50" />
                  </div>
                  <p className="text-gray-700 text-sm md:text-base font-light italic leading-relaxed pt-2">
                    "{story.content}"
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-light-gray">
                  <p className="text-xs font-bold text-charcoal uppercase tracking-wider">
                    {getTranslation('Relato anonimizado', 'Relato anonimizado', 'Anonymized story')}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <GCNFooterCTA />
      <GCNFooter />
    </div>
  );
}
