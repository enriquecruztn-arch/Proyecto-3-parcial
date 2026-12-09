function Productos() {
  const productos = [
    "Cremas para hidratar la piel",
    "Suero facial de vitamina C",
    "Protector solar facial",
    "Agua micelar",
    "Mascarillas para el cabello",
    "Crema hidratante facial"
  ];

  return (
    <section id="productos" className="seccion">
      <h2>Productos de belleza</h2>
      <div className="contenedor-tarjetas">
        {productos.map((producto, index) => (
          <div className="tarjeta" key={index}>
            <h3>{producto}</h3>
            <p>Productos para el cuidado y la belleza personal.</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Productos;