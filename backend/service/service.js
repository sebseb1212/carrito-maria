const conexion = require("../database.js");

function obtenerUsuarios(callback) {
    conexion.query("SELECT * FROM usuarios", callback);
}

function crearUsuario(nombre, email, edad, callback) {
    const sql = "INSERT INTO usuarios (nombre, email, edad) VALUES (?, ?, ?)";
    conexion.query(sql, [nombre, email, edad], callback);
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