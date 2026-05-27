"use client";

import { motion } from "framer-motion";
import { Building2, Award, Users, ArrowRight, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-stone-50 pt-20">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-900"></div>
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-amber-100 rounded-full opacity-50 blur-3xl"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-white border border-amber-200 text-amber-700 px-4 py-2 mb-8 shadow-sm"
          >
            <Award className="w-4 h-4" />
            <span className="text-xs tracking-widest uppercase font-medium">Inmobiliaria Premium Madrid</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl sm:text-7xl lg:text-8xl leading-none mb-6 text-slate-900 font-light"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Tu hogar<br />
            <span className="italic text-gradient-vista">soñado</span><br />
            te espera.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-600 mb-10 leading-relaxed max-w-xl font-light"
          >
            Especialistas en propiedades exclusivas en Madrid. Nuestro asistente IA 
            cualifica tu búsqueda en <strong className="text-slate-900">3 minutos</strong> y 
            agendamos visita en menos de 24h.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#cualificar"
              className="group inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-medium px-8 py-4 transition-colors"
            >
              Encontrar mi hogar
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#propiedades"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-stone-100 text-slate-900 font-medium px-8 py-4 border border-slate-300 transition-colors"
            >
              Ver propiedades
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-3 gap-8 max-w-md border-t border-slate-200 pt-8"
          >
            <div>
              <div className="text-4xl text-slate-900 font-light" style={{ fontFamily: "var(--font-display)" }}>
                +180
              </div>
              <div className="text-xs text-slate-500 tracking-widest uppercase mt-1">Propiedades</div>
            </div>
            <div>
              <div className="text-4xl text-slate-900 font-light" style={{ fontFamily: "var(--font-display)" }}>
                15
              </div>
              <div className="text-xs text-slate-500 tracking-widest uppercase mt-1">Años exp.</div>
            </div>
            <div>
              <div className="text-4xl text-amber-600 font-light" style={{ fontFamily: "var(--font-display)" }}>
                4.9
              </div>
              <div className="text-xs text-slate-500 tracking-widest uppercase mt-1">Valoración</div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative hidden lg:block"
        >
          <div className="relative aspect-[3/4] w-full">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-100 to-stone-200 overflow-hidden">
              <div className="absolute inset-8 bg-white/10 backdrop-blur-sm border border-white/20"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Building2 className="w-48 h-48 text-amber-700 opacity-30" strokeWidth={0.5} />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -bottom-8 -left-12 bg-white shadow-xl p-6 max-w-xs border-l-4 border-amber-500"
            >
              <div className="flex items-center gap-2 mb-2 text-amber-600">
                <MapPin className="w-4 h-4" />
                <div className="text-xs tracking-widest uppercase">Salamanca, Madrid</div>
              </div>
              <div className="text-2xl text-slate-900 mb-2" style={{ fontFamily: "var(--font-display)" }}>
                Ático con terraza
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl text-amber-600 font-light" style={{ fontFamily: "var(--font-display)" }}>€1.250.000</span>
              </div>
              <div className="text-xs text-slate-500 mt-2">180m² · 3 hab · 2 baños</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 }}
              className="absolute -top-4 -right-4 bg-slate-900 text-white shadow-xl p-5"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-amber-500 flex items-center justify-center">
                  <Users className="w-6 h-6 text-slate-900" />
                </div>
                <div>
                  <div className="text-xs tracking-widest uppercase opacity-70">Agente</div>
                  <div className="font-medium">Disponible 24/7</div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
