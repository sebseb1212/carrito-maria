function Formulario(props) {
  const {
    accion,
    id, setId,
    nombre, setNombre,
    apellido, setApellido,
    email, setEmail,
    edad, setEdad,
    password, setPassword,
    rolUsuario, setRolUsuario,
    crearUsuario,
    actualizarUsuario,
    eliminarUsuario,
    mensaje
  } = props;

  if (!accion) return null;

  return (
    <div className="form">
      {(accion === "actualizar" || accion === "eliminar") && (
        <input
          placeholder="ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />
      )}

      {(accion === "crear" || accion === "actualizar") && (
        <>
          <input
            placeholder="Nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
          <input
            placeholder="Apellido"
            value={apellido}
            onChange={(e) => setApellido(e.target.value)}
          />
          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            placeholder="Edad"
            value={edad}
            onChange={(e) => setEdad(e.target.value)}
          />
        </>
      )}

      {accion === "crear" && (
        <>
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <select
            value={rolUsuario}
            onChange={(e) => setRolUsuario(e.target.value)}
          >
            <option value="visitante">Visitante</option>
            <option value="admin">Administrador</option>
          </select>
        </>
      )}

      {accion === "crear" && <button onClick={crearUsuario}>Crear</button>}
      {accion === "actualizar" && <button onClick={actualizarUsuario}>Actualizar</button>}
      {accion === "eliminar" && <button onClick={eliminarUsuario}>Eliminar</button>}

      {mensaje && <p>{mensaje}</p>}
    </div>
  );
}

export default Formulario;