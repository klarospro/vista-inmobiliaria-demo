"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-xl shadow-md" : "bg-transparent"}`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-slate-900 flex items-center justify-center">
              <span className="text-amber-500 text-2xl" style={{ fontFamily: "var(--font-display)" }}>V</span>
            </div>
            <div>
              <div className="text-2xl tracking-wide text-slate-900" style={{ fontFamily: "var(--font-display)" }}>
                Vista <span className="text-amber-600">Inmobiliaria</span>
              </div>
              <div className="text-xs text-slate-500 tracking-widest uppercase">Propiedades exclusivas</div>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-8">
            <a href="#propiedades" className="text-slate-700 hover:text-amber-600 font-medium transition-colors">Propiedades</a>
            <a href="#cualificar" className="text-slate-700 hover:text-amber-600 font-medium transition-colors">Buscar</a>
            <a href="#equipo" className="text-slate-700 hover:text-amber-600 font-medium transition-colors">Equipo</a>
            <a href="#contacto" className="text-slate-700 hover:text-amber-600 font-medium transition-colors">Contacto</a>
          </div>

          <a
            href="#cualificar"
            className="hidden lg:inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-medium px-6 py-3 transition-colors"
          >
            <Phone className="w-4 h-4" />
            Hablar con agente
          </a>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-slate-900 p-2"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden py-6 border-t border-slate-100 bg-white"
          >
            <div className="flex flex-col gap-4">
              <a href="#propiedades" onClick={() => setMobileOpen(false)} className="text-slate-700 hover:text-amber-600 font-medium py-2">Propiedades</a>
              <a href="#cualificar" onClick={() => setMobileOpen(false)} className="text-slate-700 hover:text-amber-600 font-medium py-2">Buscar</a>
              <a href="#equipo" onClick={() => setMobileOpen(false)} className="text-slate-700 hover:text-amber-600 font-medium py-2">Equipo</a>
              <a href="#contacto" onClick={() => setMobileOpen(false)} className="text-slate-700 hover:text-amber-600 font-medium py-2">Contacto</a>
              <a href="#cualificar" onClick={() => setMobileOpen(false)} className="inline-flex items-center justify-center gap-2 bg-slate-900 text-white font-medium px-6 py-3 mt-2">
                <Phone className="w-4 h-4" />
                Hablar con agente
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
