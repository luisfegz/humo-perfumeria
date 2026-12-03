import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Galería de la ficha: miniaturas a la izquierda en escritorio y debajo en celular
export default function ProductImages({ images = [], title = "" }) {
  const [active, setActive] = useState(0);
  const total = images.length;
  const arrow =
    "absolute top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-humo-line bg-white text-humo-ink transition-colors hover:border-humo-ink";

  return (
    <div className="flex flex-col gap-3 md:flex-row-reverse md:gap-4">
      <div className="relative aspect-square min-w-0 flex-1 overflow-hidden rounded-[5px] bg-humo-soft">
        {total > 0 && (
          <img src={images[active]} alt={title} className="h-full w-full object-contain p-6 mix-blend-multiply md:p-10" />
        )}
        {total > 1 && (
          <>
            <button type="button" aria-label="Foto anterior" onClick={() => setActive((active - 1 + total) % total)} className={`${arrow} left-3`}>
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button type="button" aria-label="Foto siguiente" onClick={() => setActive((active + 1) % total)} className={`${arrow} right-3`}>
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}
      </div>

      {total > 1 && (
        <div className="flex gap-2 overflow-x-auto md:w-16 md:shrink-0 md:flex-col md:overflow-visible">
          {images.map((image, i) => (
            <button
              type="button"
              key={image}
              onClick={() => setActive(i)}
              aria-label={`Ver foto ${i + 1}`}
              aria-current={i === active}
              className={`h-16 w-16 shrink-0 overflow-hidden rounded-[5px] border bg-humo-soft transition-colors ${
                i === active ? "border-humo-ink" : "border-transparent hover:border-humo-line"
              }`}
            >
              <img src={image} alt="" className="h-full w-full object-contain p-1 mix-blend-multiply" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
