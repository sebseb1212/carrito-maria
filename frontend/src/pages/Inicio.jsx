import CerrarSesion from "../components/CerrarSesion";
import { useNavigate } from "react-router-dom";

function Inicio() {
  const navigate = useNavigate();
  const rol = localStorage.getItem("rol");

  return (
    <div className="container">
      <h1>Bienvenido al sistema</h1>
      <p>Rol: {rol}</p>

      <button onClick={() => navigate("/usuarios")}>
        Ir a gestión de usuarios
      </button>

      <br /><br />

      <CerrarSesion />
    </div>
  );
}

export default Inicio;