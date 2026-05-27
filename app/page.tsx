import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problemas from "@/components/Problemas";
import Propiedades from "@/components/Propiedades";
import BotCualificador from "@/components/BotCualificador";
import CalculadoraROI from "@/components/CalculadoraROI";
import Equipo from "@/components/Equipo";
import Testimonios from "@/components/Testimonios";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Problemas />
      <Propiedades />
      <BotCualificador />
      <CalculadoraROI />
      <Equipo />
      <Testimonios />
      <Footer />
    </main>
  );
}
