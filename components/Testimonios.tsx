"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonios = [
  { nombre: "Eduardo Martin", edad: 42, comentario: "El bot me cualifico en 3 minutos. Mi agente me llamo al dia siguiente con 8 propiedades perfectas. Compre en 2 semanas.", rating: 5, propiedad: "Atico Salamanca - 1.250.000 EUR" },
  { nombre: "Cristina Lopez", edad: 35, comentario: "Llevaba 6 meses buscando con otra inmobiliaria. Con Vista encontre mi casa en 3 semanas. Conocen el mercado.", rating: 5, propiedad: "Chalet La Moraleja - 1.890.000 EUR" },
  { nombre: "Javier Romero", edad: 51, comentario: "Inversor desde hace 10 anos. Vista es la unica inmobiliaria que entiende mis criterios. ROI excelente.", rating: 5, propiedad: "Cartera inversion - 4.500.000 EUR" },
];

export default function Testimonios() {
  return (
    <section id="testimonios" className="py-24 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <div className="text-xs text-amber-400 tracking-[0.3em] uppercase mb-4">Clientes Vista</div>
          <h2 className="text-5xl lg:text-6xl mb-4 font-light" style={{ fontFamily: "var(--font-display)" }}>Historias de <span className="italic text-amber-400">exito</span></h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonios.map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="bg-white/5 backdrop-blur-md border border-white/10 p-8 relative">
              <Quote className="w-10 h-10 text-amber-400 mb-4 opacity-50" />
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, idx) => (<Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />))}
              </div>
              <p className="mb-6 leading-relaxed font-light text-lg">{t.comentario}</p>
              <div className="border-t border-white/10 pt-4">
                <div className="font-medium">{t.nombre}, {t.edad} anos</div>
                <div className="text-xs text-amber-400 tracking-widest uppercase mt-1">{t.propiedad}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
