import CerrarSesion from "../components/CerrarSesion";
import { useNavigate } from "react-router-dom";

function Inicio() {
  const navigate = useNavigate();
  const rol = localStorage.getItem("rol");

  return (
    <div className="container">
      <h1>Bienvenido al sistema</h1>
      <p>Rol: {rol}</p>

      {rol === "admin" && (
        <button onClick={() => navigate("/usuarios")}>
          Gestión de usuarios
        </button>
      )}

      <button onClick={() => navigate("/tienda")}>
        Ir a la tienda
      </button>

      <br /><br />
      <CerrarSesion />
    </div>
  );
}

export default Inicio;