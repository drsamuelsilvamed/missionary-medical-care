import { motion } from 'motion/react';
import { Heart, Users, Star } from 'lucide-react';

export function MisionPersonal() {
  const objectives = [
    {
      icon: <Heart className="w-8 h-8 text-accent" />,
      title: "Servir personas",
      desc: "Brindar atención integral a las necesidades físicas y emocionales de quienes más lo necesitan, reflejando el amor de Cristo."
    },
    {
      icon: <Users className="w-8 h-8 text-accent" />,
      title: "Formar discípulos",
      desc: "Equipar a creyentes y líderes para que integren su vocación profesional con la gran comisión de Dios."
    },
    {
      icon: <Star className="w-8 h-8 text-accent" />,
      title: "Glorificar a Cristo",
      desc: "Hacer de la práctica médica y del servicio un canal para que las naciones reconozcan el señorío de Jesús."
    }
  ];

  return (
    <section className="bg-brand-black text-white py-24 md:py-32">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-16">
        
        {/* Title Block */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <span className="text-sm uppercase tracking-widest font-semibold text-accent block mb-3">Misión Personal</span>
          <h2 className="text-4xl md:text-5xl font-serif tracking-tight leading-tight mb-6">
            Mi llamado
          </h2>
          <p className="text-lg md:text-xl text-gray-300 font-sans font-light leading-relaxed">
            Creo que Dios sigue llamando a hombres y mujeres a servir a las naciones. La medicina fue una de las herramientas que puso en mis manos para responder a ese llamado.
          </p>
          <p className="text-lg md:text-xl text-gray-300 font-sans font-light leading-relaxed mt-4">
            Mi misión consiste en ayudar a personas, iglesias y organizaciones a integrar salud, fe y misión para el avance del Reino de Dios. Ya sea en la práctica médica, una conferencia, una iglesia local o un proyecto de telemedicina, mi objetivo es el mismo:
          </p>
        </motion.div>

        {/* Objectives cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
          {objectives.map((obj, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.2, ease: "easeOut" }}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 flex flex-col gap-6 hover:bg-white/10 transition-colors"
            >
              <div className="p-3 bg-white/5 rounded-xl w-fit">
                {obj.icon}
              </div>
              <div>
                <h3 className="text-2xl font-serif font-semibold mb-2">{obj.title}</h3>
                <p className="text-gray-400 font-sans font-light leading-relaxed text-base">{obj.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
