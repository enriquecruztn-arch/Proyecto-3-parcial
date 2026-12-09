function Ubicacion() {
  return (
    <section id="ubicacion" className="seccion">
      <h2>¿Dónde estamos?</h2>
      <p>Calle Quince y Cama de Piedra, Ciudad Nezahualcóyotl, Estado de México.</p>

      <iframe
        title="Ubicación de Sala de Belleza Miriam Osorio"
        src="https://www.google.com/maps?q=Calle%20Quince%20y%20Cama%20de%20Piedra%2C%20Ciudad%20Nezahualcoyotl&output=embed"
        width="100%"
        height="350"
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
      ></iframe>
    </section>
  );
}

export default Ubicacion;