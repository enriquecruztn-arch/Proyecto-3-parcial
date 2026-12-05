function Servicios() {
  const servicios = [
    "Podología",
    "Micropigmentación",
    "Aplicación de pestañas",
    "Uñas",
    "Maquillaje",
    "Peinados para eventos sociales",
    "Alaciados",
    "Diseño de cejas",
    "Rizado de pestañas"
  ];

  return (
    <section id="servicios" className="seccion">
      <h2>Nuestros servicios</h2>
      <div className="contenedor-tarjetas">
        {servicios.map((servicio, index) => (
          <div className="tarjeta" key={index}>
            <h3>{servicio}</h3>
            <p>Servicio profesional para resaltar tu belleza.</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Servicios;