"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

export default function CalculadoraROI() {
  const [leadsMes, setLeadsMes] = useState(80);
  const [precioMedio, setPrecioMedio] = useState(450000);

  const leadsCualificados = Math.round(leadsMes * 0.15);
  const cierresEstimados = Math.round(leadsCualificados * 0.08);
  const comisionMedia = precioMedio * 0.03;
  const ingresoMensual = cierresEstimados * comisionMedia;
  const ingresoAnual = ingresoMensual * 12;

  return (
    <section className="py-24 bg-stone-50">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <div className="text-xs text-amber-600 tracking-[0.3em] uppercase mb-4">Para inmobiliarias</div>
          <h2 className="text-5xl lg:text-6xl mb-4 text-slate-900 font-light" style={{ fontFamily: "var(--font-display)" }}>
            Tu <span className="italic text-gradient-vista">potencial</span> con Vista
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 shadow-xl">
            <h3 className="text-3xl mb-6 text-slate-900" style={{ fontFamily: "var(--font-display)" }}>Tus numeros</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-xs tracking-widest uppercase text-slate-600 mb-3">Leads al mes</label>
                <input type="range" min="20" max="300" value={leadsMes} onChange={(e) => setLeadsMes(Number(e.target.value))} className="w-full accent-amber-600" />
                <div className="text-4xl text-slate-900 font-light mt-2" style={{ fontFamily: "var(--font-display)" }}>{leadsMes} leads</div>
              </div>
              <div>
                <label className="block text-xs tracking-widest uppercase text-slate-600 mb-3">Precio medio propiedad (EUR)</label>
                <input type="range" min="150000" max="2000000" step="50000" value={precioMedio} onChange={(e) => setPrecioMedio(Number(e.target.value))} className="w-full accent-amber-600" />
                <div className="text-4xl text-slate-900 font-light mt-2" style={{ fontFamily: "var(--font-display)" }}>{precioMedio.toLocaleString()} EUR</div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 text-white p-8 shadow-xl">
            <h3 className="text-3xl mb-6 text-amber-400" style={{ fontFamily: "var(--font-display)" }}>Tu potencial</h3>
            <div className="space-y-6">
              <div>
                <div className="text-xs tracking-widest uppercase text-slate-400">Leads cualificados</div>
                <div className="text-5xl font-light" style={{ fontFamily: "var(--font-display)" }}>{leadsCualificados}</div>
              </div>
              <div className="h-px bg-white/20"></div>
              <div>
                <div className="text-xs tracking-widest uppercase text-slate-400">Cierres estimados</div>
                <div className="text-5xl font-light text-amber-400" style={{ fontFamily: "var(--font-display)" }}>{cierresEstimados}</div>
              </div>
              <div className="bg-amber-500/20 border border-amber-500/30 p-6 mt-6">
                <div className="flex items-center gap-2 mb-2 text-amber-400">
                  <TrendingUp className="w-5 h-5" />
                  <span className="text-xs tracking-widest uppercase">Ingreso adicional</span>
                </div>
                <div className="text-4xl font-light" style={{ fontFamily: "var(--font-display)" }}>{ingresoMensual.toLocaleString()} EUR/mes</div>
                <div className="text-2xl font-light text-amber-400 mt-2" style={{ fontFamily: "var(--font-display)" }}>{ingresoAnual.toLocaleString()} EUR/ano</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
