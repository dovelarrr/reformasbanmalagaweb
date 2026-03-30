import { MessageCircle, Phone } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const WHATSAPP_URL = "https://wa.me/34697567727?text=Hola%2C%20me%20gustaría%20solicitar%20un%20presupuesto";
const PHONE_URL = "tel:+34697567727";

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center pt-16">
    <div className="absolute inset-0">
      <img src={heroBg} alt="" className="h-full w-full object-cover" width={1920} height={1080} />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
    </div>
    <div className="container relative z-10 py-20">
      <div className="max-w-2xl animate-fade-in-up">
        <p className="mb-4 inline-block rounded-full bg-urgency px-4 py-1.5 text-sm font-bold text-accent-foreground">
          🔥 Plazas limitadas este mes
        </p>
        <h1 className="mb-6 text-4xl font-black leading-tight text-primary-foreground sm:text-5xl lg:text-6xl text-shadow-hero">
          ¿Necesitas una reforma?{" "}
          <span className="text-primary">Presupuesto rápido</span> y sin compromiso
        </h1>
        <p className="mb-10 text-lg text-primary-foreground/80 sm:text-xl">
          Te respondemos en menos de <strong className="text-primary-foreground">24 horas</strong>. Reformas de calidad en Málaga.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="animate-pulse-whatsapp inline-flex items-center justify-center gap-3 rounded-lg bg-whatsapp px-8 py-4 text-lg font-bold text-primary-foreground shadow-xl transition-transform hover:scale-105">
            <MessageCircle className="h-6 w-6" />
            Contactar por WhatsApp ahora
          </a>
          <a href={PHONE_URL} className="inline-flex items-center justify-center gap-3 rounded-lg border-2 border-primary-foreground/30 bg-primary-foreground/10 px-8 py-4 text-lg font-bold text-primary-foreground backdrop-blur-sm transition-colors hover:bg-primary-foreground/20">
            <Phone className="h-6 w-6" />
            Llamar ahora
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
