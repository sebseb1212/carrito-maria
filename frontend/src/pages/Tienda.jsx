import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getProductos, getCarrito, addAlCarrito,
  removeDelCarrito, createProducto, updateProducto, deleteProducto
} from "../api/carrito.js";
import CerrarSesion from "../components/CerrarSesion.jsx";

function Tienda() {
  const navigate = useNavigate();
  const rol = localStorage.getItem("rol");
  const esAdmin = rol === "admin";

  const [productos, setProductos] = useState([]);
  const [carrito, setCarrito] = useState([]);
  const [total, setTotal] = useState(0);
  const [mensaje, setMensaje] = useState("");
  const [cantidades, setCantidades] = useState({});

  const [accionProd, setAccionProd] = useState("");
  const [idProdEditar, setIdProdEditar] = useState("");
  const [nombreProd, setNombreProd] = useState("");
  const [precioProd, setPrecioProd] = useState("");
  const [stockProd, setStockProd] = useState("");

  const mostrarMensaje = (msg) => {
    setMensaje(msg);
    setTimeout(() => setMensaje(""), 3000);
  };

  const cargarProductos = async () => {
    try {
      const res = await getProductos();
      setProductos(res.data.data);
    } catch {
      mostrarMensaje("Error al cargar productos");
    }
  };

  const cargarCarrito = async () => {
    try {
      const res = await getCarrito();
      setCarrito(res.data.data);
      setTotal(res.data.total);
    } catch {
      mostrarMensaje("Error al cargar carrito");
    }
  };

  useEffect(() => {
    cargarProductos();
    cargarCarrito();
  }, []);

  const agregarAlCarrito = async (idProducto) => {
    const cantidad = cantidades[idProducto] || 1;
    try {
      const res = await addAlCarrito(idProducto, cantidad);
      mostrarMensaje(res.data.mensaje);
      // Resetear input a 1 después de agregar
      setCantidades((prev) => ({ ...prev, [idProducto]: 1 }));
      cargarCarrito();
    } catch {
      mostrarMensaje("Error al agregar al carrito");
    }
  };

  const sacarDelCarrito = async (idDetalle) => {
    try {
      const res = await removeDelCarrito(idDetalle);
      mostrarMensaje(res.data.mensaje);
      cargarCarrito();
    } catch {
      mostrarMensaje("Error al eliminar del carrito");
    }
  };

  const limpiarFormProd = () => {
    setIdProdEditar("");
    setNombreProd("");
    setPrecioProd("");
    setStockProd("");
    setAccionProd("");
  };

  const guardarProducto = async () => {
    const data = { nombre: nombreProd, precio: precioProd, stock: stockProd };
    try {
      if (accionProd === "crear") {
        const res = await createProducto(data);
        mostrarMensaje(res.data.mensaje);
      } else if (accionProd === "editar") {
        const res = await updateProducto(idProdEditar, data);
        mostrarMensaje(res.data.mensaje);
      }
      limpiarFormProd();
      cargarProductos();
    } catch {
      mostrarMensaje("Error al guardar producto");
    }
  };

  const eliminarProducto = async (idProducto) => {
    try {
      const res = await deleteProducto(idProducto);
      mostrarMensaje(res.data.mensaje);
      cargarProductos();
    } catch {
      mostrarMensaje("Error al eliminar producto");
    }
  };

  const prepararEdicion = (p) => {
    setAccionProd("editar");
    setIdProdEditar(p.idProducto);
    setNombreProd(p.nombre);
    setPrecioProd(p.precio);
    setStockProd(p.stock);
  };

  return (
    <div className="container">
      <h1>Tienda</h1>
      <button onClick={() => navigate("/inicio")}>← Volver</button>

      {mensaje && <p>{mensaje}</p>}

      {/* PANEL ADMIN */}
      {esAdmin && (
        <div className="acciones">
          <button onClick={() => setAccionProd("crear")}>+ Nuevo producto</button>
        </div>
      )}

      {esAdmin && accionProd && (
        <div className="form">
          <h2>{accionProd === "crear" ? "Crear producto" : "Editar producto"}</h2>
          <input placeholder="Nombre" value={nombreProd} onChange={(e) => setNombreProd(e.target.value)} />
          <input placeholder="Precio" type="number" value={precioProd} onChange={(e) => setPrecioProd(e.target.value)} />
          <input placeholder="Stock" type="number" value={stockProd} onChange={(e) => setStockProd(e.target.value)} />
          <button onClick={guardarProducto}>
            {accionProd === "crear" ? "Crear" : "Guardar cambios"}
          </button>
          <button onClick={limpiarFormProd}>Cancelar</button>
        </div>
      )}

      {/* LISTA DE PRODUCTOS */}
      <h2>Productos disponibles</h2>
      <ul>
        {productos.map((p) => (
          <li key={p.idProducto} className="producto-card">
            <div className="producto-info">
              <span className="producto-nombre">{p.nombre}</span>
              <span className="producto-precio">${p.precio}</span>
            </div>
            <span className="producto-stock">Stock disponible: {p.stock}</span>

            {esAdmin && (
              <div className="producto-acciones">
                <button className="btn-editar" onClick={() => prepararEdicion(p)}>Editar</button>
                <button className="btn-quitar" onClick={() => eliminarProducto(p.idProducto)}>Eliminar</button>
              </div>
            )}

            <div className="producto-acciones">
              <input
                type="number"
                min="1"
                max={p.stock}
                value={cantidades[p.idProducto] || 1}
                onChange={(e) =>
                  setCantidades({ ...cantidades, [p.idProducto]: Number(e.target.value) })
                }
              />
              <button onClick={() => agregarAlCarrito(p.idProducto)}>
                Agregar al carrito
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* CARRITO — cantidad viene de la DB, no es editable */}
      <h2>Mi carrito</h2>
      {carrito.length === 0 ? (
        <p className="carrito-vacio">El carrito está vacío</p>
      ) : (
        <>
          <ul>
            {carrito.map((item) => (
              <li key={item.idDetalle} className="carrito-item">
                <div className="item-info">
                  <span className="item-nombre">{item.nombre}</span>
                  <span className="item-subtotal">
                    Cantidad: {item.cantidad} — Subtotal: ${item.subtotal}
                  </span>
                </div>
                <div className="item-controles">
                  <button className="btn-quitar" onClick={() => sacarDelCarrito(item.idDetalle)}>
                    Quitar
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="carrito-total">
            Total: <span>${total}</span>
          </div>
        </>
      )}

      <br />
      <CerrarSesion />
    </div>
  );
}

export default Tienda;