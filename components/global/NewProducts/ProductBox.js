import Link from "next/link";
import FirstPurchasePrice from "../FirstPurchasePrice";

// Card de producto estilo HUMO. Solo lee campos existentes del schema (no los modifica).
export default function ProductBox({ _id, title, price, compareAtPrice, images, weightAndPrices }) {
  const url = "/products/" + _id;

  // "Desde $X": el menor precio entre los tamaños; si no hay tamaños, el precio base
  const sizes = (weightAndPrices || []).filter((w) => typeof w.priceUnit === "number");
  const cheapest = sizes.reduce((min, w) => (!min || w.priceUnit < min.priceUnit ? w : min), null);
  const fromPrice = cheapest ? cheapest.priceUnit : price;
  const fromCompareAt = cheapest ? cheapest.compareAt : compareAtPrice;
  const hasSizes = sizes.length > 1;

  return (
    <div className="group flex h-full flex-col">
      <Link href={url} className="relative block aspect-square overflow-hidden rounded-[5px] bg-humo-soft">
        {images?.[0] && (
          <img
            src={images[0]}
            alt={title}
            loading="lazy"
            className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
          />
        )}
        {images?.[1] && (
          <img
            src={images[1]}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-contain p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-humo-soft"
          />
        )}
      </Link>

      <div className="flex flex-1 flex-col items-center px-1 pt-3 text-center">
        <Link href={url} className="line-clamp-2 text-[13px] md:text-sm text-humo-ink hover:underline">
          {title}
        </Link>
        <div className="mt-1.5">
          <FirstPurchasePrice
            price={fromPrice}
            compareAt={fromCompareAt}
            align="center"
            prefix={hasSizes && <span className="text-[12px] text-humo-muted">Desde</span>}
          />
        </div>
        <Link href={url} className="humo-btn-outline mt-3 w-full text-xs md:text-[13px]">
          {hasSizes ? "Seleccionar opciones" : "Comprar"}
        </Link>
      </div>
    </div>
  );
}
