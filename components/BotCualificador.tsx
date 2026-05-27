"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, MessageCircle, CheckCircle2 } from "lucide-react";

type Mensaje = { tipo: "bot" | "user"; texto: string; opciones?: string[]; };
type Paso = "saludo" | "zona" | "habitaciones" | "presupuesto" | "urgencia" | "nombre" | "telefono" | "confirmar" | "exito";

export default function BotCualificador() {
  const [mensajes, setMensajes] = useState<Mensaje[]>([]);
  const [paso, setPaso] = useState<Paso>("saludo");
  const [input, setInput] = useState("");
  const [escribiendo, setEscribiendo] = useState(false);
  const [datos, setDatos] = useState({ tipo: "", zona: "", habitaciones: "", presupuesto: "", urgencia: "", nombre: "", telefono: "" });
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTimeout(() => {
      addBotMessage("Buenas! Soy Sofia, asistente de Vista Inmobiliaria. Te ayudo a encontrar tu hogar perfecto en 3 minutos. Estas buscando comprar o alquilar?", ["Comprar", "Alquilar", "Invertir", "Solo curiosear"]);
    }, 800);
  }, []);

  useEffect(() => { chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight, behavior: "smooth" }); }, [mensajes, escribiendo]);

  const addBotMessage = (texto: string, opciones?: string[]) => {
    setEscribiendo(true);
    setTimeout(() => { setEscribiendo(false); setMensajes(prev => [...prev, { tipo: "bot", texto, opciones }]); }, 1100);
  };

  const addUserMessage = (texto: string) => { setMensajes(prev => [...prev, { tipo: "user", texto }]); };

  const handleOpcion = (opcion: string) => {
    addUserMessage(opcion);
    switch (paso) {
      case "saludo":
        setDatos(d => ({ ...d, tipo: opcion }));
        setPaso("zona");
        addBotMessage("Excelente eleccion. En que zona te gustaria?", ["Salamanca", "Chamberi", "Retiro", "La Moraleja", "Otra"]);
        break;
      case "zona":
        setDatos(d => ({ ...d, zona: opcion }));
        setPaso("habitaciones");
        addBotMessage("Cuantas habitaciones necesitas?", ["1 hab", "2 hab", "3 hab", "4+ hab"]);
        break;
      case "habitaciones":
        setDatos(d => ({ ...d, habitaciones: opcion }));
        setPaso("presupuesto");
        addBotMessage("Cual es tu presupuesto aproximado?", ["Hasta 500K EUR", "500K-1M EUR", "1M-2M EUR", "Mas de 2M EUR"]);
        break;
      case "presupuesto":
        setDatos(d => ({ ...d, presupuesto: opcion }));
        setPaso("urgencia");
        addBotMessage("Cuando te gustaria mudarte?", ["Este mes", "1-3 meses", "3-6 meses", "Sin urgencia"]);
        break;
      case "urgencia":
        setDatos(d => ({ ...d, urgencia: opcion }));
        setPaso("nombre");
        addBotMessage("Perfecto. He preseleccionado 12 propiedades que encajan contigo. Cual es tu nombre?");
        break;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    addUserMessage(input);
    const valor = input.trim();
    setInput("");
    if (paso === "nombre") {
      setDatos(d => ({ ...d, nombre: valor }));
      setPaso("telefono");
      addBotMessage(`Encantada ${valor.split(" ")[0]}. Cual es tu telefono?`);
    } else if (paso === "telefono") {
      setDatos(d => ({ ...d, telefono: valor }));
      setPaso("confirmar");
      setTimeout(() => {
        addBotMessage(`Resumen:\n\nTipo: ${datos.tipo}\nZona: ${datos.zona}\nHabitaciones: ${datos.habitaciones}\nPresupuesto: ${datos.presupuesto}\nUrgencia: ${datos.urgencia}\nNombre: ${datos.nombre}\nTelefono: ${valor}\n\nConfirmamos?`, ["Si, enviar", "Modificar"]);
      }, 500);
    }
  };

  const handleConfirmar = (opcion: string) => {
    addUserMessage(opcion);
    if (opcion.includes("Si")) {
      setPaso("exito");
      setTimeout(() => { addBotMessage(`BUSQUEDA CONFIRMADA!\n\nReferencia: VST-${Math.floor(Math.random() * 90000) + 10000}\n\nTu agente te llamara en menos de 24h con una seleccion personalizada.\n\nGracias por confiar en Vista Inmobiliaria.`); }, 500);
    }
  };

  const ultimoMensaje = mensajes[mensajes.length - 1];

  return (
    <section id="cualificar" className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/30 text-amber-300 px-4 py-2 mb-4">
            <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span></span>
            <span className="text-xs tracking-widest uppercase">Sofia disponible</span>
          </div>
          <h2 className="text-5xl lg:text-6xl mb-4 font-light" style={{ fontFamily: "var(--font-display)" }}>Encuentra tu hogar<br /><span className="italic text-amber-400">en 3 minutos.</span></h2>
        </motion.div>

        <div className="bg-white shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-6 text-white">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-amber-500 flex items-center justify-center"><MessageCircle className="w-6 h-6 text-slate-900" /></div>
              <div>
                <div className="font-medium text-lg">Sofia - Vista Inmobiliaria</div>
                <div className="text-sm text-slate-300 flex items-center gap-2"><span className="w-2 h-2 bg-green-400 rounded-full"></span>En linea</div>
              </div>
            </div>
          </div>

          <div ref={chatRef} className="h-96 overflow-y-auto p-6 space-y-4 bg-stone-50">
            <AnimatePresence>
              {mensajes.map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex ${m.tipo === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] px-5 py-3 ${m.tipo === "user" ? "bg-slate-900 text-white" : "bg-white border border-slate-200 text-slate-900 shadow-sm"}`}>
                    <p className="whitespace-pre-line text-sm">{m.texto}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {escribiendo && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                <div className="bg-white border border-slate-200 px-5 py-3 flex gap-1">
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                </div>
              </motion.div>
            )}

            {!escribiendo && ultimoMensaje?.opciones && paso !== "exito" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-wrap gap-2">
                {ultimoMensaje.opciones.map((op, i) => (
                  <button key={i} onClick={() => paso === "confirmar" ? handleConfirmar(op) : handleOpcion(op)} className="bg-white border border-slate-300 hover:border-amber-500 hover:bg-amber-50 text-slate-900 px-4 py-2 text-sm transition-all">{op}</button>
                ))}
              </motion.div>
            )}

            {paso === "exito" && (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex justify-center mt-6">
                <div className="bg-amber-50 border border-amber-200 p-6 text-center max-w-md">
                  <CheckCircle2 className="w-12 h-12 text-amber-600 mx-auto mb-3" />
                  <div className="font-medium text-amber-900" style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem" }}>Bienvenido a Vista</div>
                </div>
              </motion.div>
            )}
          </div>

          {(paso === "nombre" || paso === "telefono") && !escribiendo && (
            <form onSubmit={handleSubmit} className="p-4 border-t border-slate-200 bg-white">
              <div className="flex gap-2">
                <input type={paso === "telefono" ? "tel" : "text"} value={input} onChange={(e) => setInput(e.target.value)} placeholder={paso === "telefono" ? "Tu telefono..." : "Tu nombre..."} className="flex-1 bg-stone-50 border border-slate-300 px-5 py-3 focus:outline-none focus:border-amber-500 text-slate-900" autoFocus />
                <button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-3 transition-colors"><Send className="w-5 h-5" /></button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
