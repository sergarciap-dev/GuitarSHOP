import { useState, useEffect, lazy, Suspense } from "react";
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import { supabase } from "./lib/supabase";

import Layout from "./components/Layout";
import Inicio from "./components/Inicio";
import Tienda from "./components/Tienda";

const Nosotros = lazy(() => import("./components/Nosotros"));
const Cursos = lazy(() => import("./components/Cursos"));
const Soporte = lazy(() => import("./components/Soporte"));

const MAX_QTY = 5;

export default function App() {
  const [data, setData] = useState([]);
  const [loadingGuitarras, setLoadingGuitarras] = useState(true);
  const [errorGuitarras, setErrorGuitarras] = useState(null);
  const [cart, setCart] = useState(() => {
    try {
      const local = localStorage.getItem("cart");
      return local ? JSON.parse(local) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    let active = true;

    async function getGuitarras() {
      setLoadingGuitarras(true);
      setErrorGuitarras(null);

      const { data: guitarras, error } = await supabase
        .from("guitarras")
        .select("*");

      if (!active) return;

      if (error) {
        setErrorGuitarras(error.message);
        setData([]);
      } else {
        setData(guitarras ?? []);
      }
      setLoadingGuitarras(false);
    }

    getGuitarras();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(cart));
    } catch {
      // Ignorar errores de cuota en almacenamiento
    }
  }, [cart]);

  function addToCart(item) {
    setCart((prev) => {
      const idx = prev.findIndex((g) => g.id === item.id);
      if (idx >= 0) {
        return prev.map((g, i) =>
          i === idx ? { ...g, quantity: Math.min(MAX_QTY, g.quantity + 1) } : g,
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((g) => g.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  function increaseQuantity(id) {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.min(MAX_QTY, item.quantity + 1) }
          : item,
      ),
    );
  }

  function decreaseQuantity(id) {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item,
      ),
    );
  }

  return (
    <HashRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Layout
              cart={cart}
              clearCart={clearCart}
              removeFromCart={removeFromCart}
              increaseQuantity={increaseQuantity}
              decreaseQuantity={decreaseQuantity}
            />
          }
        >
          <Route
            index
            element={
              <Inicio
                guitarras={data}
                loading={loadingGuitarras}
                error={errorGuitarras}
                agregarCarrito={addToCart}
              />
            }
          />
          <Route
            path="guitarras"
            element={
              <Tienda
                data={data}
                loading={loadingGuitarras}
                error={errorGuitarras}
                addToCart={addToCart}
              />
            }
          />
          <Route
            path="nosotros"
            element={
              <Suspense fallback={<div className="p-4">Cargando...</div>}>
                <Nosotros />
              </Suspense>
            }
          />
          <Route
            path="cursos"
            element={
              <Suspense fallback={<div className="p-4">Cargando...</div>}>
                <Cursos />
              </Suspense>
            }
          />
          <Route
            path="soporte"
            element={
              <Suspense fallback={<div className="p-4">Cargando...</div>}>
                <Soporte />
              </Suspense>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
