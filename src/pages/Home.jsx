import { useEffect } from "react";

function Home() {

  useEffect(() => {
    console.log("Página cargada correctamente");
  }, []);

  return (
    <div>
      <h1>Bienvenido a DigitalEvolution S.A</h1>
      <p>
        Somos un equipo de desarrolladores especializados en desarrollo web,
        aplicaciones y soluciones digitales innovadoras.
      </p>
    </div>
  );
}

export default Home;