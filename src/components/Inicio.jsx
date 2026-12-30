import { Link } from "react-router-dom";
import Catalogo from "./Catalogo";

export default function Inicio({ guitarras, loading, error, agregarCarrito }) {
  return (
    <>
      <section className="cursos-hero-section">
        <div className="container-xl">
          <h1 className="display-4">GuitarLA</h1>
          <p className="cursos-hero-desc">
            Explora nuestra exclusiva selección de instrumentos legendarios, forjados para músicos exigentes.
          </p>
        </div>
      </section>
      <div className="container-xl page">
        <h2 className="text-center mb-4">Guitarras destacadas</h2>
        <Catalogo guitarras={guitarras.slice(0, 4)} loading={loading} error={error} addToCart={agregarCarrito} />
        <div className="text-center mt-4">
          <Link to="/guitarras" className="btn btn-main">Ver todas las guitarras</Link>
        </div>
      </div>
    </>
  );
}
