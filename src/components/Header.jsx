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
            <Link to="/">src={`${import.meta.env.BASE_URL}img/logo.svg`}</Link>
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
              <img
                src={`${import.meta.env.BASE_URL}img/carrito.png`}
                alt="Carrito"
                style={{ cursor: "pointer", width: "32px" }}
                onClick={() => setMostrarCarrito(!mostrarCarrito)}
              />
              {mostrarCarrito && (
                <div
                  className="carrito-desplegable"
                  style={{
                    position: "absolute",
                    right: 0,
                    top: "100%",
                    background: "white",
                    padding: "20px",
                    width: "300px",
                    zIndex: 999,
                    color: "black",
                  }}
                >
                  {cart.length === 0 ? (
                    <p>Carrito vacío</p>
                  ) : (
                    <>
                      {cart.map((g) => (
                        <p key={g.id}>
                          {g.name} x{g.quantity} - ${g.price * g.quantity}
                        </p>
                      ))}
                      <p>Total: ${cartTotal}</p>
                      <button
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
