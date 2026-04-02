import galeria1 from "@/assets/galeria-1.jpg";
import despues1 from "@/assets/despues-1.jpg";
import despues2 from "@/assets/despues-2.jpg";
import despues3 from "@/assets/despues-3.jpg";
import foto1 from "@/assets/foto-normal-1.jpg";
import foto2 from "@/assets/foto-normal-2.jpg";
import foto3 from "@/assets/foto-normal-3.jpg";
import foto4 from "@/assets/foto-normal-4.jpg";
import foto5 from "@/assets/foto-normal-5.jpg";
import foto6 from "@/assets/foto-normal-6.jpg";
import foto7 from "@/assets/foto-normal-7.jpg";
import foto8 from "@/assets/foto-normal-8.jpg";
import foto9 from "@/assets/foto-normal-9.jpg";
import foto10 from "@/assets/foto-normal-10.jpg";



const images = [galeria1, despues1, despues2, despues3, foto1, foto2, foto3, foto4, foto5, foto6,foto7,foto8,foto9,foto10];

const GallerySection = () => (
  <section className="py-20 bg-muted">
    <div className="container">
      <h2 className="mb-12 text-center text-3xl font-black text-foreground sm:text-4xl">
        Nuestros <span className="text-primary">trabajos</span>
      </h2>
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-3">
        {images.map((src, i) => (
          <div key={i} className="group overflow-hidden rounded-xl shadow-md">
            <img src={src} alt={`Trabajo ${i + 1}`} loading="lazy" className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110" />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default GallerySection;
