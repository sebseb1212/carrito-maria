import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [usuario, setUsuario] = useState("");
  const [contraseña, setContraseña] = useState("");
  const navigate = useNavigate();

  const ingresar = async () => {
    if (!usuario || !contraseña) {
      alert("Completá los campos");
      return;
    }
    try {
      const res = await axios.post("http://localhost:3000/login", {
        usuario,
        contraseña
      });

      if (res.data.success) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("rol", res.data.rol);
        navigate("/inicio");
      } else {
        alert("Usuario o contraseña incorrectos");
      }
    } catch (error) {
      alert("Error en el servidor");
    }
  };

  return (
    <div className="container">
      <h1>Login</h1>
      <input
        placeholder="Usuario"
        value={usuario}
        onChange={(e) => setUsuario(e.target.value)}
      />
      <input
        type="password"
        placeholder="Contraseña"
        value={contraseña}
        onChange={(e) => setContraseña(e.target.value)}
      />
      <button onClick={ingresar}>Ingresar</button>
    </div>
  );
}

export default Login;