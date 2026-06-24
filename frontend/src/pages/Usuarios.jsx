import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getUsuarios,
  createUsuario,
  updateUsuario,
  deleteUsuario
} from "../api/usuarios.js";

import Formulario from "../components/Formulario.jsx";
import ListaUsuarios from "../components/ListaUsuarios.jsx";
import Busqueda from "../components/Busqueda.jsx";
import CerrarSesion from "../components/CerrarSesion.jsx";

function Usuarios() {
  const navigate = useNavigate();
  const rol = localStorage.getItem("rol");
  const esAdmin = rol === "admin";

  const [usuarios, setUsuarios] = useState([]);
  const [accion, setAccion] = useState("");

  const [id, setId] = useState("");
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [email, setEmail] = useState("");
  const [edad, setEdad] = useState("");
  const [password, setPassword] = useState("");
  const [rolUsuario, setRolUsuario] = useState("visitante");

  const [mensaje, setMensaje] = useState("");
  const [busqueda, setBusqueda] = useState("");

  const obtenerUsuarios = async () => {
    try {
      const res = await getUsuarios();
      setUsuarios(res.data.data);
    } catch (error) {
      alert("Error al obtener usuarios. Iniciá sesión nuevamente.");
      navigate("/");
    }
  };

  useEffect(() => {
    obtenerUsuarios();
  }, []);

  const usuariosFiltrados = usuarios.filter((u) =>
    u.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  const limpiarCampos = () => {
    setId("");
    setNombre("");
    setApellido("");
    setEmail("");
    setEdad("");
    setPassword("");
    setRolUsuario("visitante");
    setAccion("");
  };

  const crearUsuario = async () => {
    try {
      const res = await createUsuario({
        nombre: nombre + " " + apellido,
        email,
        edad,
        password,
        rol: rolUsuario
      });
      setMensaje(res.data.mensaje);
      limpiarCampos();
      obtenerUsuarios();
    } catch (error) {
      setMensaje("Error al crear usuario");
    }
  };

  const actualizarUsuario = async () => {
    try {
      const res = await updateUsuario(id, {
        nombre: nombre + " " + apellido,
        email,
        edad
      });
      setMensaje(res.data.mensaje);
      limpiarCampos();
      obtenerUsuarios();
    } catch (error) {
      setMensaje("Error al actualizar usuario");
    }
  };

  const eliminarUsuario = async () => {
    try {
      const res = await deleteUsuario(id);
      setMensaje(res.data.mensaje);
      limpiarCampos();
      obtenerUsuarios();
    } catch (error) {
      setMensaje("Error al eliminar usuario");
    }
  };

  return (
    <div className="container">
      <h1>Gestión de Usuarios</h1>

      <button onClick={() => navigate("/inicio")}>← Volver</button>

      {esAdmin && (
        <div className="acciones">
          <button onClick={() => setAccion("crear")}>Agregar</button>
          <button onClick={() => setAccion("actualizar")}>Actualizar</button>
          <button onClick={() => setAccion("eliminar")}>Eliminar</button>
        </div>
      )}

      {!esAdmin && (
        <p>Estás viendo la lista como visitante. Solo podés consultar.</p>
      )}

      <Formulario
        accion={accion}
        id={id}
        setId={setId}
        nombre={nombre}
        setNombre={setNombre}
        apellido={apellido}
        setApellido={setApellido}
        email={email}
        setEmail={setEmail}
        edad={edad}
        setEdad={setEdad}
        password={password}
        setPassword={setPassword}
        rolUsuario={rolUsuario}
        setRolUsuario={setRolUsuario}
        crearUsuario={crearUsuario}
        actualizarUsuario={actualizarUsuario}
        eliminarUsuario={eliminarUsuario}
        mensaje={mensaje}
      />

      <Busqueda busqueda={busqueda} setBusqueda={setBusqueda} />

      <ListaUsuarios
        usuarios={usuariosFiltrados}
        obtenerUsuarios={obtenerUsuarios}
      />

      <br />
      <CerrarSesion />
    </div>
  );
}

export default Usuarios;