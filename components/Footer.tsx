import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contacto" className="bg-slate-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-amber-500 flex items-center justify-center">
                <span className="text-2xl text-slate-900" style={{ fontFamily: "var(--font-display)" }}>V</span>
              </div>
              <h3 className="text-3xl text-white" style={{ fontFamily: "var(--font-display)" }}>
                Vista <span className="text-amber-400">Inmobiliaria</span>
              </h3>
            </div>
            <p className="text-slate-400 font-light">Propiedades exclusivas en Madrid. Especialistas en mercado premium desde 2009.</p>
          </div>

          <div>
            <h4 className="text-xs tracking-widest uppercase text-amber-400 mb-4">Zonas</h4>
            <ul className="space-y-2 text-slate-400 font-light">
              <li>Salamanca</li>
              <li>Chamberí</li>
              <li>La Moraleja</li>
              <li>Retiro</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-widest uppercase text-amber-400 mb-4">Contacto</h4>
            <ul className="space-y-3 text-slate-400 font-light">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Calle Velazquez 89, Madrid
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                +34 915 555 123
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                hola@vistainmobiliaria.es
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Bot 24/7 - Oficina L-V 9-19h
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-widest uppercase text-amber-400 mb-4">Powered by</h4>
            <a href="https://macdestudios.com" className="inline-block">
              <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 text-black font-bold px-4 py-2">
                MACD STUDIOS
              </div>
            </a>
            <p className="text-sm text-slate-500 mt-2 font-light">Automatización con IA para inmobiliarias</p>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-500 text-sm font-light">
          (c) 2026 Vista Inmobiliaria (DEMO MACD STUDIOS) - Sitio creado como demostración
        </div>
      </div>
    </footer>
  );
}
