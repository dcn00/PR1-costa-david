import { useState } from "react";

function Portfolio() {

  const [proyectos] = useState([
    { id: 1, nombre: "App de Gestión", descripcion: "Aplicación CRUD en React" },
    { id: 2, nombre: "Web Corporativa", descripcion: "Página empresarial responsive" },
    { id: 3, nombre: "Ecommerce", descripcion: "Tienda online con carrito de compra" }
  ]);

  return (
    <div>
      <h1>Proyectos realizados</h1>
      {proyectos.map((proyecto) => (
        <div key={proyecto.id}>
          <h3>{proyecto.nombre}</h3>
          <p>{proyecto.descripcion}</p>
        </div>
      ))}
    </div>
  );
}

export default Portfolio;