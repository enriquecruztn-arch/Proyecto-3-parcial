import { useState } from "react";

function Galeria() {
  const imagenes = [
    "maquillaje.jpeg",
    "cejas.jpeg",
    "pestañas.jpeg",
    "uñas.jpeg",
    "podologia.jpeg",
    "WhatsApp Image 2026-12-09 at 11.13.28.jpeg",
    "WhatsApp Image 2026-12-09 at 11.13.28 (1).jpeg",
    "WhatsApp Image 2026-12-09 at 11.13.29.jpeg",
    "WhatsApp Image 2026-12-09 at 11.13.29 (1).jpeg",
    "WhatsApp Image 2026-12-09 at 11.13.29 (2).jpeg",
    "WhatsApp Image 2026-12-09 at 11.13.29 (3).jpeg",
    "WhatsApp Image 2026-12-09 at 11.13.29 (4).jpeg",
    "WhatsApp Image 2026-12-09 at 11.13.29 (5).jpeg"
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