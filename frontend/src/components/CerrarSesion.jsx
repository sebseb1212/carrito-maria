import { useNavigate } from "react-router-dom";

function CerrarSesion() {
  const navigate = useNavigate();

  const cerrar = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("rol");
    alert("Sesión cerrada");
    navigate("/");
  };

  return <button onClick={cerrar}>Cerrar sesión</button>;
}

export default CerrarSesion;