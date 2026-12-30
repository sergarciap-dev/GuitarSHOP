export function rutaImagen(image) {
  if (image?.startsWith("http")) return image;
  const nombre = String(image || "")
    .replace(/^\/?(img\/)?/, "")
    .replace(/\.jpg$/i, "");
  return `${import.meta.env.BASE_URL}img/${nombre}.jpg`;
}

export default function Guitar({ guitar, addToCart }) {
  const { name, image, description, price, stock } = guitar;
  const agotada = stock !== undefined && stock !== null && Number(stock) <= 0;

  return (
    <article className="producto-card-minimal">
      <img className="producto-img-minimal" src={rutaImagen(image)} alt={`Guitarra ${name}`} loading="lazy" />
      <h3 className="h5 mt-3">{name}</h3>
      <p className="small muted flex-grow-1">{description}</p>
      <div className="pt-3 border-top d-flex justify-content-between align-items-center">
        <span className="producto-price-minimal">${price}</span>
        <button type="button" className="btn btn-main" disabled={agotada} onClick={() => addToCart(guitar)}>
          {agotada ? "Agotada" : "Agregar al carrito"}
        </button>
      </div>
    </article>
  );
}
