import { motion } from 'motion/react';
import { Stethoscope, BookOpen, HeartPulse } from 'lucide-react';

export function Projects() {
  const projects = [
    {
      icon: <Stethoscope className="w-8 h-8 text-accent" />,
      title: "Telesalud Misionera",
      desc: "Red internacional de apoyo médico para misioneros que sirven en contextos remotos y de difícil acceso.",
      details: "Su propósito es conectar profesionales de la salud con obreros cristianos alrededor del mundo para desarrollar educación sanitaria, colaboración responsable y acompañamiento institucional."
    },
    {
      icon: <BookOpen className="w-8 h-8 text-accent" />,
      title: "Raciocinio Bíblico",
      desc: "Proyecto educativo dedicado a enseñar cosmovisión cristiana, apologética y pensamiento bíblico para la vida cotidiana.",
      details: "Su objetivo es ayudar a los creyentes a comprender la realidad desde la perspectiva de las Escrituras."
    },
    {
      icon: <HeartPulse className="w-8 h-8 text-accent" />,
      title: "Medicina Misionera",
      desc: "Espacio de formación, reflexión y recursos para quienes desean integrar medicina, salud global y misión cristiana.",
      details: "Facilitamos herramientas y capacitación práctica para profesionales de la salud que desean servir en el campo transcultural."
    }
  ];

  return (
    <section id="projects" className="bg-brand-cream text-black py-24 md:py-32">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-16">
        
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <span className="text-sm uppercase tracking-widest font-semibold text-accent block mb-3">Proyectos</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight">
            Iniciativas al servicio de la misión
          </h2>
        </motion.div>

        {/* Cards list */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((proj, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.2, ease: "easeOut" }}
              className="bg-white border border-gray-100 shadow-sm rounded-2xl p-8 flex flex-col gap-6 hover:shadow-lg hover:border-accent/20 transition-all duration-300 group"
            >
              <div className="p-3 bg-brand-cream rounded-xl w-fit group-hover:bg-accent/10 transition-colors">
                {proj.icon}
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="text-2xl font-serif font-semibold text-black">{proj.title}</h3>
                <p className="text-gray-700 font-sans font-light leading-relaxed text-base">
                  {proj.desc}
                </p>
                <p className="text-gray-500 font-sans font-light leading-relaxed text-sm border-t border-gray-100 pt-4">
                  {proj.details}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
