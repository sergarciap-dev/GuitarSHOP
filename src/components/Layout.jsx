import { Outlet } from 'react-router-dom';
import Header from './Header';

export default function Layout({ cart, clearCart, removeFromCart, increaseQuantity, decreaseQuantity }) {
    return (
        <>
            {/* El Header global se renderiza siempre en todas las páginas de forma uniforme */}
            <Header
                cart={cart}
                clearCart={clearCart}
                removeFromCart={removeFromCart}
                increaseQuantity={increaseQuantity}
                decreaseQuantity={decreaseQuantity}
            />

            <main>
                <Outlet />
            </main>

            <footer className="site-footer">
                <div className="container-xl">
                    <div className="row align-items-center g-4">
                        <div className="col-md-6 text-center text-md-start">
                            <p className="m-0">GuitarLA - Todos los derechos Reservados</p>
                        </div>
                        <div className="col-md-6 text-center text-md-end">
                            <div className="d-flex justify-content-center justify-content-md-end gap-4">
                                <a href="https://www.instagram.com" target="_blank" rel="noreferrer">Instagram</a>
                                <a href="https://www.youtube.com" target="_blank" rel="noreferrer">YouTube</a>
                                <a href="https://www.facebook.com" target="_blank" rel="noreferrer">Facebook</a>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}