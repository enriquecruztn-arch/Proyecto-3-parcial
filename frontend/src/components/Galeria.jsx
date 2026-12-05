import { useState } from "react";

function Galeria() {
  const imagenes = [
    "maquillaje.jpeg",
    "cejas.jpeg",
    "pestañas.jpeg",
    "uñas.jpeg",
    "podologia.jpeg"
  ];
  const [indice, setIndice] = useState(0);
  const imagenActual = imagenes[indice];

  return (
    <section id="galeria" className="seccion">
      <h2>Galería de Belleza</h2>
      <p>Aquí puedes conocer algunos de nuestros trabajos y ver los resultados de nuestros servicios.</p>
      <div className="carrusel" role="group" aria-label="Carrusel de fotografías">
        <button
          type="button"
          className="boton"
          aria-label="Ver fotografía anterior"
          onClick={() => setIndice((actual) => (actual - 1 + imagenes.length) % imagenes.length)}
        >
          <span aria-hidden="true">‹</span>
        </button>
        <img
          src={`/foto/${imagenActual}`}
          alt={`Trabajo de belleza: ${imagenActual.replace(".jpeg", "")}`}
        />
        <button
          type="button"
          className="boton"
          aria-label="Ver fotografía siguiente"
          onClick={() => setIndice((actual) => (actual + 1) % imagenes.length)}
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>
    </section>
  );
}

export default Galeria;