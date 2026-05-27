"use client";

import { motion } from "framer-motion";
import { Clock, Users, AlertCircle } from "lucide-react";

const problemas = [
  {
    icon: Clock,
    titulo: "Buscas y no encuentras tiempo?",
    descripcion: "Sabemos que comprar piso lleva semanas. Nuestro bot cualifica tu busqueda en 3 min y te muestra solo lo relevante.",
  },
  {
    icon: AlertCircle,
    titulo: "Cansado de visitas sin sentido?",
    descripcion: "Solo te ensenamos propiedades que cumplen TUS criterios. Sin perder fines de semana en visitas inutiles.",
  },
  {
    icon: Users,
    titulo: "Te tratan como un numero mas?",
    descripcion: "Cada cliente tiene un agente dedicado. Conocemos tu historial, tus preferencias, tus tiempos. Atencion premium.",
  },
];

export default function Problemas() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-xs text-amber-600 tracking-[0.3em] uppercase mb-4">Nuestra diferencia</div>
          <h2 className="text-5xl lg:text-6xl mb-4 text-slate-900 font-light" style={{ fontFamily: "var(--font-display)" }}>
            Una <span className="italic text-gradient-vista">experiencia</span> distinta.
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto font-light">
            Porque encontrar tu hogar no deberia ser estresante.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12">
          {problemas.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group"
            >
              <div className="w-16 h-16 bg-slate-900 flex items-center justify-center mb-6 group-hover:bg-amber-600 transition-colors">
                <p.icon className="w-7 h-7 text-amber-400 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl mb-4 text-slate-900" style={{ fontFamily: "var(--font-display)" }}>{p.titulo}</h3>
              <p className="text-slate-600 leading-relaxed font-light">{p.descripcion}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
