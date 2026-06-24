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

function Usuarios() {
  const navigate = useNavigate();
  const [usuarios, setUsuarios] = useState([]);
  const [accion, setAccion] = useState("");

  const [id, setId] = useState("");
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [email, setEmail] = useState("");
  const [edad, setEdad] = useState("");

  const [mensaje, setMensaje] = useState("");
  const [busqueda, setBusqueda] = useState("");

  const obtenerUsuarios = async () => {
    const res = await getUsuarios();
    setUsuarios(res.data.data);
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
  };

  const crearUsuario = async () => {
    const res = await createUsuario({
      nombre: nombre + " " + apellido,
      email,
      edad
    });

    setMensaje(res.data.mensaje);
    limpiarCampos();
    obtenerUsuarios();
  };

  const actualizarUsuario = async () => {
    const res = await updateUsuario(id, {
      nombre: nombre + " " + apellido,
      email,
      edad
    });

    setMensaje(res.data.mensaje);
    limpiarCampos();
    obtenerUsuarios();
  };

  const eliminarUsuario = async () => {
    const res = await deleteUsuario(id);

    setMensaje(res.data.mensaje);
    limpiarCampos();
    obtenerUsuarios();
  };

  return (
    <div className="container">
      <h1>Gestión de Usuarios</h1>

      <button onClick={() => navigate("/inicio")}>← Volver</button>

      <div className="acciones">
        <button onClick={() => setAccion("crear")}>Agregar</button>
        <button onClick={() => setAccion("actualizar")}>Actualizar</button>
        <button onClick={() => setAccion("eliminar")}>Eliminar</button>
      </div>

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
    </div>
  );
}

export default Usuarios;