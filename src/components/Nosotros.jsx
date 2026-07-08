import { Link } from 'react-router-dom';

export default function Nosotros() {
    return (
        // Contenedor global de la ruta con fondo oscuro unificado para toda la pantalla
        <div className="w-100 min-vh-100 py-5" style={{ backgroundColor: '#090909', color: '#ffffff' }}>
            <div className="container-xl">
                
                {/* 1. HERO PRINCIPAL */}
                <div className="p-4 p-md-5 rounded-4 mb-5" style={{ backgroundColor: '#121212', border: '1px solid #1f1f1f' }}>
                    <div className="row align-items-center g-5">
                        <div className="col-lg-6">
                            <span className="text-uppercase fw-bold mb-2 d-block text-warning" style={{ letterSpacing: '3px', fontSize: '0.85rem' }}>
                                Est. 2006 / El Taller
                            </span>
                            <h1 className="display-4 fw-black text-uppercase mb-4" style={{ fontWeight: '900', letterSpacing: '-1px' }}>
                                Nuestra <span style={{ color: '#e99401' }}>Historia</span>
                            </h1>
                            <p className="fs-5 lh-base mb-4" style={{ color: '#f8fafc', fontWeight: '300', textAlign: 'justify' }}>
                                GuitarLA nació como un pequeño taller independiente de músicos para músicos. Nuestra misión siempre ha sido clara: seleccionar a mano los instrumentos más excepcionales, calibrarlos al límite de su rendimiento y ponerlos al alcance de quienes comparten nuestra misma obsesión por el sonido puro.
                            </p>
                            <p className="fs-5 lh-base mb-0" style={{ color: '#cbd5e1', fontWeight: '300', textAlign: 'justify' }}>
                                No somos una tienda tradicional; somos un santuario y una comunidad. Combinamos el arte clásico del luthier con una plataforma de aprendizaje online diseñada para romper los límites técnicos de nuestros alumnos desde el primer acorde.
                            </p>
                        </div>

                        <div className="col-lg-6 text-center">
                            <img 
                                src="https://images.unsplash.com/photo-1510915361894-db8b60106cb1?q=80&w=600&auto=format&fit=crop" 
                                alt="Taller de luthier GuitarLA" 
                                className="img-fluid rounded-4 shadow-lg"
                                style={{ 
                                    maxHeight: '380px', 
                                    objectFit: 'cover', 
                                    width: '100%',
                                    border: '1px solid #2a2a2a'
                                }}
                            />
                        </div>
                    </div>
                </div>

                {/* 2. ESTADÍSTICAS */}
                <div className="row g-4 text-center my-5 py-4 rounded-4" style={{ backgroundColor: '#121212', border: '1px solid #1f1f1f' }}>
                    <div className="col-6 col-md-3">
                        <h3 className="display-5 fw-bold m-0" style={{ color: '#e99401' }}>20+</h3>
                        <p className="text-uppercase tracking-wider small opacity-50 mt-1 mb-0">Años de Pasión</p>
                    </div>
                    <div className="col-6 col-md-3">
                        <h3 className="display-5 fw-bold m-0" style={{ color: '#ffffff' }}>5000+</h3>
                        <p className="text-uppercase tracking-wider small opacity-50 mt-1 mb-0">Clientes Felices</p>
                    </div>
                    <div className="col-6 col-md-3">
                        <h3 className="display-5 fw-bold m-0" style={{ color: '#e99401' }}>150+</h3>
                        <p className="text-uppercase tracking-wider small opacity-50 mt-1 mb-0">Cursos Activos</p>
                    </div>
                    <div className="col-6 col-md-3">
                        <h3 className="display-5 fw-bold m-0" style={{ color: '#ffffff' }}>100%</h3>
                        <p className="text-uppercase tracking-wider small opacity-50 mt-1 mb-0">Calibración</p>
                    </div>
                </div>

                {/* 3. TRAYECTORIA (TIMELINE) */}
                <section className="my-5 py-4">
                    <h3 className="text-center text-uppercase fw-bold mb-5" style={{ letterSpacing: '2px', color: '#ffffff' }}>Nuestra Trayectoria</h3>
                    <div className="row g-4">
                        <div className="col-md-4">
                            <div className="border-start ps-4 h-100" style={{ borderColor: '#e99401', borderWidth: '3px' }}>
                                <span className="fs-4 fw-bold mb-1 d-block" style={{ color: '#e99401' }}>2006</span>
                                <h4 className="h5 fw-bold text-white mb-2">El Origen</h4>
                                <p className="small" style={{ color: '#94a3b8' }}>Abrimos las puertas como un pequeño taller mecánico de guitarras en un garaje local.</p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="border-start ps-4 h-100" style={{ borderColor: '#ffffff', borderWidth: '3px', opacity: '0.5' }}>
                                <span className="fs-4 fw-bold mb-1 d-block" style={{ color: '#ffffff' }}>2016</span>
                                <h4 className="h5 fw-bold text-white mb-2">Primera Tienda Física</h4>
                                <p className="small" style={{ color: '#94a3b8' }}>Expandimos nuestras fronteras inaugurando nuestro primer showroom boutique de instrumentos curados.</p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="border-start ps-4 h-100" style={{ borderColor: '#e99401', borderWidth: '3px' }}>
                                <span className="fs-4 fw-bold mb-1 d-block" style={{ color: '#e99401' }}>2026</span>
                                <h4 className="h5 fw-bold text-white mb-2">Ecosistema Global</h4>
                                <p className="small" style={{ color: '#94a3b8' }}>Lanzamos la plataforma virtual uniendo la distribución de piezas exclusivas con educación online.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 4. POR QUÉ ELEGIRNOS (SIN EMOJIS - DISEÑO LIMPIO) */}
                <section className="p-4 p-md-5 rounded-4 my-5" style={{ backgroundColor: '#121212', border: '1px solid #1f1f1f' }}>
                    <h3 className="text-center text-uppercase fw-bold mb-5" style={{ letterSpacing: '1px' }}>Por qué elegirnos</h3>
                    <div className="row g-4 text-center">
                        <div className="col-md-4">
                            <div className="p-4 rounded h-100" style={{ backgroundColor: '#1a1a1a', border: '1px solid #2a2a2a' }}>
                                <h4 className="fw-bold mb-3" style={{ color: '#e99401', letterSpacing: '0.5px' }}>Calidad Curada</h4>
                                <p className="fs-6 m-0" style={{ color: '#cbd5e1', lineHeight: '1.6' }}>Cada instrumento pasa por una estricta revisión y calibración profesional antes de llegar a tus manos.</p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="p-4 rounded h-100" style={{ backgroundColor: '#1a1a1a', border: '1px solid #2a2a2a' }}>
                                <h4 className="fw-bold mb-3" style={{ color: '#e99401', letterSpacing: '0.5px' }}>Educación Real</h4>
                                <p className="fs-6 m-0" style={{ color: '#cbd5e1', lineHeight: '1.6' }}>Nuestros cursos están dictados por maestros activos en la industria que te guiarán paso a paso sin rodeos.</p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="p-4 rounded h-100" style={{ backgroundColor: '#1a1a1a', border: '1px solid #2a2a2a' }}>
                                <h4 className="fw-bold mb-3" style={{ color: '#e99401', letterSpacing: '0.5px' }}>Soporte Continuo</h4>
                                <p className="fs-6 m-0" style={{ color: '#cbd5e1', lineHeight: '1.6' }}>Garantía extendida en todos los instrumentos y un canal de soporte dedicado exclusivamente para ti.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 5. CALL TO ACTION FINALES */}
                <div className="text-center my-5 pt-4">
                    <h3 className="h4 fw-bold mb-3 text-uppercase" style={{ letterSpacing: '1px' }}>¿Listo para encontrar tu próxima guitarra?</h3>
                    <Link to="/GuitarSHOP" className="btn btn-lg px-5 text-uppercase fw-bold rounded-pill shadow mt-2" 
                          style={{ backgroundColor: '#e99401', borderColor: '#e99401', color: '#000000', letterSpacing: '1px', fontSize: '0.95rem' }}>
                        Explorar Catálogo →
                    </Link>
                </div>

            </div>
        </div>
    );
}