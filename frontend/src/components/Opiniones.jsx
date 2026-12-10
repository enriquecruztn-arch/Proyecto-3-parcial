import { useState } from "react";

function Opiniones() {
  const [nombre, setNombre] = useState("");
  const [opinion, setOpinion] = useState("");
  const [calificacion, setCalificacion] = useState(5);
  const [opiniones, setOpiniones] = useState([]);

  function publicarOpinion(event) {
    event.preventDefault();

    setOpiniones((actuales) => [
      {
        nombre: nombre.trim(),
        opinion: opinion.trim(),
        calificacion
      },
      ...actuales
    ]);

    setNombre("");
    setOpinion("");
    setCalificacion(5);
  }

  return (
    <section className="seccion opiniones" id="opiniones">
      <div className="opiniones-encabezado">
        <h2>Opiniones de nuestros clientes</h2>
        <p>Tu opinión nos ayuda a seguir ofreciendo un servicio de excelencia.</p>
      </div>

      <div className="opiniones-contenido">
        <form className="formulario-opinion" onSubmit={publicarOpinion}>
          <h3>Comparte tu experiencia</h3>

          <label htmlFor="nombre-opinion">Nombre</label>
          <input
            id="nombre-opinion"
            value={nombre}
            onChange={(event) => setNombre(event.target.value)}
            placeholder="Tu nombre"
            minLength={2}
            required
          />

          <label htmlFor="texto-opinion">Tu opinión</label>
          <textarea
            id="texto-opinion"
            value={opinion}
            onChange={(event) => setOpinion(event.target.value)}
            placeholder="Cuéntanos cómo fue tu visita"
            minLength={10}
            rows="4"
            required
          />

          <fieldset className="calificacion-opinion">
            <legend>Calificación</legend>
            <div className="estrellas" aria-label="Selecciona una calificación">
              {[1, 2, 3, 4, 5].map((numero) => (
                <button
                  type="button"
                  key={numero}
                  className={numero <= calificacion ? "estrella activa" : "estrella"}
                  aria-label={`${numero} ${numero === 1 ? "estrella" : "estrellas"}`}
                  aria-pressed={numero === calificacion}
                  onClick={() => setCalificacion(numero)}
                >
                  ★
                </button>
              ))}
            </div>
          </fieldset>

          <button className="boton boton-opinion" type="submit">
            Publicar opinión
          </button>
        </form>

        <div className="lista-opiniones" aria-live="polite">
          {opiniones.map((item, index) => (
            <article className="tarjeta-opinion" key={`${item.nombre}-${index}`}>
              <div className="tarjeta-opinion-top">
                <div className="avatar-opinion" aria-hidden="true">
                  {item.nombre.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3>{item.nombre}</h3>
                  <div className="estrellas-leidas" aria-label={`${item.calificacion} estrellas`}>
                    {"★".repeat(item.calificacion)}
                    <span>{"★".repeat(5 - item.calificacion)}</span>
                  </div>
                </div>
              </div>
              <p>{item.opinion}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Opiniones;