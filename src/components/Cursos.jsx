import { Link } from "react-router-dom";

const listaCursos = [
  { id: 1, titulo: "Guitarra Eléctrica Inicial", nivel: "Principiante", duracion: "12 semanas", precio: 49,
    descripcion: "Domina las técnicas fundamentales, acordes básicos y tus primeros riffs desde cero con una metodología totalmente práctica." },
  { id: 2, titulo: "Taller de Blues & Improvisación", nivel: "Intermedio", duracion: "8 semanas", precio: 59,
    descripcion: "Aprende la escala pentatónica, fraseo, bendings y la estructura del blues para empezar a crear tus propios solos con alma." },
  { id: 3, titulo: "Técnicas Avanzadas y Solos", nivel: "Avanzado", duracion: "16 semanas", precio: 79,
    descripcion: "Lleva tu velocidad y precisión al límite. Introducción avanzada al alternate picking, sweep picking y tapping profesional." },
];

export default function Cursos({ cart, agregarCarrito }) {
  return (
    <>
      <section className="cursos-hero-section">
        <div className="container-xl">
          <span className="soporte-subtitulo">Aprende con expertos</span>
          <h1>Nuestros cursos</h1>
          <p className="cursos-hero-desc">Programas diseñados para potenciar tu talento musical.</p>
        </div>
      </section>

      <div className="container-xl page">
        <div className="grid-cursos">
          {listaCursos.map((curso) => {
            // Prefijo para que no choque con el id de una guitarra
            const id = `curso-${curso.id}`;
            const agregado = cart.some((item) => item.id === id);
            return (
              <article key={curso.id} className="producto-card-minimal">
                <p className="small muted">{curso.nivel} · {curso.duracion}</p>
                <h2 className="h5">{curso.titulo}</h2>
                <p className="small muted flex-grow-1">{curso.descripcion}</p>
                <p className="producto-price-minimal border-top pt-3">US${curso.precio}</p>
                <button
                  type="button"
                  className="btn btn-main"
                  disabled={agregado}
                  onClick={() => agregarCarrito({ id, name: curso.titulo, price: curso.precio, esCurso: true })}
                >
                  {agregado ? "En el carrito" : "Inscribirme"}
                </button>
              </article>
            );
          })}
        </div>
        <div className="text-center mt-4">
          <Link to="/guitarras">Volver a la tienda</Link>
        </div>
      </div>
    </>
  );
}
