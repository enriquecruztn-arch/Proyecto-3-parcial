import { useState } from "react";

function Opiniones() {
  const [nombre, setNombre] = useState("");
  const [opinion, setOpinion] = useState("");
  const [opiniones, setOpiniones] = useState([]);

  function publicarOpinion(event) {
    event.preventDefault();

    setOpiniones([
      ...opiniones,
      { nombre, opinion }
    ]);

    setNombre("");
    setOpinion("");
  }

  return (
    <section className="seccion" id="opiniones">
      <h2>Opiniones de nuestros clientes</h2>

      <form className="formulario" onSubmit={publicarOpinion}>
        <input
          value={nombre}
          onChange={(event) => setNombre(event.target.value)}
          placeholder="Tu nombre"
          required
        />

        <textarea
          value={opinion}
          onChange={(event) => setOpinion(event.target.value)}
          placeholder="Escribe tu opinión"
          required
        />

        <button className="boton" type="submit">
          Publicar opinión
        </button>
      </form>

      <div className="contenedor-tarjetas">
        {opiniones.map((item, index) => (
          <div className="tarjeta" key={index}>
            <h3>{item.nombre}</h3>
            <p>{item.opinion}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Opiniones;