import Catalogo from "./Catalogo";

export default function Tienda({ data, loading, error, addToCart }) {
  return (
    <div className="container-xl page">
      <h1 className="h2 mb-4">Guitarras</h1>
      <Catalogo guitarras={data} loading={loading} error={error} addToCart={addToCart} />
    </div>
  );
}
