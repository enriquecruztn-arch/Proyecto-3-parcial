function Citas() {
  function enviarCita(event) {
    event.preventDefault();

    const formulario = new FormData(event.target);
    const nombre = formulario.get("nombre");
    const servicio = formulario.get("servicio");
    const fecha = formulario.get("fecha");
    const comentarios = formulario.get("comentarios");

    const mensaje = `Hola, quiero solicitar una cita.%0ANombre: ${nombre}%0AServicio: ${servicio}%0AFecha: ${fecha}%0AComentarios: ${comentarios || "Sin comentarios"}`;

    window.open(`https://wa.me/525529333430?text=${mensaje}`, "_blank");
  }

  return (
    <section id="citas" className="seccion">
      <h2>Solicita tu cita</h2>
      <p className="subtitulo-cita">
        Llena este pequeño formulario y envíanos tu solicitud por WhatsApp.
      </p>

      <form id="formularioCita" className="formulario" onSubmit={enviarCita}>
        <label htmlFor="nombre">Nombre completo:</label>
        <input id="nombre" name="nombre" type="text" placeholder="Escribe tu nombre" required />

        <label htmlFor="servicio">Servicio que deseas:</label>
        <select id="servicio" name="servicio" required defaultValue="">
          <option value="" disabled>Selecciona un servicio</option>
          <option>Podología</option>
          <option>Micropigmentación</option>
          <option>Pestañas</option>
          <option>Uñas</option>
          <option>Maquillaje</option>
          <option>Peinados</option>
          <option>Alaciados</option>
          <option>Diseño de cejas</option>
        </select>

        <label htmlFor="fecha">Fecha deseada:</label>
        <input id="fecha" name="fecha" type="date" required />

        <label htmlFor="comentarios">Comentarios adicionales:</label>
        <textarea
          id="comentarios"
          name="comentarios"
          rows="4"
          placeholder="Cuéntanos algún detalle de tu cita"
        />

        <button type="submit" className="boton">
          Enviar solicitud por WhatsApp
        </button>
      </form>
    </section>
  );
}

export default Citas;