import Guitar from "./Guitar";

export default function Catalogo({ guitarras = [], loading, error, addToCart }) {
  if (loading) return <p className="text-center muted">Cargando guitarras...</p>;
  if (error) return <p className="alert alert-danger">No pudimos cargar el catálogo. Intenta de nuevo más tarde.</p>;
  if (guitarras.length === 0) return <p className="text-center muted">No hay guitarras disponibles.</p>;

  return (
    <div className="productos-grid-minimal">
      {guitarras.map((g) => (
        <Guitar key={g.id} guitar={g} addToCart={addToCart} />
      ))}
    </div>
  );
}
