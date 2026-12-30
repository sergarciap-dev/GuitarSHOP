import { Link } from 'react-router-dom';

export default function Nosotros() {
    return (
        // Contenedor global de la ruta con fondo oscuro unificado para toda la pantalla
        <div className="page">
            <div className="container-xl">
                
                {/* 1. HERO PRINCIPAL */}
                <div className="panel p-md-5 mb-5">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-6">
                            <span className="text-uppercase fw-bold mb-2 d-block">
                                Est. 2006 / El Taller
                            </span>
                            <h1 className="display-4 text-uppercase mb-4">
                                Nuestra <span>Historia</span>
                            </h1>
                            <p className="fs-5 lh-base mb-4">
                                GuitarLA nació como un pequeño taller independiente de músicos para músicos. Nuestra misión siempre ha sido clara: seleccionar a mano los instrumentos más excepcionales, calibrarlos al límite de su rendimiento y ponerlos al alcance de quienes comparten nuestra misma obsesión por el sonido puro.
                            </p>
                            <p className="fs-5 lh-base mb-0">
                                No somos una tienda tradicional; somos un santuario y una comunidad. Combinamos el arte clásico del luthier con una plataforma de aprendizaje online diseñada para romper los límites técnicos de nuestros alumnos desde el primer acorde.
                            </p>
                        </div>

                        <div className="col-lg-6 text-center">
                            <img 
                                src="https://images.unsplash.com/photo-1510915361894-db8b60106cb1?q=80&w=600&auto=format&fit=crop" 
                                alt="Taller de luthier GuitarLA" 
                                className="about-img"
                            />
                        </div>
                    </div>
                </div>

                {/* 2. ESTADÍSTICAS */}
                <div className="row g-4 text-center my-5 py-4 panel mx-0">
                    <div className="col-6 col-md-3">
                        <h3 className="stat">20+</h3>
                        <p className="text-uppercase tracking-wider small muted mt-1 mb-0">Años de Pasión</p>
                    </div>
                    <div className="col-6 col-md-3">
                        <h3 className="stat">5000+</h3>
                        <p className="text-uppercase tracking-wider small muted mt-1 mb-0">Clientes Felices</p>
                    </div>
                    <div className="col-6 col-md-3">
                        <h3 className="stat">150+</h3>
                        <p className="text-uppercase tracking-wider small muted mt-1 mb-0">Cursos Activos</p>
                    </div>
                    <div className="col-6 col-md-3">
                        <h3 className="stat">100%</h3>
                        <p className="text-uppercase tracking-wider small muted mt-1 mb-0">Calibración</p>
                    </div>
                </div>

                {/* 3. TRAYECTORIA (TIMELINE) */}
                <section className="my-5 py-4">
                    <h3 className="text-center text-uppercase fw-bold mb-5">Nuestra Trayectoria</h3>
                    <div className="row g-4">
                        <div className="col-md-4">
                            <div className="timeline">
                                <span className="fs-4 fw-bold mb-1 d-block">2006</span>
                                <h4 className="h5 fw-bold mb-2">El Origen</h4>
                                <p className="small muted">Abrimos las puertas como un pequeño taller mecánico de guitarras en un garaje local.</p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="timeline">
                                <span className="fs-4 fw-bold mb-1 d-block">2016</span>
                                <h4 className="h5 fw-bold mb-2">Primera Tienda Física</h4>
                                <p className="small muted">Expandimos nuestras fronteras inaugurando nuestro primer showroom boutique de instrumentos curados.</p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="timeline">
                                <span className="fs-4 fw-bold mb-1 d-block">2026</span>
                                <h4 className="h5 fw-bold mb-2">Ecosistema Global</h4>
                                <p className="small muted">Lanzamos la plataforma virtual uniendo la distribución de piezas exclusivas con educación online.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 4. POR QUÉ ELEGIRNOS (SIN EMOJIS - DISEÑO LIMPIO) */}
                <section className="panel p-md-5 my-5">
                    <h3 className="text-center text-uppercase fw-bold mb-5">Por qué elegirnos</h3>
                    <div className="row g-4 text-center">
                        <div className="col-md-4">
                            <div className="panel h-100">
                                <h4 className="fw-bold mb-3">Calidad Curada</h4>
                                <p className="fs-6 m-0">Cada instrumento pasa por una estricta revisión y calibración profesional antes de llegar a tus manos.</p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="panel h-100">
                                <h4 className="fw-bold mb-3">Educación Real</h4>
                                <p className="fs-6 m-0">Nuestros cursos están dictados por maestros activos en la industria que te guiarán paso a paso sin rodeos.</p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="panel h-100">
                                <h4 className="fw-bold mb-3">Soporte Continuo</h4>
                                <p className="fs-6 m-0">Garantía extendida en todos los instrumentos y un canal de soporte dedicado exclusivamente para ti.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 5. CALL TO ACTION FINALES */}
                <div className="text-center my-5 pt-4">
                    <h3 className="h4 fw-bold mb-3 text-uppercase">¿Listo para encontrar tu próxima guitarra?</h3>
                    <Link to="/guitarras" className="btn btn-main px-5">
                        Explorar Catálogo →
                    </Link>
                </div>

            </div>
        </div>
    );
}