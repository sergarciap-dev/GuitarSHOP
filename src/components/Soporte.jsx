import { Link } from 'react-router-dom';

export default function Soporte() {
    const faqs = [
        {
            id: 1,
            pregunta: "¿Los instrumentos vienen calibrados?",
            respuesta: "Sí, absolutamente. Cada guitarra e instrumento de nuestro catálogo pasa por nuestro taller de luthier donde se inspecciona, quinta y calibra con la acción óptima antes de ser despachado."
        },
        {
            id: 2,
            pregunta: "¿Cuáles son los plazos y costos de envío?",
            respuesta: "Realizamos envíos a todo el país. Los costos se calculan de manera automática al momento del pago según tu ubicación, y los tiempos de entrega varían entre 2 a 5 días hábiles."
        },
        {
            id: 3,
            pregunta: "¿Los cursos online tienen horarios fijos?",
            respuesta: "No, las lecciones están grabadas en alta definición para que puedas acceder, pausar y repetir el contenido las 24 horas del día, los 7 días de la semana, adaptándose por completo a tus tiempos."
        }
    ];

    // Estilo común premium para todos los campos de texto (inputs, select y textarea)
    const inputStyle = {
        backgroundColor: '#1a1a1a',
        color: '#ffffff',
        border: '1px solid #333333',
        padding: '12px 16px',
        fontSize: '0.95rem',
        outline: 'none',
        transition: 'all 0.3s ease'
    };

    return (
        <div className="w-100 min-vh-100 py-5" style={{ backgroundColor: '#090909', color: '#ffffff' }}>
            <div className="container-xl">

                {/* ENCABEZADO */}
                <header className="text-center mb-5">
                    <span className="text-uppercase fw-bold mb-2 d-block text-warning" style={{ letterSpacing: '3px', fontSize: '0.85rem' }}>
                        Centro de Ayuda
                    </span>
                    <h1 className="display-4 fw-black text-uppercase m-0" style={{ fontWeight: '900', letterSpacing: '-1px' }}>
                        Soporte & <span style={{ color: '#e99401' }}>Contacto</span>
                    </h1>
                    <p className="fs-5 mt-2 opacity-75" style={{ color: '#cbd5e1' }}>¿Tienes dudas o necesitas asistencia técnica? Estamos para ayudarte.</p>
                </header>

                <div className="row g-5 my-2">
                    {/* COLUMNA IZQUIERDA: PREGUNTAS FRECUENTES */}
                    <div className="col-lg-6">
                        <h2 className="fs-3 fw-bold mb-4 text-uppercase" style={{ color: '#ffffff', borderBottom: '2px solid #e99401', display: 'inline-block', paddingBottom: '5px' }}>
                            Preguntas Frecuentes
                        </h2>

                        <div className="d-flex flex-column gap-4 mt-2">
                            {faqs.map(faq => (
                                <div key={faq.id} className="p-4 rounded-4" style={{ backgroundColor: '#121212', border: '1px solid #1f1f1f' }}>
                                    <h3 className="h5 fw-bold mb-2" style={{ color: '#e99401' }}>{faq.pregunta}</h3>
                                    <p className="m-0" style={{ color: '#cbd5e1', fontWeight: '300', fontSize: '0.95rem', lineHeight: '1.6' }}>
                                        {faq.respuesta}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* COLUMNA DERECHA: FORMULARIO DE CONTACTO REDISEÑADO */}
                    {/* COLUMNA DERECHA: FORMULARIO DE CONTACTO REDISEÑADO */}
                    <div className="col-lg-6">
                        <h2 className="fs-3 fw-bold mb-4 text-uppercase" style={{ color: '#ffffff', borderBottom: '2px solid #e99401', display: 'inline-block', paddingBottom: '5px' }}>
                            Enviar Mensaje
                        </h2>

                        <form className="p-4 rounded-4 mt-2 shadow-lg" style={{ backgroundColor: '#121212', border: '1px solid #1f1f1f' }} onSubmit={(e) => e.preventDefault()}>

                            {/* CAMPO: NOMBRE */}
                            <div className="mb-4 text-start">
                                <label className="form-label small text-uppercase tracking-wider fw-semibold d-block mb-2" style={{ color: '#cbd5e1', fontSize: '0.75rem' }}>
                                    Nombre Completo
                                </label>
                                <input
                                    type="text"
                                    className="form-control rounded-3 custom-input w-100"
                                    style={inputStyle}
                                    placeholder="Ej. Sergio Garcia"
                                    required
                                />
                            </div>

                            {/* CAMPO: CORREO */}
                            <div className="mb-4 text-start">
                                <label className="form-label small text-uppercase tracking-wider fw-semibold d-block mb-2" style={{ color: '#cbd5e1', fontSize: '0.75rem' }}>
                                    Correo Electrónico
                                </label>
                                <input
                                    type="email"
                                    className="form-control rounded-3 custom-input w-100"
                                    style={inputStyle}
                                    placeholder="nombre@correo.com"
                                    required
                                />
                            </div>

                            {/* CAMPO: ASUNTO */}
                            <div className="mb-4 text-start">
                                <label className="form-label small text-uppercase tracking-wider fw-semibold d-block mb-2" style={{ color: '#cbd5e1', fontSize: '0.75rem' }}>
                                    Asunto
                                </label>
                                <select
                                    className="form-select rounded-3 custom-input w-100"
                                    style={inputStyle}
                                >
                                    <option style={{ backgroundColor: '#121212' }}>Asistencia con mi Compra / Envío</option>
                                    <option style={{ backgroundColor: '#121212' }}>Dudas sobre los Cursos Online</option>
                                    <option style={{ backgroundColor: '#121212' }}>Servicio Técnico o Luthier</option>
                                    <option style={{ backgroundColor: '#121212' }}>Otro Asunto</option>
                                </select>
                            </div>

                            {/* CAMPO: MENSAJE */}
                            <div className="mb-4 text-start">
                                <label className="form-label small text-uppercase tracking-wider fw-semibold d-block mb-2" style={{ color: '#cbd5e1', fontSize: '0.75rem' }}>
                                    Mensaje
                                </label>
                                <textarea
                                    className="form-control rounded-3 custom-input w-100"
                                    rows="4"
                                    style={{ ...inputStyle, resize: 'none' }}
                                    placeholder="Escribe tu mensaje o requerimiento aquí..."
                                    required
                                ></textarea>
                            </div>

                            <div className="mt-5 p-4 rounded-4" style={{ backgroundColor: '#121212', border: '1px solid #1f1f1f' }}>
                                <h4 className="h5 fw-bold mb-2" style={{ color: '#ffffff' }}>Comunidad Digital</h4>
                                <p className="small mb-3" style={{ color: '#cbd5e1' }}>Síguenos para ver demostraciones de sonido, reviews de instrumentos y soporte en tiempo real.</p>
                                <div className="d-flex gap-3">
                                    <a href="#" className="btn btn-sm btn-outline-light px-3 text-uppercase fw-bold" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>Instagram</a>
                                    <a href="#" className="btn btn-sm btn-outline-light px-3 text-uppercase fw-bold" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>YouTube</a>
                                </div>
                            </div>

                            <button type="submit" className="btn btn-warning w-100 py-3 text-uppercase fw-bold rounded-3 shadow"
                                style={{ backgroundColor: '#e99401', borderColor: '#e99401', color: '#000000', letterSpacing: '1px', fontSize: '0.9rem' }}>
                                Enviar Requerimiento
                            </button>
                        </form>
                    </div>
                </div>

                {/* RETORNO */}
                <div className="text-center my-5 pt-4">
                    <Link to="/GuitarSHOP" className="btn btn-outline-light btn-lg px-5 text-uppercase fw-bold rounded-pill"
                        style={{ letterSpacing: '1px', fontSize: '0.85rem', borderColor: '#ffffff' }}>
                        ← Volver a la Tienda
                    </Link>
                </div>

            </div>

            {/* Pequeño bloque de estilos CSS inyectado para controlar el comportamiento del foco (Focus) al hacer clic */}
            <style>{`
                .custom-input:focus {
                    background-color: #1a1a1a !important;
                    color: #ffffff !important;
                    border-color: #e99401 !important;
                    box-shadow: 0 0 8px rgba(233, 148, 1, 0.2) !important;
                }
                .custom-input::placeholder {
                    color: #555555 !important;
                }
            `}</style>
        </div>
    );
}