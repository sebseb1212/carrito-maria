function Busqueda({ busqueda, setBusqueda }) {
  return (
    <div>
      <input
        placeholder="Buscar..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />
    </div>
  );
}

export default Busqueda;