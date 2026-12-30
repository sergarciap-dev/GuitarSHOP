import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { rutaImagen } from "./Guitar";

const usd = (n) => `US$${n.toLocaleString("en-US")}`;

export default function Carrito({ cart, onClose, clearCart, removeFromCart, increaseQuantity, decreaseQuantity }) {
  const [pagando, setPagando] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const alPresionar = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", alPresionar);
    return () => window.removeEventListener("keydown", alPresionar);
  }, [onClose]);

  // Si el usuario vuelve desde Stripe con "atrás", se reactiva el botón
  useEffect(() => {
    const reactivar = () => setPagando(false);
    window.addEventListener("pageshow", reactivar);
    return () => window.removeEventListener("pageshow", reactivar);
  }, []);

  async function pagar() {
    setPagando(true);
    setError("");
    const { data, error: fallo } = await supabase.functions.invoke("stripe-checkout", {
      body: { items: cart.map(({ id, quantity }) => ({ id, quantity })) },
    });
    if (fallo || !data?.url) {
      const detalle = await fallo?.context?.json?.().catch(() => null);
      setError(detalle?.error || "No pudimos iniciar el pago. Intenta nuevamente.");
      setPagando(false);
      return;
    }
    window.location.assign(data.url);
  }

  const grupos = [
    { titulo: "Guitarras", items: cart.filter((i) => !i.esCurso) },
    { titulo: "Cursos", items: cart.filter((i) => i.esCurso) },
  ].filter((g) => g.items.length > 0);

  const total = (items) => items.reduce((t, i) => t + i.price * i.quantity, 0);
  const unidades = cart.reduce((n, i) => n + i.quantity, 0);

  return (
    <div className="cart-overlay" onClick={onClose}>
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Carrito de compras" onClick={(e) => e.stopPropagation()}>
        <div className="cart-head">
          <h2 className="h5 m-0">Tu carrito{unidades > 0 && ` (${unidades})`}</h2>
          <button type="button" className="btn-close" aria-label="Cerrar carrito" onClick={onClose} autoFocus />
        </div>

        <div className="cart-body">
          {cart.length === 0 && <p className="muted text-center my-5">Tu carrito está vacío.</p>}
          {grupos.map(({ titulo, items }) => (
            <section key={titulo} className="mt-3">
              <h3 className="h6 muted m-0">{titulo}</h3>
              {items.map((item) => (
                <div key={item.id} className="cart-item">
                  {item.esCurso ? (
                    <div className="cart-thumb" aria-hidden="true">♪</div>
                  ) : (
                    <img className="cart-thumb" src={rutaImagen(item.image)} alt="" />
                  )}
                  <div className="flex-grow-1">
                    <div className="fw-semibold small">{item.name}</div>
                    {item.esCurso ? (
                      <div className="small muted">Inscripción</div>
                    ) : (
                      <div className="qty mt-1">
                        <button type="button" aria-label={`Quitar una ${item.name}`} disabled={item.quantity <= 1} onClick={() => decreaseQuantity(item.id)}>−</button>
                        <span>{item.quantity}</span>
                        <button type="button" aria-label={`Agregar una ${item.name}`} disabled={item.quantity >= 5} onClick={() => increaseQuantity(item.id)}>+</button>
                      </div>
                    )}
                  </div>
                  <div className="text-end">
                    <div className="fw-semibold small text-nowrap">{usd(item.price * item.quantity)}</div>
                    <button type="button" className="btn-link-danger" aria-label={`Quitar ${item.name} del carrito`} onClick={() => removeFromCart(item.id)}>Quitar</button>
                  </div>
                </div>
              ))}
            </section>
          ))}
          {cart.length > 0 && (
            <button type="button" className="btn-link-danger mt-2" onClick={clearCart}>Vaciar carrito</button>
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-foot">
            {error && <div className="alert alert-danger small py-2" role="alert">{error}</div>}
            <div className="d-flex justify-content-between fw-bold fs-5 mb-2">
              <span>Total</span>
              <span>{usd(total(cart))}</span>
            </div>
            <button type="button" className="btn btn-main w-100" disabled={pagando} onClick={pagar}>
              {pagando ? "Redirigiendo a Stripe..." : "Pagar ahora"}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
