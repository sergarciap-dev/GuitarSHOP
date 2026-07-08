import { Link } from 'react-router-dom';

export default function Inicio() {
    return (
        <div className="page-container">

            {/* SECCIÓN HERO (PRINCIPAL) */}
            <section className="hero">
                <div className="hero-overlay">
                    <div className="hero-content">
                        <h1 className="hero-title">
                            LA GUITARRA <span className="highlight">PERFECTA</span> TE ESTÁ ESPERANDO
                        </h1>
                        <p className="hero-subtitle">
                            Instrumentos seleccionados a mano y cursos online para llevar tu técnica al siguiente nivel.
                        </p>
                        <div className="button-group">
                            <Link to="guitarras" className="primary-button">VER GUITARRAS</Link>
                            <Link to="cursos" className="secondary-button">VER CURSOS</Link>
                        </div>
                    </div>
                </div>
            </section>
            {/* SECCIÓN EXPLORA GUITARLA */}
            <section className="explora-section">
                <h2 className="section-title">MÁS DE GUITAR LA</h2>

                <div className="cards-grid tres-columnas">

                    {/* Tarjeta 1 - NUEVA: TESTIMONIOS */}
                    <div className="card testimonial-card">
                        <h3 className="card-title">OPINIONES</h3>
                        <p className="card-text">
                            "Excelente atención y la guitarra llegó calibrada a la perfección. El curso de blues es increíble."
                        </p>
                        <span className="testimonial-author">— Carlos R., Cliente Feliz</span>
                    </div>

                    {/* Tarjeta 2 - NOSOTROS */}
                    <div className="card">
                        <h3 className="card-title">NOSOTROS</h3>
                        <p className="card-text">Más de 20 años apasionados por la música, ofreciendo los mejores instrumentos.</p>

                        {/* CAMBIAMOS "nosotros" POR "/GuitarSHOP/nosotros" */}
                        <Link to="/GuitarSHOP/nosotros" className="card-link">CONÓCENOS →</Link>
                    </div>

                    {/* Tarjeta 3 - CONTACTO / SOPORTE */}
                    <div className="card">
                        <h3 className="card-title">SOPORTE</h3>
                        <p className="card-text">¿Tienes dudas sobre los envíos o garantías? Nuestro equipo está listo para ayudarte.</p>
                        <Link to="contacto" className="card-link">AYUDA Y SOPORTE →</Link>
                    </div>

                </div>
            </section>
        </div>
    );
}