import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>DigitalEvolution S.A</h2>
      <ul>
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/projects">Portfolio</Link></li>
        <li><Link to="/contact">Contacto</Link></li>
        <li><Link to="/newsletter">Newsletter</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;