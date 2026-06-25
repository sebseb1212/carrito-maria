const conexion = require("../database");

function buscarPedidoPendiente(idUsuario, callback) {
  const query = "SELECT * FROM pedidos WHERE idUsuario = ? AND estado = 'Pendiente'";
  conexion.query(query, [idUsuario], callback);
}

function crearPedido(idUsuario, callback) {
  const query = "INSERT INTO pedidos (idUsuario, estado) VALUES (?, 'Pendiente')";
  conexion.query(query, [idUsuario], callback);
}

function buscarProductoEnCarrito(idPedido, idProducto, callback) {
  const query = "SELECT * FROM detallePedido WHERE idPedido = ? AND idProducto = ?";
  conexion.query(query, [idPedido, idProducto], callback);
}

function agregarDetalle(idPedido, idProducto, cantidad, callback) {
  const query = "INSERT INTO detallePedido (idPedido, idProducto, cantidad) VALUES (?, ?, ?)";
  conexion.query(query, [idPedido, idProducto, cantidad], callback);
}

function sumarCantidad(idDetalle, cantidad, callback) {
  const query = "UPDATE detallePedido SET cantidad = cantidad + ? WHERE idDetalle = ?";
  conexion.query(query, [cantidad, idDetalle], callback);
}

function modificarCantidad(idDetalle, cantidad, callback) {
  const query = "UPDATE detallePedido SET cantidad = ? WHERE idDetalle = ?";
  conexion.query(query, [cantidad, idDetalle], callback);
}

function eliminarDelCarrito(idDetalle, callback) {
  const query = "DELETE FROM detallePedido WHERE idDetalle = ?";
  conexion.query(query, [idDetalle], callback);
}

function obtenerCarrito(idUsuario, callback) {
  const query = `
    SELECT 
      dp.idDetalle,
      p.idProducto,
      p.nombre,
      p.precio,
      dp.cantidad,
      (p.precio * dp.cantidad) AS subtotal
    FROM pedidos pe
    JOIN detallePedido dp ON pe.idPedido = dp.idPedido
    JOIN productos p ON dp.idProducto = p.idProducto
    WHERE pe.idUsuario = ? AND pe.estado = 'Pendiente'
  `;
  conexion.query(query, [idUsuario], callback);
}

function obtenerProductos(callback) {
  const query = "SELECT * FROM productos";
  conexion.query(query, callback);
}

function crearProducto(nombre, precio, stock, callback) {
  const query = "INSERT INTO productos (nombre, precio, stock) VALUES (?, ?, ?)";
  conexion.query(query, [nombre, precio, stock], callback);
}

function actualizarProducto(idProducto, nombre, precio, stock, callback) {
  const query = "UPDATE productos SET nombre = ?, precio = ?, stock = ? WHERE idProducto = ?";
  conexion.query(query, [nombre, precio, stock, idProducto], callback);
}

function eliminarProducto(idProducto, callback) {
  const query = "DELETE FROM productos WHERE idProducto = ?";
  conexion.query(query, [idProducto], callback);
}

module.exports = {
  buscarPedidoPendiente,
  crearPedido,
  buscarProductoEnCarrito,
  agregarDetalle,
  sumarCantidad,
  modificarCantidad,
  eliminarDelCarrito,
  obtenerCarrito,
  obtenerProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto
};