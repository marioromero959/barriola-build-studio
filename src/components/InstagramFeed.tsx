import { Instagram } from "lucide-react";
import { motion } from "framer-motion";
import logo from "@/assets/avatar-barriola.png";

const PERFIL = "https://www.instagram.com/barriolaconstructora/";
const MENSAJE = "https://ig.me/m/barriolaconstructora";

const stats = [
  { valor: "344", etiqueta: "publicaciones" },
  { valor: "1.937", etiqueta: "seguidores" },
  { valor: "586", etiqueta: "seguidos" },
];

const InstagramFeed = () => {
  return (
    <section className="py-24 bg-pearl">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-3 mb-3"
        >
          <Instagram className="text-primary" size={24} />
          <p className="text-primary font-semibold text-sm tracking-widest uppercase">Instagram</p>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-2xl md:text-3xl font-bold text-foreground text-center mb-10"
        >
          Seguinos en{" "}
          <a href={PERFIL} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
            @barriolaconstructora
          </a>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mx-auto max-w-xl rounded-lg border border-white/10 bg-black p-5 text-white"
        >
          <div className="flex items-center gap-4 sm:gap-6 mb-4">
            <div className="shrink-0 rounded-full p-[3px] bg-[linear-gradient(45deg,#f9ce34,#ee2a7b,#6228d7)]">
              <img
                src={logo}
                alt="Barriola Constructora"
                width={88}
                height={88}
                loading="lazy"
                className="block h-[4.75rem] w-[4.75rem] sm:h-[5.5rem] sm:w-[5.5rem] rounded-full border-[3px] border-black bg-[#1a1a1a] object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-lg font-semibold tracking-tight mb-3">@barriolaconstructora</p>
              <ul className="flex gap-5">
                {stats.map((s) => (
                  <li key={s.etiqueta} className="flex flex-col items-center text-center">
                    <strong className="text-base font-semibold leading-tight">{s.valor}</strong>
                    <span className="text-xs sm:text-[0.8rem] text-white/85 leading-tight">{s.etiqueta}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mb-4 text-sm leading-snug">
            <p className="font-semibold mb-1">Empresa de construcción</p>
            <p className="text-white/90">
              Contacto: 3444468203
              <br />
              Obras Viales
              <br />
              Obras Hidráulicas
              <br />
              Obras Civiles
              <br />
              Movimiento de Suelos
              <br />
              Fabrica de tubos de hormigón premoldeado
            </p>
            <p className="mt-1 text-white/55">Av. de la Soberania 315, Gualeguay, Entre Rios 2840</p>
          </div>

          <div className="flex gap-2">
            <a
              href={PERFIL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex min-h-8 items-center justify-center rounded-lg bg-[#0095f6] px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
            >
              Seguir
            </a>
            <a
              href={MENSAJE}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex min-h-8 items-center justify-center rounded-lg bg-[#363636] px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
            >
              Mensaje
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InstagramFeed;
