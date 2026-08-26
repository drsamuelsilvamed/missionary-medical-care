import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

export function Philosophy() {
  return (
    <section className="bg-white text-black py-24 md:py-32 overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-24">
        
        {/* Filosofía de Trabajo (Quote block) */}
        <div className="flex flex-col md:flex-row gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="md:w-1/3 flex flex-col gap-4"
          >
            <span className="text-sm uppercase tracking-widest font-semibold text-accent block">Filosofía de Trabajo</span>
            <h2 className="text-4xl md:text-5xl font-serif tracking-tight leading-tight">
              ¿Por qué hago esto?
            </h2>
            <Quote className="w-12 h-12 text-accent/20 mt-4" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="md:w-2/3 flex flex-col gap-8"
          >
            <div className="font-serif text-3xl md:text-4xl lg:text-5xl text-accent italic leading-tight max-w-3xl">
              "Porque creo que el Evangelio transforma a la persona completa. El cuerpo importa. La mente importa. La comunidad importa. La misión importa."
            </div>
            
            <div className="flex flex-col gap-4 font-sans font-light text-lg text-gray-700 leading-relaxed max-w-2xl">
              <p>
                La medicina puede aliviar el sufrimiento. La misión puede llevar esperanza. Pero solamente Cristo puede reconciliar plenamente al ser humano con Dios.
              </p>
              <p className="font-medium text-black">
                Por eso entiendo la medicina, la educación y la misión como expresiones complementarias de una misma vocación cristiana.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Divider line */}
        <div className="h-[1px] bg-gray-200 w-full" />

        {/* Visión */}
        <div className="flex flex-col md:flex-row gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="md:w-1/3"
          >
            <span className="text-sm uppercase tracking-widest font-semibold text-accent block mb-3">Visión</span>
            <h2 className="text-4xl md:text-5xl font-serif tracking-tight leading-tight">
              Mirando hacia el futuro
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="md:w-2/3 flex flex-col gap-6 font-sans font-light text-lg text-gray-700 leading-relaxed max-w-2xl"
          >
            <p>
              Mi deseo es contribuir al fortalecimiento de iglesias, la formación de líderes y el desarrollo de iniciativas que integren salud, misión y cosmovisión cristiana en contextos cada vez más secularizados.
            </p>
            <p className="text-black font-semibold">
              Creo que el siglo XXI necesita cristianos capaces de pensar con profundidad, servir con compasión y participar activamente en la misión global de Dios.
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
