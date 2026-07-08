import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';

export default function Layout({ cart, clearCart, removeFromCart, increaseQuantity, decreaseQuantity }) {
    const location = useLocation();

    // Comprobamos si el usuario está exactamente en la página de inicio (raíz)
    const esInicio = location.pathname === '/GuitarSHOP' || location.pathname === '/GuitarSHOP/' || location.pathname.toLowerCase() === '/guitarshop';

    return (
        <>
            {/* Solo renderiza el Header si NO estamos en la página de inicio */}
            {!esInicio && (
                <Header
                    cart={cart}
                    clearCart={clearCart}
                    removeFromCart={removeFromCart}
                    increaseQuantity={increaseQuantity}
                    decreaseQuantity={decreaseQuantity}
                />
            )}

            {/* Aquí React Router inyectará dinámicamente Inicio, Tienda o Nosotros */}
            <main>
                <Outlet />
            </main>

            <footer className="bg-dark mt-5 py-5" style={{ borderTop: '1px solid #1f1f1f' }}>
                <div className="container-xl">
                    <div className="row align-items-center g-4">

                        {/* Lado Izquierdo: Derechos Reservados */}
                        <div className="col-md-6 text-center text-md-start">
                            <p className="text-white fs-5 m-0">GuitarLA - Todos los derechos Reservados</p>
                        </div>

                        {/* Lado Derecho: Enlaces Limpios a Redes Sociales */}
                        <div className="col-md-6 text-center text-md-end">
                            <div className="d-flex justify-content-center justify-content-md-end gap-4">
                                <a
                                    href="https://www.instagram.com/fender/?hl=es"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-uppercase fw-semibold small tracking-wider text-decoration-none custom-footer-link"
                                    style={{ color: '#94a3b8', transition: 'color 0.2s' }}
                                >
                                    Instagram
                                </a>
                                <a
                                    href="https://www.youtube.com/@Tusclasesdeguitarra"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-uppercase fw-semibold small tracking-wider text-decoration-none custom-footer-link"
                                    style={{ color: '#94a3b8', transition: 'color 0.2s' }}
                                >
                                    YouTube
                                </a>
                                <a
                                    href="https://www.facebook.com/Fender"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-uppercase fw-semibold small tracking-wider text-decoration-none custom-footer-link"
                                    style={{ color: '#94a3b8', transition: 'color 0.2s' }}
                                >
                                    Facebook
                                </a>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Estilo para que cambien al naranja corporativo al pasar el cursor */}
                <style>{`
        .custom-footer-link:hover {
            color: #e99401 !important;
        }
    `}</style>
            </footer>
        </>
    );
}