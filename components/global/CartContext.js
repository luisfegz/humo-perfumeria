import { createContext, useEffect, useRef, useState } from "react";

export const CartContext = createContext({});

export function CartContextProvider({ children }) {
  const ls = typeof window !== "undefined" ? window.localStorage : null;

  const [cartProducts, setCartProducts] = useState([]);
  const [cartLoaded, setCartLoaded] = useState(false); // ya se leyó el carrito guardado

  // Aviso "añadido al carrito": lo dispara la ficha y lo muestra el Navbar
  const [cartNotice, setCartNotice] = useState({ count: 0, visible: false, item: null });
  const noticeTimer = useRef(null);

  useEffect(() => () => clearTimeout(noticeTimer.current), []);

  function notifyAdded(item) {
    clearTimeout(noticeTimer.current);
    setCartNotice((prev) => ({ count: prev.count + 1, visible: true, item }));
    noticeTimer.current = setTimeout(hideNotice, 3500);
  }

  function hideNotice() {
    setCartNotice((prev) => ({ ...prev, visible: false }));
  }

  useEffect(() => {
    // También guarda el carrito vacío: si no, lo eliminado reaparece al recargar
    if (cartLoaded) {
      ls?.setItem("cart", JSON.stringify(cartProducts));
    }
  }, [cartProducts, cartLoaded]);

  useEffect(() => {
    if (ls && ls.getItem("cart")) {
      setCartProducts(JSON.parse(ls.getItem("cart")));
    }
    setCartLoaded(true);
  }, []);

  function addProduct(id, weight, priceUnit, flavor, quantity = 1) {
    if (!id || !weight || !priceUnit || !flavor) {
      console.error("Faltan datos para agregar el producto al carrito.");
      return;
    }

    setCartProducts((prev) => {
      // Identificar si existe un producto con las mismas propiedades únicas
      const existingIndex = prev.findIndex(
        (item) =>
          item.id === id &&
          item.weight === weight &&
          item.flavor === flavor // Incluye `flavor` como criterio único
      );

      if (existingIndex >= 0) {
        // Si ya existe, incrementar la cantidad
        return prev.map((item, i) =>
          i === existingIndex ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        // Si no existe, agregar un nuevo producto
        return [
          ...prev,
          { id, weight, priceUnit, flavor, quantity },
        ];
      }
    });
  }

  function removeProduct(id, weight, flavor) {
    setCartProducts((prev) =>
      prev
        .map((item) =>
          item.id === id && item.weight === weight && item.flavor === flavor
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function clearCart() {
    setCartProducts([]);
  }

  return (
    <CartContext.Provider
      value={{ cartProducts, cartLoaded, setCartProducts, addProduct, removeProduct, clearCart, cartNotice, notifyAdded, hideNotice }}
    >
      {children}
    </CartContext.Provider>
  );
}
