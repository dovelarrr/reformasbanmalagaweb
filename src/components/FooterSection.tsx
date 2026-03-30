import { Phone, MessageCircle, MapPin } from "lucide-react";

const FooterSection = () => (
  <footer className="bg-foreground py-10">
    <div className="container text-center">
      <div className="mb-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <span className="flex items-center gap-2 text-sm text-primary-foreground/70">
          <Phone className="h-4 w-4" /> +34 697 56 77 27
        </span>
        <span className="flex items-center gap-2 text-sm text-primary-foreground/70">
          <MessageCircle className="h-4 w-4" /> WhatsApp disponible
        </span>
        <span className="flex items-center gap-2 text-sm text-primary-foreground/70">
          <MapPin className="h-4 w-4" /> Málaga
        </span>
      </div>
      <p className="text-xs text-primary-foreground/40">
        © 2026 Reformas Y Obras Ban Málaga. Todos los derechos reservados.
      </p>
    </div>
  </footer>
);

export default FooterSection;
