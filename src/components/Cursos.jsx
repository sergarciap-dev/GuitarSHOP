export default function Cursos() {
    // ... tu lógica (listaCursos, estados, etc.) ...
    return (
        <div className="cursos-wrapper">
            <section className="cursos-hero-section">
                <div className="container-xl">
                    <span className="soporte-subtitulo">GuitarLA Academy</span>
                    <h1>Nuestros Cursos</h1>
                    <p className="cursos-hero-desc">Programas profesionales diseñados para liberar tu verdadero potencial técnico y musical.</p>
                </div>
            </section>

            <section className="container-xl my-5 pt-2">
                <div className="row">
                    <div className="col-12">
                        {listaCursos.map((curso) => (
                            <div key={curso.id} className="curso-row-card">
                                {/* ... estructura de card ... */}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            {/* ... el resto del JSX sin estilos en línea ... */}
        </div>
    );
}