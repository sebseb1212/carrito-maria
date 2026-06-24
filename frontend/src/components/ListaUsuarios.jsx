function ListaUsuarios({ usuarios, obtenerUsuarios }) {
  return (
    <div>
      <button onClick={obtenerUsuarios}>Actualizar</button>

      <ul>
        {usuarios.map((u) => (
          <li key={u.id}>
            {u.id} - {u.nombre} - {u.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListaUsuarios;