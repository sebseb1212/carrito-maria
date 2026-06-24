function ListaUsuarios({ usuarios, obtenerUsuarios }) {
  return (
    <div>
      <button onClick={obtenerUsuarios}>Actualizar lista</button>

      <ul>
        {usuarios.map((u) => (
          <li key={u.id}>
            {u.id} - {u.nombre} - {u.email} - {u.edad} años - <strong>{u.rol}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListaUsuarios;