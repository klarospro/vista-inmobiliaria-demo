"use client";

import { motion } from "framer-motion";
import { MapPin, BedDouble, Bath, Square, Heart } from "lucide-react";
import Image from "next/image";

const propiedades = [
  {
    titulo: "Atico con terraza panoramica",
    zona: "Salamanca, Madrid",
    precio: "1.250.000",
    tipo: "Venta",
    habitaciones: 3,
    banos: 2,
    metros: 180,
    destacado: true,
    imagen: "/images/atico.jpg.jpg",
  },

  {
    titulo: "Piso reformado de lujo",
    zona: "Chamberi, Madrid",
    precio: "890.000",
    tipo: "Venta",
    habitaciones: 4,
    banos: 3,
    metros: 145,
    destacado: false,
    imagen: "/images/lujo.jpg.jpg",
  },

  {
    titulo: "Chalet con jardin privado",
    zona: "La Moraleja, Madrid",
    precio: "2.450.000",
    tipo: "Venta",
    habitaciones: 5,
    banos: 4,
    metros: 380,
    destacado: true,
    imagen: "/images/chalet.jpg.jpg",
  },

  {
    titulo: "Casa moderna premium",
    zona: "Retiro, Madrid",
    precio: "1.890.000",
    tipo: "Venta",
    habitaciones: 4,
    banos: 3,
    metros: 220,
    destacado: true,
    imagen: "/images/casa.jpg.jpg",
  },

  {
    titulo: "Loft moderno centrico",
    zona: "Malasana, Madrid",
    precio: "2.800",
    tipo: "Alquiler",
    habitaciones: 1,
    banos: 1,
    metros: 75,
    destacado: false,
    imagen: "/images/atico.jpg.jpg",
  },

  {
    titulo: "Vivienda historica reformada",
    zona: "La Latina, Madrid",
    precio: "650.000",
    tipo: "Venta",
    habitaciones: 3,
    banos: 2,
    metros: 110,
    destacado: false,
    imagen: "/images/lujo.jpg.jpg",
  },
];

export default function Propiedades() {
  return (
    <section id="propiedades" className="py-24 bg-stone-50">

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >

          <div className="text-xs text-amber-600 tracking-[0.3em] uppercase mb-4">
            Seleccion exclusiva
          </div>

          <h2
            className="text-5xl lg:text-6xl mb-4 text-slate-900 font-light"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Propiedades{" "}
            <span className="italic text-gradient-vista">
              destacadas
            </span>
          </h2>

          <p className="text-xl text-slate-600 font-light">
            Las mejores oportunidades del momento en Madrid
          </p>

        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {propiedades.map((p, i) => (

            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="group bg-white shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden rounded-2xl"
            >

              {/* IMAGEN */}
              <div className="relative aspect-[4/3] overflow-hidden">

                <Image
                  src={p.imagen}
                  alt={p.titulo}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-700"
                />

                {p.destacado && (
                  <div className="absolute top-4 left-4 bg-amber-500 text-slate-900 text-xs tracking-widest uppercase px-3 py-1 font-bold rounded">
                    Destacado
                  </div>
                )}

                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm w-10 h-10 rounded-full flex items-center justify-center cursor-pointer hover:bg-white transition-colors">
                  <Heart className="w-5 h-5 text-slate-700" />
                </div>

                <div className="absolute bottom-4 left-4 bg-slate-900/90 text-white text-xs tracking-widest uppercase px-3 py-1 rounded">
                  {p.tipo}
                </div>

              </div>

              {/* CONTENIDO */}
              <div className="p-6">

                <div className="flex items-center gap-2 text-xs text-amber-600 tracking-widest uppercase mb-2">
                  <MapPin className="w-3 h-3" />
                  {p.zona}
                </div>

                <h3
                  className="text-2xl text-slate-900 mb-4"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {p.titulo}
                </h3>

                <div className="flex items-center gap-4 text-sm text-slate-600 mb-4">

                  <div className="flex items-center gap-1">
                    <BedDouble className="w-4 h-4" />
                    {p.habitaciones} hab
                  </div>

                  <div className="flex items-center gap-1">
                    <Bath className="w-4 h-4" />
                    {p.banos} baños
                  </div>

                  <div className="flex items-center gap-1">
                    <Square className="w-4 h-4" />
                    {p.metros}m²
                  </div>

                </div>

                <div className="flex items-end justify-between border-t border-stone-200 pt-4">

                  <div>

                    <div
                      className="text-3xl text-amber-600 font-light"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      EUR {p.precio}
                    </div>

                    {p.tipo === "Alquiler" && (
                      <div className="text-xs text-slate-500">
                        /mes
                      </div>
                    )}

                  </div>

                  <button className="bg-slate-900 hover:bg-slate-800 text-white text-xs tracking-widest uppercase px-4 py-2 transition-colors rounded">
                    Ver mas
                  </button>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}
