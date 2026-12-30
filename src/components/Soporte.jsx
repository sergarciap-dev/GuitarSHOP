import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Soporte() {
    const [enviado, setEnviado] = useState(false);
    return (
        <div className="soporte-wrapper">
            <div className="container-xl page">
                <h1 className="h2 mb-4">Soporte & Contacto</h1>
                {enviado ? (
                    <div className="alert alert-success">¡Mensaje enviado!</div>
                ) : (
                    <form className="soporte-form-card" onSubmit={(e) => { e.preventDefault(); setEnviado(true); }}>
                        <label className="fw-semibold" htmlFor="mensaje">Mensaje</label>
                        <textarea id="mensaje" className="soporte-input" rows="4" required></textarea>
                        <button type="submit" className="btn btn-main align-self-start">Enviar</button>
                    </form>
                )}
                <div className="text-center mt-5"><Link to="/guitarras">← Volver a la Tienda</Link></div>
            </div>
        </div>
    );
}