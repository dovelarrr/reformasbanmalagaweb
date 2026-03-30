import BeforeAfterSlider from "./BeforeAfterSlider";
import antes1 from "@/assets/antes-1.jpg";
import antes2 from "@/assets/antes-2.jpg";
import antes3 from "@/assets/antes-3.jpg";
import antes5 from "@/assets/antes-5.jpg";
import antes6 from "@/assets/antes-6.jpg";
import antes7 from "@/assets/antes-7.jpg";
import despues1 from "@/assets/despues-1.jpg";
import despues2 from "@/assets/despues-2.jpg";
import despues3 from "@/assets/despues-3.jpg";
import despues5 from "@/assets/despues-5.jpg";
import despues6 from "@/assets/despues-6.jpg";
import despues7 from "@/assets/despues-7.jpg";

const projects = [
  { before: antes1, after: despues1, label: "Reforma completa de baño" },
  { before: antes2, after: despues2, label: "Renovación de salón" },
  { before: antes3, after: despues3, label: "Reforma de baño" },
  { before: antes5, after: despues5, label: "Reforma integral de baño" },
  { before: antes6, after: despues6, label: "Cambio de ducha" },
  { before: antes7, after: despues7, label: "Renovación completa de baño" },
];

const BeforeAfterSection = () => (
  <section className="py-20 bg-background" id="trabajos">
    <div className="container">
      <h2 className="mb-4 text-center text-3xl font-black text-foreground sm:text-4xl">
        Mira el <span className="text-primary">cambio real</span> en nuestros trabajos
      </h2>
      <p className="mx-auto mb-12 max-w-md text-center text-muted-foreground">
        Desliza para ver el antes y después
      </p>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <BeforeAfterSlider key={i} {...p} />
        ))}
      </div>
    </div>
  </section>
);

export default BeforeAfterSection;
