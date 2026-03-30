import { CheckCircle, Users, ThumbsUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const stats = [
  { icon: Users, label: "Clientes satisfechos", target: 200, prefix: "+" },
  { icon: CheckCircle, label: "Trabajos finalizados correctamente", target: 350, prefix: "+" },
  { icon: ThumbsUp, label: "Seriedad y compromiso", target: 100, suffix: "%" },
];

function useCountUp(target: number, duration = 1500) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            setCount(Math.floor(progress * target));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return { count, ref };
}

const SocialProof = () => (
  <section className="bg-muted py-12">
    <div className="container">
      <div className="grid gap-8 sm:grid-cols-3">
        {stats.map((s, i) => {
          const { count, ref } = useCountUp(s.target);
          return (
            <div key={i} ref={ref} className="flex flex-col items-center text-center animate-fade-in-up" style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <s.icon className="h-8 w-8 text-primary" />
              </div>
              <span className="text-3xl font-black text-foreground">
                {s.prefix ?? ""}{count}{s.suffix ?? ""}
              </span>
              <span className="mt-1 text-sm font-medium text-muted-foreground">{s.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export default SocialProof;
