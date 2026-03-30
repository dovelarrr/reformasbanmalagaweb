import { MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/34697567727?text=Hola%2C%20me%20gustaría%20solicitar%20un%20presupuesto";

const FinalCTA = () => (
  <section className="bg-dark py-20">
    <div className="container text-center">
      <h2 className="mb-4 text-3xl font-black text-primary-foreground sm:text-4xl">
        Habla ahora con un profesional y recibe tu presupuesto
      </h2>
      <p className="mx-auto mb-10 max-w-md text-primary-foreground/70">
        Sin compromiso. Respuesta garantizada en menos de 24 horas.
      </p>
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="animate-pulse-whatsapp inline-flex items-center gap-3 rounded-lg bg-whatsapp px-10 py-5 text-xl font-black text-primary-foreground shadow-2xl transition-transform hover:scale-110">
        <MessageCircle className="h-7 w-7" />
        Contactar por WhatsApp
      </a>
    </div>
  </section>
);

export default FinalCTA;
