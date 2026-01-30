import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const SLIDES = [
  { src: "/Slide1.png", alt: "Mejora tus entrenamientos" },
  { src: "/Slide2.png", alt: "Más músculo, mejor recuperación" },
  { src: "/Slide3.png", alt: "Proteína que sí se siente" },
  { src: "/Slide4.png", alt: "Creatina: fuerza y rendimiento" },
  { src: "/Slide5.png", alt: "Boost de energía" },
  { src: "/Slide6.png", alt: "Quemadores de grasa" },
];

export default function CarouselSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef(null);

  const total = SLIDES.length;

  const goNext = () => setIndex((i) => (i + 1) % total);
  const goPrev = () => setIndex((i) => (i - 1 + total) % total);

  // Autoplay cada 3 segundos
  useEffect(() => {
    if (paused) return;

    intervalRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, 3000);

    return () => clearInterval(intervalRef.current);
  }, [paused, total]);

  return (
    <div className="relative w-full overflow-hidden">
      {/* Pista (track) */}
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {SLIDES.map((slide, i) => (
          <div key={i} className="relative w-full flex-shrink-0">
            {/* Altura responsive del banner */}
            <div className="relative w-full h-[180px] md:h-[420px] lg:h-[520px] bg-black">
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={i === 0}
                className="object-cover"
              />
              {/* Overlay suave para texto legible (opcional) */}
              <div className="absolute inset-0 bg-black/25" />
            </div>
          </div>
        ))}
      </div>

      {/* Controles */}
      <button
        onClick={goPrev}
        className="absolute right-[88px] bottom-5 z-10 w-11 h-11 rounded-full bg-white/80 hover:bg-white text-black flex items-center justify-center transition"
        aria-label="Anterior"
      >
        ‹
      </button>

      <button
        onClick={goNext}
        className="absolute right-[40px] bottom-5 z-10 w-11 h-11 rounded-full bg-white/80 hover:bg-white text-black flex items-center justify-center transition"
        aria-label="Siguiente"
      >
        ›
      </button>

      <button
        onClick={() => setPaused((p) => !p)}
        className="absolute left-6 bottom-5 z-10 px-3 h-11 rounded-full bg-black/60 hover:bg-black/75 text-white flex items-center gap-2 transition"
        aria-label="Pausar o reanudar"
      >
        {paused ? "▶" : "❚❚"}
        <span className="text-sm opacity-90">{paused ? "Play" : "Pause"}</span>
      </button>

      {/* Indicador 1/6 */}
      <div className="absolute left-6 top-5 z-10 px-3 py-1 rounded-full bg-black/60 text-white text-sm">
        {index + 1}/{total}
      </div>
    </div>
  );
}
