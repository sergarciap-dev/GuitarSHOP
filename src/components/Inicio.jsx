export default function Inicio({ guitarras, agregarCarrito }) {
  return (
    <div className="w-100 landing-wrapper">
      <section className="cursos-hero-section">
        <div className="container-xl">
          <span className="soporte-subtitulo mb-2 d-block">
            The ultimate collection
          </span>
          <h1
            style={{
              fontSize: "4.5rem",
              fontWeight: "900",
              letterSpacing: "-2.5px",
              color: "#ffffff",
            }}
          >
            GuitarLA
          </h1>
          <p className="cursos-hero-desc">
            Explora nuestra exclusiva selección de instrumentos legendarios,
            forjados para músicos exigentes.
          </p>
        </div>
      </section>

      <main className="container-xl my-5 pt-4">
        <header className="text-center mb-5">
          <span className="soporte-subtitulo mb-2 d-block">
            Handcrafted quality
          </span>
          <h2 className="fs-1 fw-black text-uppercase m-0 text-white">
            Nuestra Colección
          </h2>
          <p className="small text-secondary mt-1">
            Instrumentos icónicos, sonido inigualable.
          </p>
        </header>

        <div className="productos-grid-minimal">
          {guitarras &&
            guitarras.map((guitarra) => (
              <div key={guitarra.id} className="producto-card-minimal">
                <div className="text-start">
                  <img
                    className="producto-img-minimal"
                    src={
                      guitarra.image?.startsWith("http")
                        ? guitarra.image
                        : `${import.meta.env.BASE_URL}img/${String(
                            guitarra.image || "",
                          )
                            .replace(/^\/?(img\/)?/, "")
                            .replace(/\.jpg$/i, "")}.jpg`
                    }
                    alt={`Imagen guitarra ${guitarra.name}`}
                  />
                  <h3 className="producto-title-minimal text-white mt-3">
                    {guitarra.name}
                  </h3>
                  <p
                    className="small mb-4 text-muted"
                    style={{ lineHeight: "1.6", fontSize: "0.85rem" }}
                  >
                    {guitarra.description}
                  </p>
                </div>
                <div className="pt-3 border-top border-secondary border-opacity-10 d-flex justify-content-between align-items-center">
                  <span className="producto-price-minimal fs-4 text-primary fw-bold">
                    ${guitarra.price}
                  </span>
                  <button
                    type="button"
                    className="btn btn-dark"
                    onClick={() => agregarCarrito(guitarra)}
                  >
                    Añadir
                  </button>
                </div>
              </div>
            ))}
        </div>
      </main>
    </div>
  );
}
