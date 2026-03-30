import { Phone, MessageCircle } from "lucide-react";
import logoBan from "@/assets/logo-ban.png";

const WHATSAPP_URL = "https://wa.me/34697567727?text=Hola%2C%20me%20gustaría%20solicitar%20un%20presupuesto";
const PHONE_URL = "tel:+34697567727";

const StickyHeader = () => (
  <header className="fixed top-0 left-0 right-0 z-50 bg-muted/95 backdrop-blur-sm shadow-lg">
    <div className="container flex items-center justify-between py-2">
      <div className="flex items-center gap-3">
        <img src={logoBan} alt="Reformas Ban Málaga" className="h-14 w-auto" />
        <span className="hidden sm:block text-sm font-semibold text-foreground">
          ⚡ Respuesta rápida
        </span>
      </div>
      <div className="flex items-center gap-2">
        <a href={PHONE_URL} className="flex items-center gap-1.5 rounded-md bg-[hsl(220,100%,50%)] px-3 py-1.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-[hsl(220,100%,45%)]">
          <Phone className="h-4 w-4" />
          <span className="hidden sm:inline">697 56 77 27</span>
        </a>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-md bg-whatsapp px-3 py-1.5 text-sm font-bold text-primary-foreground transition-transform hover:scale-105">
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
    </div>
  </header>
);

export default StickyHeader;
