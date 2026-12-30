import { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

const asuntos = ["Consulta sobre una guitarra", "Problema con mi compra", "Cursos", "Ajuste o reparación", "Otro"];

export default function Soporte() {
  const [estado, setEstado] = useState("listo");

  async function enviar(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setEstado("enviando");
    const { error } = await supabase.from("tickets").insert([
      {
        cliente: `${f.get("nombre")} (${f.get("correo")})`,
        asunto: f.get("asunto"),
        mensaje: f.get("mensaje"),
        prioridad: "Media",
      },
    ]);
    setEstado(error ? "error" : "enviado");
  }

  return (
    <>
      <section className="cursos-hero-section">
        <div className="container-xl">
          <h1>Soporte y contacto</h1>
          <p className="cursos-hero-desc">Cuéntanos qué necesitas sobre tu instrumento, tu compra o tus cursos.</p>
        </div>
      </section>

      <div className="container-xl page">
        <div className="row g-4">
          <div className="col-lg-8">
            {estado === "enviado" ? (
              <div className="panel" role="status">
                <h2 className="h5">Mensaje enviado</h2>
                <p className="muted">Recibimos tu consulta.</p>
                <button type="button" className="btn btn-main" onClick={() => setEstado("listo")}>Enviar otro mensaje</button>
              </div>
            ) : (
              <form className="panel" onSubmit={enviar}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold" htmlFor="nombre">Nombre</label>
                    <input id="nombre" name="nombre" className="form-control" autoComplete="name" maxLength="80" required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold" htmlFor="correo">Correo electrónico</label>
                    <input id="correo" name="correo" type="email" className="form-control" autoComplete="email" maxLength="120" required />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold" htmlFor="asunto">Asunto</label>
                    <select id="asunto" name="asunto" className="form-select">
                      {asuntos.map((a) => <option key={a}>{a}</option>)}
                    </select>
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold" htmlFor="mensaje">Mensaje</label>
                    <textarea id="mensaje" name="mensaje" className="form-control" rows="5" maxLength="1000" required />
                  </div>
                </div>
                {estado === "error" && <div className="alert alert-danger small mt-3 mb-0" role="alert">No pudimos enviar tu mensaje. Intenta nuevamente.</div>}
                <button type="submit" className="btn btn-main mt-3" disabled={estado === "enviando"}>
                  {estado === "enviando" ? "Enviando..." : "Enviar mensaje"}
                </button>
              </form>
            )}
          </div>
          <div className="col-lg-4">
            <aside className="panel">
              <h2 className="h6">Antes de escribir</h2>
              <p className="small muted">Si es sobre una guitarra, indica el modelo. Si es sobre una compra, incluye la fecha y el correo que usaste.</p>
              <Link to="/guitarras">Ver guitarras</Link>
              <br />
              <Link to="/cursos">Ver cursos</Link>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
