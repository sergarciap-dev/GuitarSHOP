import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Soporte() {
    const [enviado, setEnviado] = useState(false);
    return (
        <div className="soporte-wrapper">
            <div className="container-xl mt-5">
                <h1 className="soporte-titulo">Soporte & Contacto</h1>
                {enviado ? (
                    <div className="alert alert-success">¡Mensaje enviado!</div>
                ) : (
                    <form className="soporte-form-card" onSubmit={(e) => { e.preventDefault(); setEnviado(true); }}>
                        <label className="soporte-label">Mensaje</label>
                        <textarea className="soporte-input" rows="4" required></textarea>
                        <button type="submit" className="soporte-btn-submit">Enviar</button>
                    </form>
                )}
                <div className="text-center mt-5"><Link to="/GuitarSHOP">← Volver a la Tienda</Link></div>
            </div>
        </div>
    );
}