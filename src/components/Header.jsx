import { useCallback, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Carrito from "./Carrito";

export default function Header({
  cart,
  clearCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
}) {
  const [mostrarCarrito, setMostrarCarrito] = useState(false);
  const location = useLocation();
  const path = location.pathname.toLowerCase();
  const cerrarCarrito = useCallback(() => setMostrarCarrito(false), []);

  return (
    <>
    <header className="header">
      <div className="container-xl">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div className="header-logo">
            <Link to="/">
              <img
                src={`${import.meta.env.BASE_URL}img/logo.svg`}
                alt="Logo"
              />
            </Link>
          </div>
          <nav className="d-flex flex-wrap align-items-center gap-4 navigation">
            <Link to="/" className={`nav-link ${path === "/" ? "active" : ""}`}>
              Inicio
            </Link>
            <Link to="/guitarras" className={`nav-link ${path.includes("guitarras") ? "active" : ""}`}>
              Guitarras
            </Link>
            <Link
              to="/nosotros"
              className={`nav-link ${path.includes("nosotros") ? "active" : ""}`}
            >
              Nosotros
            </Link>
            <Link
              to="/cursos"
              className={`nav-link ${path.includes("cursos") ? "active" : ""}`}
            >
              Cursos
            </Link>
            <Link
              to="/soporte"
              className={`nav-link ${path.includes("soporte") ? "active" : ""}`}
            >
              Soporte
            </Link>

            <div style={{ position: "relative" }}>
              <button
                type="button"
                className="cart-toggle"
                aria-expanded={mostrarCarrito}
                onClick={() => setMostrarCarrito((prev) => !prev)}
              >
                Carrito ({cart.reduce((n, item) => n + item.quantity, 0)})
              </button>

            </div>
          </nav>
        </div>
      </div>
    </header>
    {mostrarCarrito && (
      <Carrito
        cart={cart}
        onClose={cerrarCarrito}
        clearCart={clearCart}
        removeFromCart={removeFromCart}
        increaseQuantity={increaseQuantity}
        decreaseQuantity={decreaseQuantity}
      />
    )}
    </>
  );
}
