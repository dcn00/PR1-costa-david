import { useState } from "react";

function Newsletter() {

  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Suscripción realizada correctamente");
  };

  return (
    <div>
      <h1>Suscríbete a nuestro Newsletter</h1>
      <p>Recibirás noticias y proyectos cada mes.</p>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Introduce tu email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit">Suscribirse</button>
      </form>
    </div>
  );
}

export default Newsletter;