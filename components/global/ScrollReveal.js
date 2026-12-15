import { useEffect } from "react";
import { useRouter } from "next/router";

// Aparición al hacer scroll (mismo movimiento del tema "Focal" de Shopify):
// - Títulos (.humo-title o [data-reveal="title"]): suben desde una ranura (clip + translate), 300 ms.
// - Hijos de [data-reveal-group] (cards, tiles, frascos): suben 60 px (35 px en pantallas
//   pequeñas) mientras aparecen, 600 ms, uno tras otro.
// Cada elemento se anima una sola vez. Lo que ya está en pantalla al cargar no se oculta,
// y con "reducir movimiento" no se anima nada.

const TITLE_SELECTOR = '.humo-title, [data-reveal="title"]';
const GROUP_SELECTOR = "[data-reveal-group] > *";
const TITLE_EASE = "cubic-bezier(0.5, 0.06, 0.01, 0.99)";

const done = typeof WeakSet !== "undefined" ? new WeakSet() : null;

function animateTitle(el, delay) {
  return el.animate(
    {
      opacity: [0, 0.2, 1],
      translate: ["0 100%", "0 0"],
      clipPath: ["inset(0 0 100% 0)", "inset(0 0 0 0)"],
    },
    { duration: 300, delay, easing: TITLE_EASE, fill: "backwards" }
  );
}

function animateItem(el, index) {
  const distance = window.innerWidth < 1000 ? 35 : 60;
  const delay = 100 * index - Math.min(3 * index * index, 100 * index);
  return el.animate(
    { opacity: [0, 1], translate: [`0 ${distance}px`, "0 0"] },
    { duration: 600, delay, easing: "ease", fill: "backwards" }
  );
}

function reveal(el) {
  el.style.opacity = "";
  delete el.dataset.revealPending;
}

export function useScrollReveal() {
  const router = useRouter();

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window) || !done) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Los que entran juntos se escalonan entre sí (por ejemplo, una fila de cards)
        let itemIndex = 0;
        let titleIndex = 0;
        entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
          .forEach(({ target }) => {
            observer.unobserve(target);
            reveal(target);
            if (target.dataset.revealKind === "title") animateTitle(target, 120 * titleIndex++);
            else animateItem(target, itemIndex++);
          });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );

    const scan = () => {
      const viewport = window.innerHeight;
      const prepare = (el, kind) => {
        if (done.has(el)) return;
        done.add(el);
        // Lo que ya se ve al cargar queda tal cual (sin parpadeo)
        if (el.getBoundingClientRect().top < viewport) return;
        el.dataset.revealKind = kind;
        el.dataset.revealPending = "";
        el.style.opacity = "0";
        observer.observe(el);
      };
      document.querySelectorAll(TITLE_SELECTOR).forEach((el) => prepare(el, "title"));
      document.querySelectorAll(GROUP_SELECTOR).forEach((el) => prepare(el, "item"));
    };

    // Si el usuario activa "reducir movimiento" a mitad de camino, se muestra todo
    const onReducedChange = () => {
      if (!reduced.matches) return;
      observer.disconnect();
      document.querySelectorAll("[data-reveal-pending]").forEach(reveal);
    };

    // Elementos nuevos (cambio de página, filtros del catálogo, etc.)
    let frame = 0;
    const mutations = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    });

    scan();
    mutations.observe(document.body, { childList: true, subtree: true });
    reduced.addEventListener?.("change", onReducedChange);

    return () => {
      cancelAnimationFrame(frame);
      mutations.disconnect();
      observer.disconnect();
      reduced.removeEventListener?.("change", onReducedChange);
      document.querySelectorAll("[data-reveal-pending]").forEach(reveal);
    };
  }, [router.asPath]);
}
