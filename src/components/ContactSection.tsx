import { useState } from "react";
import { MessageCircle, Phone } from "lucide-react";

const PHONE_URL = "tel:+34697567727";

const ContactSection = () => {
  const [form, setForm] = useState({ nombre: "", mensaje: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hola, soy ${form.nombre}. ${form.mensaje}`;
    window.open(`https://wa.me/34697567727?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section className="py-20 bg-background" id="contacto">
      <div className="container max-w-lg">
        <h2 className="mb-4 text-center text-3xl font-black text-foreground sm:text-4xl">
          Solicita tu <span className="text-primary">presupuesto</span>
        </h2>
        <p className="mx-auto mb-10 text-center text-muted-foreground">Rellena el formulario y te contactamos por WhatsApp</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" required placeholder="Tu nombre" value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} className="w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
          <textarea placeholder="¿Qué necesitas?" value={form.mensaje} onChange={e => setForm({ ...form, mensaje: e.target.value })} rows={3} className="w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
          <button type="submit" className="animate-pulse-whatsapp flex w-full items-center justify-center gap-3 rounded-lg bg-whatsapp px-6 py-4 text-lg font-bold text-primary-foreground shadow-lg transition-transform hover:scale-105">
            <MessageCircle className="h-6 w-6" />
            Solicitar presupuesto
          </button>
        </form>
        <div className="mt-6 flex justify-center gap-4">
          <a href="https://wa.me/34697567727" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-lg bg-whatsapp px-5 py-2.5 text-sm font-bold text-primary-foreground transition-transform hover:scale-105">
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
          <a href={PHONE_URL} className="flex items-center gap-2 rounded-lg bg-foreground px-5 py-2.5 text-sm font-bold text-primary-foreground transition-transform hover:scale-105">
            <Phone className="h-4 w-4" /> Llamar
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
