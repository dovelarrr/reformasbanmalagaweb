import { MessageCircle, Phone } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/34697567727?text=Hola%2C%20me%20gustaría%20solicitar%20un%20presupuesto";
const PHONE_URL = "tel:+34697567727";

const UrgencyCTA = () => (
  <section className="bg-urgency py-12">
    <div className="container text-center">
      <h2 className="mb-2 text-2xl font-black text-accent-foreground sm:text-3xl">
        🚨 Plazas limitadas este mes
      </h2>
      <p className="mb-8 text-accent-foreground/90">No te quedes sin tu reforma. Contacta ahora.</p>
      <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="animate-pulse-whatsapp inline-flex items-center gap-3 rounded-lg bg-whatsapp px-8 py-4 text-lg font-bold text-primary-foreground shadow-xl transition-transform hover:scale-105">
          <MessageCircle className="h-6 w-6" />
          WhatsApp
        </a>
        <a href={PHONE_URL} className="inline-flex items-center gap-3 rounded-lg bg-foreground px-8 py-4 text-lg font-bold text-primary-foreground transition-transform hover:scale-105">
          <Phone className="h-6 w-6" />
          Llamar ahora
        </a>
      </div>
    </div>
  </section>
);

export default UrgencyCTA;
