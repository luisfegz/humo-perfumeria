import { useRef, useState } from "react";
import Link from "next/link";
import styles from "./RecentShelf.module.css";

// Repisa con los 3 productos más recientes (animación "fragrance shelf reveal").
// Hover / foco muestran el movimiento; el clic abre el producto.
// En pantallas táctiles el primer toque selecciona (muestra el movimiento) y el segundo abre.
export default function RecentShelf({ products = [], title = "Recién llegados" }) {
  const items = products.filter((p) => p?.images?.length > 0).slice(0, 3);
  const [selected, setSelected] = useState(null);
  const pointerType = useRef("mouse");

  if (items.length === 0) return null;

  const selectedTitle = items.find((p) => p._id === selected)?.title;

  return (
    <section className={styles.shelf} aria-labelledby="recent-shelf-title">
      <h2 id="recent-shelf-title" className={styles.wordmark} data-reveal="title">
        {title}
      </h2>

      <ul className={styles.row} data-reveal-group>
        {items.map((p) => {
          const isSelected = selected === p._id;
          return (
            <li key={p._id} className={styles.item}>
              <Link
                href={"/products/" + p._id}
                className={styles.bottle}
                aria-label={p.title}
                data-selected={isSelected ? "true" : "false"}
                onPointerDown={(e) => {
                  pointerType.current = e.pointerType;
                }}
                onClick={(e) => {
                  if (pointerType.current === "touch" && !isSelected) {
                    e.preventDefault();
                    setSelected(p._id);
                  }
                }}
              >
                <span className={styles.backing} aria-hidden="true" />
                <img className={styles.face} src={p.images[0]} alt="" loading="lazy" draggable="false" />
              </Link>
            </li>
          );
        })}
      </ul>

      <span className={styles.srOnly} role="status" aria-live="polite">
        {selectedTitle ? `${selectedTitle} / SELECCIONADO` : ""}
      </span>
    </section>
  );
}
