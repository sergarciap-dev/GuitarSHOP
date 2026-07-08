import { useState } from 'react'; // <-- ASEGÚRATE DE QUE ESTA LÍNEA ESTÉ ARRIBA DEL TODO
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

export default function Header({ cart, addToCart, clearCart, removeFromCart, increaseQuantity, decreaseQuantity }) {

    // <-- AGREGA ESTA LÍNEA JUSTO AQUÍ, AL INICIO DE LA FUNCIÓN
    const [mostrarCarrito, setMostrarCarrito] = useState(false);

    // El resto de tu código continúa igual...
    const cartTotal = cart.reduce((total, item) => total + (item.quantity * item.price), 0);

    // Función que se activa al hacer clic en "PAGAR CON STRIPE"
    const handleCheckout = async (e) => {
        e.stopPropagation();
        if (cart.length === 0) return;

        try {
            console.log("Enviando al checkout las guitarras:", cart);

            // 1. Llamamos a la Edge Function de Supabase
            const response = await fetch('https://kkufgfaiqijzuqmxmjrx.supabase.co/functions/v1/stripe-checkout', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ items: cart })
            });

            const data = await response.json();

            if (data.url) {
                // 2. Redirigimos al usuario directamente a la página de pago segura de Stripe
                window.location.href = data.url;
            } else {
                console.error("No se recibió una URL de redirección válida:", data);
            }

        } catch (error) {
            console.error("Error en el checkout:", error);
        }
    };

    return (
        <header className="py-5 header">
            <div className="container-xl">
                {/* Usamos d-flex y justify-content-between para empujar los elementos a los extremos */}
                <div className="row align-items-center justify-content-between">

                    {/* LOGO: Siempre alineado a la izquierda */}
                    <div className="col-8 col-md-3">
                        <a href="index.html">
                            <img className="img-fluid" src="/GuitarSHOP/img/logo.svg" alt="imagen logo" />
                        </a>
                    </div>

                    {/* 1. Cambiamos la columna por col-auto para eliminar el espacio vacío y empujar todo al extremo derecho */}
                    {/* ms-auto empuja toda la columna al extremo derecho; d-flex mantiene los elementos alineados */}
                    <nav className="col-auto ms-auto d-flex justify-content-end align-items-center">

                        {/* Contenedor ancla */}
                        <div
                            className="carrito-contenedor-ancla"
                            style={{ position: 'relative' }}
                        >
                            {/* Icono del carrito */}
                            <img
                                src="/GuitarSHOP/img/carrito.png"
                                alt="Carrito"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setMostrarCarrito(!mostrarCarrito);
                                }}
                                style={{
                                    cursor: 'pointer',
                                    width: '40px',
                                    height: 'auto',
                                    display: 'block'
                                }}
                            />

                            {/* CONTENEDOR FLOTANTE INTELIGENTE */}
                            {mostrarCarrito && (
                                <div
                                    id="carrito"
                                    className="carrito-desplegable"
                                    onClick={(e) => e.stopPropagation()}
                                    style={{
                                        position: 'absolute',
                                        right: '0px', /* Alineado perfectamente al borde derecho del icono */
                                        left: 'auto',
                                        top: '100%',
                                        backgroundColor: '#ffffff',
                                        borderRadius: '12px',
                                        boxShadow: '0 12px 30px rgba(0, 0, 0, 0.15)',
                                        marginTop: '12px',
                                        zIndex: 9999,

                                        /* Mantiene el tamaño del globo pequeño y controlado */
                                        width: 'max-content',
                                        minWidth: '220px',
                                        maxWidth: '450px'
                                    }}
                                >
                                    {cart.length === 0 ? (
                                        <div className="carrito-vacio-container" style={{ padding: '12px 20px', textAlign: 'center' }}>
                                            <p className="carrito-vacio-texto" style={{ margin: 0, fontWeight: 600, color: '#495057', fontSize: '14px' }}>
                                                <span>Tu carrito está vacío</span>
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="carrito-con-productos" style={{ padding: '20px', width: '100%' }}>

                                            <div className="table-responsive" style={{ overflowX: 'auto' }}>
                                                <table className="w-100 table text-center align-middle" style={{ minWidth: '400px' }}>
                                                    <thead>
                                                        <tr>
                                                            <th>Imagen</th>
                                                            <th>Nombre</th>
                                                            <th>Precio</th>
                                                            <th>Cant.</th>
                                                            <th></th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {cart.map(guitar => (
                                                            <tr key={guitar.id}>
                                                                <td>
                                                                    <img src={`/GuitarSHOP/img/${guitar.image}.jpg`} alt="imagen guitarra" style={{ width: '40px', height: 'auto' }} />
                                                                </td>
                                                                <td className="text-truncate" style={{ maxWidth: '90px' }}>{guitar.name}</td>
                                                                <td className="fw-bold">${guitar.price}</td>
                                                                <td>
                                                                    <div className="d-flex align-items-center justify-content-center gap-1">
                                                                        <button type="button" className="btn btn-dark btn-sm px-2 py-0" onClick={() => decreaseQuantity(guitar.id)}>-</button>
                                                                        <span className="fw-bold mx-1" style={{ minWidth: '15px' }}>{guitar.quantity}</span>
                                                                        <button type="button" className="btn btn-dark btn-sm px-2 py-0" onClick={() => increaseQuantity(guitar.id)}>+</button>
                                                                    </div>
                                                                </td>
                                                                <td>
                                                                    <button type="button" className="btn btn-danger btn-sm px-2 py-1" style={{ borderRadius: '4px' }} onClick={() => removeFromCart(guitar.id)}>X</button>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>

                                            <p className="text-end fw-bold mt-3">Total pagar: <span className="fw-bold text-primary">${cartTotal}</span></p>

                                            <button
                                                className="btn btn-dark w-100 mt-2 p-2 fw-bold"
                                                type="button"
                                                onClick={handleCheckout}
                                            >
                                                PAGAR CON STRIPE 💳
                                            </button>

                                            <button className="btn btn-outline-danger w-100 mt-2 p-2 fw-bold btn-sm" type="button" onClick={clearCart}>
                                                VACIAR CARRITO
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </nav>
                </div> {/* Cierre correcto de .row */}
            </div> {/* Cierre correcto de .container-xl */}
        </header>
    );
}