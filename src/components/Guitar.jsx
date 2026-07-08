// DETALLE CRÍTICO: Debe decir obligatoriamente "export default function Guitar"
export default function Guitar({ guitar, addToCart }) {

    // Desestructuramos las propiedades de cada guitarra de Supabase
    const { name, image, description, price } = guitar

    return (
        <div className="col-md-6 col-lg-4 my-4 row align-items-center">
            <div className="col-4">
                <img
                    className="img-fluid"
                    src={`img/${image}.jpg`} // <-- Cambiado: sin la barra "/" al principio
                    alt={`imagen guitarra ${name}`}
                />
            </div>
            <div className="col-8">
                <h3 className="text-black fs-4 fw-bold text-uppercase">{name}</h3>
                <p>{description}</p>
                <p className="fw-black text-primary fs-3">${price}</p>
                <button
                    type="button"
                    className="btn btn-dark w-100"
                    onClick={() => addToCart(guitar)}
                >Agregar al Carrito</button>
            </div>
        </div>
    )
}