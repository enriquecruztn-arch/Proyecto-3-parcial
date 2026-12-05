function Galeria() {
  const imagenes = [
    "maquillaje.jpeg",
    "cejas.jpeg",
    "pestañas.jpeg",
    "uñas.jpeg",
    "podologia.jpeg"
  ];

  return (
    <section id="galeria" className="seccion">
      <h2>Nuestra galería</h2>
      <div className="galeria">
        {imagenes.map((imagen, index) => (
          <img
            key={index}
            src={`/imagenes/${imagen}`}
            alt={`Trabajo de belleza ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

export default Galeria;