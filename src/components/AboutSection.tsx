import { CheckCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import equipoImg from "@/assets/equipo.png";

const points = [
  "Profesionalidad y seriedad en cada proyecto",
  "Materiales de primera calidad",
  "Comunicación constante con el cliente",
  "Presupuestos cerrados sin sorpresas",
  "Limpieza y orden durante la obra",
  "Garantía de satisfacción",
];

const AboutSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-muted py-16 overflow-hidden">
      <div className="container">
        <div className={`mb-10 text-center transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <h2 className="text-3xl font-black text-foreground sm:text-4xl">Sobre Nosotros</h2>
          <p className="mt-2 text-lg font-medium text-primary">Tu equipo de confianza en Málaga</p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          {/* Image */}
          <div className={`transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}>
            <img
              src={equipoImg}
              alt="Equipo de Reformas Ban trabajando"
              className="w-full rounded-xl shadow-lg object-cover max-h-[420px]"
              width={800}
              height={500}
            />
          </div>

          {/* Text */}
          <div className={`transition-all duration-700 delay-300 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}>
            <p className="mb-6 text-muted-foreground leading-relaxed">
              En Reformas y Obras Ban llevamos años transformando viviendas en Málaga. Somos un equipo cercano y profesional que entiende que tu hogar es lo más importante. Nos involucramos en cada proyecto como si fuera nuestro, cuidando cada detalle hasta lograr resultados impecables.
            </p>
            <ul className="space-y-3">
              {points.map((p, i) => (
                <li
                  key={i}
                  className={`flex items-start gap-3 transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                  style={{ transitionDelay: `${400 + i * 100}ms` }}
                >
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm font-medium text-foreground">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
