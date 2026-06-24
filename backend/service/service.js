const conexion = require("../database");

function obtenerUsuarios(callback) {
  conexion.query("SELECT id, nombre, email, edad, rol FROM usuarios", callback);
}

function crearUsuario(nombre, email, edad, password, rol, callback) {
  const sql = "INSERT INTO usuarios (nombre, email, edad, password, rol) VALUES (?, ?, ?, ?, ?)";
  conexion.query(sql, [nombre, email, edad, password, rol], callback);
}

function actualizarUsuario(id, nombre, email, edad, callback) {
  const sql = "UPDATE usuarios SET nombre = ?, email = ?, edad = ? WHERE id = ?";
  conexion.query(sql, [nombre, email, edad, id], callback);
}

function eliminarUsuario(id, callback) {
  const sql = "DELETE FROM usuarios WHERE id = ?";
  conexion.query(sql, [id], callback);
}

module.exports = {
  obtenerUsuarios,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario
};