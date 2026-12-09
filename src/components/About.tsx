import { motion } from "framer-motion";
import teamImg from "@/assets/excavadora-barriola-margen-rio.webp";

const hitos = [
  { anio: "2010", texto: "Nace en Gualeguay con movimiento de suelo y mantenimiento de caminos rurales." },
  { anio: "2013", texto: "Se consolida como empresa familiar y suma maquinaria para obras de mayor escala." },
  { anio: "Hoy", texto: "Obras viales, hidráulicas y urbanas, públicas y privadas, con oficinas, taller y obrador propios." },
];

const About = () => {
  return (
    <section id="estudio" className="py-24 bg-pearl">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden"
          >
            <img
              src={teamImg}
              alt="Excavadora de Barriola Constructora trabajando junto al río en Gualeguay, Entre Ríos"
              width={1600}
              height={900}
              className="w-full h-[320px] md:h-[460px] object-cover"
              loading="lazy"
            />
            <div className="absolute bottom-0 left-0 bg-primary text-primary-foreground px-5 py-3">
              <p className="text-2xl font-black leading-none">+15 años</p>
              <p className="text-xs font-semibold tracking-widest uppercase">de trayectoria</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">Nosotros</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-5">Nuestra historia</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Una constructora familiar de Gualeguay que creció obra tras obra, con criterio técnico de ingeniería y
              arquitectura y un parque de maquinaria propio en constante crecimiento.
            </p>

            <ul className="space-y-5">
              {hitos.map((h) => (
                <li key={h.anio} className="flex gap-5 items-start border-l-2 border-primary pl-5">
                  <span className="text-xl font-black text-foreground w-14 shrink-0">{h.anio}</span>
                  <span className="text-muted-foreground text-sm leading-relaxed">{h.texto}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
