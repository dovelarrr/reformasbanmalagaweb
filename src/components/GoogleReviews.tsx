import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useCallback } from "react";

const reviews = [
  {
    name: "Gema",
    badge: "3 reseñas · 7 fotos",
    time: "Hace 2 meses",
    text: "He realizado una obra integral .Son magníficos tanto Gigi como Adrián trabajadores serios competentes .te asesoran te aconsejan y te ayudan en todo hasta terminar la obra.He quedado MUY SATISFECHA de verdad no dudéis en llamarlos si necesitáis reformar .Muchas gracias por todo.Estoy Feliz Enhorabuena mis obreros favoritos .Sois unos CRACKS",
  },
  {
    name: "EversT",
    badge: "1 reseña · 14 fotos",
    time: "Hace 4 meses",
    text: "Un trato profesional, una persona cercana y detallista que te va informando a cada paso y dando su opinión mas sincera. En mi caso yo vivo en el extranjero y necesitaba a alguien que pudiera ayudarme prácticamente en todo. Ya si vives en Málaga como en el extranjero y necesita a alguien de confianza y profesional que se encargue de tu reforma este es tu sitio. Sin duda contaré con el para mi próximo proyecto.",
  },
  {
    name: "Mariano Balestrieri",
    badge: "10 reseñas · 1 fotos",
    time: "Hace 8 meses",
    text: "Muy contento con el trabajo, el baño a reformar era bastante antiguillo y necesitaba un cambio radical. Y así ha sido, me falta solo que traigan la mampara desde el proveedor para poder utilizarlo 100%. La reforma ha sido rápida y efectiva, agradezco sobre todo la respuesta rápida sobre algunas dudas y el haberlas resuelta de la mejor forma. Gracias, espero tener dinero para hacer más cosas en casa y llamaros!!! Jajajaja",
  },
  {
    name: "Piedad Garcia",
    badge: "Local Guide · 18 reseñas · 13 fotos",
    time: "Hace un año",
    text: "He realizado la reforma completa de mi piso, incluyendo fontanería, electricidad, baño y cocina, y no puedo estar más contenta con el resultado. Todo el proceso ha sido impecable, desde la planificación hasta la entrega final. El equipo ha trabajado con una gran profesionalidad y rapidez sin sacrificar calidad en ningún momento. Cada detalle ha sido cuidado con esmero y los acabados son de primera. Un equipo de confianza, con una gran relación calidad-precio, y sin duda volveré a contar con ellos para futuros proyectos. ¡Muy recomendados!",
  },
  {
    name: "Ruth Medrano",
    badge: "Local Guide · 140 reseñas · 181 fotos",
    time: "Hace un año",
    text: "Quería compartir mi excelente experiencia con Reformas y Obras Ban. En mi apartamento de Málaga, que alquilo todo el año, decidimos realizar una reforma clave: el cambio de ventanas y ventanales. Tras buscar varias opciones, me recomendaron Reformas y Obras Ban, ¡y fue un acierto total! Son muy profesionales, trabajan de forma rápida, dejando los espacios limpios y ordenados. Prestaron especial atención al detalle y utilizaron materiales de alta calidad. Además, la relación calidad-precio es la mejor que he encontrado. Sin duda, se han ganado mi confianza para futuros trabajos.",
  },
  {
    name: "Ana Ruiz Enciso",
    badge: "5 reseñas · 3 fotos",
    time: "Hace un año",
    text: "He reformado mis dos baños completamente. Estoy muy contenta con el resultado. Son muy profesionales y de total confianza. Te ayudan a tomar decisiones para aprovechar mejor el espacio.",
  },
  {
    name: "Adriano Andres Moreno Moreno",
    badge: "20 reseñas · 2 fotos",
    time: "Hace un año",
    text: "Excelente equipo de reformas,  que trabajan con gran seriedad y rapidez y ajustándose al presupuesto detallado que te hacen previamente y a un precio muy competitivo.     He realizado la reforma completa de mi apartamento,  incluida fontanería, electricidad,  suelos,  baño,  y todo ha quedado impecable,  con un nivel de acabados y detalle de los que hoy en día ya son difíciles de encontrar.   Volveré a contar con ellos en el futuro,  estoy seguro.",
  },
  
];

const GoogleReviews = () => {
  const [current, setCurrent] = useState(0);

  const prev = useCallback(() => setCurrent((c) => (c === 0 ? reviews.length - 1 : c - 1)), []);
  const next = useCallback(() => setCurrent((c) => (c === reviews.length - 1 ? 0 : c + 1)), []);

  const review = reviews[current];

  return (
    <section className="bg-background py-16">
      <div className="container max-w-3xl">
        <div className="mb-8 text-center">
          <div className="mb-2 flex items-center justify-center gap-2">
            <img
              src="https://www.google.com/favicon.ico"
              alt="Google"
              className="h-6 w-6"
              width={24}
              height={24}
            />
            <span className="text-lg font-bold text-foreground">Reseñas de Google</span>
          </div>
          <div className="flex items-center justify-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-[hsl(45,100%,51%)] text-[hsl(45,100%,51%)]" />
            ))}
            <span className="ml-2 text-sm font-medium text-muted-foreground">5.0</span>
          </div>
        </div>

        <div className="relative">
          {/* Arrows */}
          <button
            onClick={prev}
            aria-label="Reseña anterior"
            className="absolute -left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-muted p-2 shadow-md transition-transform hover:scale-110 sm:-left-12"
          >
            <ChevronLeft className="h-5 w-5 text-foreground" />
          </button>
          <button
            onClick={next}
            aria-label="Siguiente reseña"
            className="absolute -right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-muted p-2 shadow-md transition-transform hover:scale-110 sm:-right-12"
          >
            <ChevronRight className="h-5 w-5 text-foreground" />
          </button>

          {/* Card */}
          <div
            key={current}
            className="animate-fade-in rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8"
          >
            <div className="mb-1 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                {review.name.charAt(0)}
              </div>
              <div>
                <p className="font-bold text-foreground">{review.name}</p>
                <p className="text-xs text-muted-foreground">{review.badge}</p>
              </div>
            </div>
            <div className="mb-3 flex items-center gap-2">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-[hsl(45,100%,51%)] text-[hsl(45,100%,51%)]" />
                ))}
              </div>
              <span className="text-xs text-muted-foreground">{review.time}</span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">{review.text}</p>
          </div>

          {/* Dots */}
          <div className="mt-5 flex justify-center gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Ir a reseña ${i + 1}`}
                className={`h-2.5 w-2.5 rounded-full transition-colors ${i === current ? "bg-primary" : "bg-border"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GoogleReviews;
