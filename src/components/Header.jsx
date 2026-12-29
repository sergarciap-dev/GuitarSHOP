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
        <div className="row align-items-center justify-content-between">
          <div className="col-3">
            <Link to="/">
              <img
                src={`${import.meta.env.BASE_URL}img/logo.svg`}
                alt="Logo"
                className="img-fluid"
              />
            </Link>
          </div>
          <nav className="col-9 d-flex justify-content-end align-items-center gap-4 navigation">
            <Link to="/" className={`nav-link ${path === "/" ? "active" : ""}`}>
              Inicio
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
                aria-label="Abrir carrito"
                onClick={() => setMostrarCarrito((prev) => !prev)}
                style={{
                  background: "transparent",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                }}
              >
                <img
                  src={`${import.meta.env.BASE_URL}img/carrito.png`}
                  alt="Carrito"
                  style={{ width: "32px" }}
                />
              </button>

              {mostrarCarrito && (
                <div
                  className="carrito-desplegable"
                  style={{
                    position: "absolute",
                    right: 0,
                    top: "100%",
                    background: "white",
                    padding: "20px",
                    width: "320px",
                    zIndex: 999,
                    color: "black",
                  }}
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
                              className="btn btn-sm btn-danger"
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
                        className="btn btn-dark w-100"
                        onClick={clearCart}
                      >
                        Vaciar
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
