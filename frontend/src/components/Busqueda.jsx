function Busqueda({ busqueda, setBusqueda }) {
  return (
    <div>
      <input
        placeholder="Buscar por nombre..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />
    </div>
  );
}

export default Busqueda;