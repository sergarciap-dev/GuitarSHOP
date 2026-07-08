import { Link } from 'react-router-dom';

export default function Cursos() {
    // Datos estáticos de ejemplo para los cursos de GuitarLA
    const listaCursos = [
        {
            id: 1,
            titulo: "Guitarra Eléctrica Inicial",
            descripcion: "Domina las técnicas fundamentales, acordes básicos y tus primeros riffs desde cero con una metodología totalmente práctica.",
            duración: "12 semanas",
            nivel: "Principiante",
            precio: "$49.900"
        },
        {
            id: 2,
            titulo: "Taller de Blues & Improvisación",
            descripcion: "Aprende la escala pentatónica, fraseo, bendings y la estructura del blues para empezar a crear tus propios solos con alma.",
            duración: "8 semanas",
            nivel: "Intermedio",
            precio: "$59.900"
        },
        {
            id: 3,
            titulo: "Técnicas Avanzadas y Solos",
            descripcion: "Lleva tu velocidad y precisión al límite. Introducción avanzada al alternate picking, sweep picking y tapping profesional.",
            duración: "16 semanas",
            nivel: "Avanzado",
            precio: "$79.900"
        }
    ];

    return (
        <div className="w-100 min-vh-100 py-5" style={{ backgroundColor: '#090909', color: '#ffffff' }}>
            <div className="container-xl">
                
                {/* ENCABEZADO */}
                <header className="text-center mb-5">
                    <span className="text-uppercase fw-bold mb-2 d-block text-warning" style={{ letterSpacing: '3px', fontSize: '0.85rem' }}>
                        Aprende con Expertos
                    </span>
                    <h1 className="display-4 fw-black text-uppercase m-0" style={{ fontWeight: '900', letterSpacing: '-1px' }}>
                        Nuestros <span style={{ color: '#e99401' }}>Cursos</span>
                    </h1>
                    <p className="fs-5 mt-2 opacity-75" style={{ color: '#cbd5e1' }}>Programas diseñados para potenciar tu talento musical</p>
                </header>

                {/* GRILLA DE CURSOS */}
                <div className="row g-4 my-4">
                    {listaCursos.map(curso => (
                        <div key={curso.id} className="col-md-4">
                            <div className="p-4 rounded-4 h-100 d-flex flex-column justify-content-between" 
                                 style={{ backgroundColor: '#121212', border: '1px solid #1f1f1f' }}>
                                
                                <div>
                                    {/* Etiquetas de información superior */}
                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                        <span className="badge rounded-pill px-3 py-2 text-black fw-bold" style={{ backgroundColor: '#e99401', fontSize: '0.75rem' }}>
                                            {curso.nivel}
                                        </span>
                                        <span className="small text-secondary fw-semibold">{curso.duración}</span>
                                    </div>

                                    {/* Título y descripción */}
                                    <h3 className="h4 fw-bold mb-3" style={{ color: '#ffffff' }}>{curso.titulo}</h3>
                                    <p className="fs-6 lh-base" style={{ color: '#cbd5e1', fontWeight: '300', textAlign: 'justify' }}>
                                        {curso.descripcion}
                                    </p>
                                </div>

                                {/* Precio y botón de inscripción */}
                                <div className="mt-4 pt-3 border-top" style={{ borderColor: '#1f1f1f' }}>
                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                        <span className="text-secondary small text-uppercase tracking-wider">Valor total</span>
                                        <span className="fs-4 fw-bold" style={{ color: '#ffffff' }}>{curso.precio}</span>
                                    </div>
                                    <button className="btn btn-outline-light w-100 py-2 text-uppercase fw-bold rounded-3" 
                                            style={{ fontSize: '0.85rem', letterSpacing: '1px' }}>
                                        Inscribirme
                                    </button>
                                </div>

                            </div>
                        </div>
                    ))}
                </div>

                {/* CALL TO ACTION RETORNO */}
                <div className="text-center my-5 pt-4">
                    <Link to="/GuitarSHOP" className="btn btn-warning btn-lg px-5 text-uppercase fw-bold rounded-pill shadow" 
                          style={{ backgroundColor: '#e99401', borderColor: '#e99401', color: '#000000', letterSpacing: '1px', fontSize: '0.95rem' }}>
                        Volver a la Tienda
                    </Link>
                </div>

            </div>
        </div>
    );
}