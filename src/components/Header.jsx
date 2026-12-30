import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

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
  const cartTotal = cart.reduce(
    (total, item) => total + item.quantity * item.price,
    0,
  );

  return (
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

              {mostrarCarrito && (
                <div
                  className="carrito-desplegable"
                >
                  {cart.length === 0 ? (
                    <p className="mb-0">Carrito vacío</p>
                  ) : (
                    <>
                      {cart.map((g) => (
                        <div
                          key={g.id}
                          className="d-flex justify-content-between align-items-center mb-2 pb-2 border-bottom"
                        >
                          <div>
                            <div className="fw-bold">{g.name}</div>
                            <small>
                              ${g.price} c/u · Subtotal: ${g.price * g.quantity}
                            </small>
                          </div>
                          <div className="d-flex align-items-center gap-1">
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-dark"
                              onClick={() => decreaseQuantity?.(g.id)}
                            >
                              -
                            </button>
                            <span className="px-1">{g.quantity}</span>
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-dark"
                              onClick={() => increaseQuantity?.(g.id)}
                            >
                              +
                            </button>
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => removeFromCart?.(g.id)}
                            >
                              ×
                            </button>
                          </div>
                        </div>
                      ))}
                      <p className="fw-bold">Total: ${cartTotal}</p>
                      <button
                        type="button"
                        className="btn btn-outline-secondary w-100"
                        onClick={clearCart}
                      >
                        Vaciar carrito
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
