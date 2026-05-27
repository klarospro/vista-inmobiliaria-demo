"use client";

import { motion } from "framer-motion";

const agentes = [
  { nombre: "Carlos Vega", rol: "Director Comercial", iniciales: "CV", zona: "Salamanca", anos: 15 },
  { nombre: "Maria Fernandez", rol: "Especialista Lujo", iniciales: "MF", zona: "La Moraleja", anos: 12 },
  { nombre: "David Soto", rol: "Agente Senior", iniciales: "DS", zona: "Chamberi", anos: 10 },
  { nombre: "Laura Perez", rol: "Especialista Inversion", iniciales: "LP", zona: "Madrid Centro", anos: 8 },
];

export default function Equipo() {
  return (
    <section id="equipo" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <div className="text-xs text-amber-600 tracking-[0.3em] uppercase mb-4">Nuestro equipo</div>
          <h2 className="text-5xl lg:text-6xl mb-4 text-slate-900 font-light" style={{ fontFamily: "var(--font-display)" }}>Expertos <span className="italic text-gradient-vista">a tu lado</span></h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {agentes.map((a, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center group">
              <div className="w-32 h-32 mx-auto mb-4 bg-slate-900 flex items-center justify-center group-hover:bg-amber-600 transition-colors">
                <span className="text-5xl text-amber-400 group-hover:text-white transition-colors" style={{ fontFamily: "var(--font-display)" }}>{a.iniciales}</span>
              </div>
              <h3 className="text-2xl text-slate-900 mb-1" style={{ fontFamily: "var(--font-display)" }}>{a.nombre}</h3>
              <div className="text-xs text-amber-600 tracking-widest uppercase mb-2">{a.rol}</div>
              <div className="text-sm text-slate-500">{a.zona}</div>
              <div className="text-sm text-slate-400 mt-2">{a.anos} anos de experiencia</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
