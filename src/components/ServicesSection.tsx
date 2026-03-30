import { Home, UtensilsCrossed, Bath, Paintbrush, Wrench, MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/34697567727?text=Hola%2C%20quiero%20un%20presupuesto%20para%20";

const services = [
  { icon: Home, title: "Reformas integrales", desc: "Transformamos tu hogar de principio a fin con los mejores materiales.", slug: "reforma%20integral" },
  { icon: UtensilsCrossed, title: "Cocinas", desc: "Cocinas modernas, funcionales y diseñadas a medida.", slug: "cocina" },
  { icon: Bath, title: "Baños", desc: "Renovación completa de baños con acabados de primera.", slug: "baño" },
  { icon: Paintbrush, title: "Pintura y acabados", desc: "Pintura profesional y acabados impecables en cada detalle.", slug: "pintura%20y%20acabados" },
  { icon: Wrench, title: "Reparaciones", desc: "Reparaciones rápidas y eficaces para tu vivienda.", slug: "reparación" },
];

const ServicesSection = () => (
  <section className="py-20 bg-background" id="servicios">
    <div className="container">
      <h2 className="mb-4 text-center text-3xl font-black text-foreground sm:text-4xl">
        Nuestros <span className="text-primary">servicios</span>
      </h2>
      <p className="mx-auto mb-12 max-w-xl text-center text-muted-foreground">
        Soluciones completas para tu hogar en Málaga
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <div key={i} className="group rounded-xl border border-border bg-card p-8 transition-all hover:shadow-xl hover:-translate-y-1">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
              <s.icon className="h-7 w-7 text-primary" />
            </div>
            <h3 className="mb-2 text-xl font-bold text-card-foreground">{s.title}</h3>
            <p className="mb-6 text-sm text-muted-foreground">{s.desc}</p>
            <a href={`${WHATSAPP_URL}${s.slug}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-whatsapp px-5 py-2.5 text-sm font-bold text-primary-foreground transition-transform hover:scale-105">
              <MessageCircle className="h-4 w-4" />
              Solicitar presupuesto
            </a>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
