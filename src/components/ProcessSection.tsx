import { MessageCircle, FileText, Hammer } from "lucide-react";

const steps = [
  { icon: MessageCircle, num: "1", title: "Contactas por WhatsApp", desc: "Escríbenos y cuéntanos qué necesitas" },
  { icon: FileText, num: "2", title: "Te damos presupuesto", desc: "Sin compromiso, rápido y detallado" },
  { icon: Hammer, num: "3", title: "Empezamos la obra", desc: "Nos ponemos manos a la obra de inmediato" },
];

const ProcessSection = () => (
  <section className="py-20 bg-muted">
    <div className="container">
      <h2 className="mb-4 text-center text-3xl font-black text-foreground sm:text-4xl">
        Así de <span className="text-primary">fácil</span>
      </h2>
      <p className="mx-auto mb-14 max-w-md text-center text-muted-foreground">En 3 simples pasos empezamos tu reforma</p>
      <div className="grid gap-10 sm:grid-cols-3">
        {steps.map((s, i) => (
          <div key={i} className="relative flex flex-col items-center text-center animate-fade-in-up" style={{ animationDelay: `${i * 0.2}s` }}>
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
              <s.icon className="h-9 w-9" />
            </div>
            <span className="absolute -top-2 right-1/2 translate-x-10 flex h-8 w-8 items-center justify-center rounded-full bg-urgency text-sm font-black text-accent-foreground">{s.num}</span>
            <h3 className="mb-2 text-lg font-bold text-foreground">{s.title}</h3>
            <p className="text-sm text-muted-foreground">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ProcessSection;
