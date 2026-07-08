import Guitar from "./Guitar"

export default function Tienda(props) {
  // Extraemos las variables de manera segura
  const guitarras = props.data || [];
  const addToCart = props.addToCart;

  return (
    <main className="container-xl mt-5">
      <h2 className="text-center my-5 text-white fs-1">Nuestra Colección</h2>

      <div className="row mt-5">
        {guitarras.length === 0 ? (
          <p className="text-white text-center fs-4">Cargando guitarras desde la base de datos...</p>
        ) : (
          guitarras.map((guitar, index) => (
            <Guitar
              // Usamos el id, y si no existe, el index asegura una key única obligatoria
              key={guitar.id || index}
              guitar={guitar}
              addToCart={addToCart}
            />
          ))
        )}
      </div>
    </main>
  )
}