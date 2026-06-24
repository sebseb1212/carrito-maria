const usuarioService = require("../service/service.js");

// GET
function obtenerUsuarios(req, res) {
    usuarioService.obtenerUsuarios((error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al obtener usuarios"
            });
        }

        res.status(200).json({
            mensaje: "Lista de usuarios",
            data: resultados
        });
    });
}

// POST
function crearUsuario(req, res) {
    const { nombre, email, edad } = req.body;

    if (!nombre || !email || !edad) {
        return res.status(400).json({
            mensaje: "Todos los campos son obligatorios"
        });
    }

    if (edad <= 0) {
        return res.status(400).json({
            mensaje: "La edad debe ser mayor a 0"
        });
    }

    usuarioService.crearUsuario(nombre, email, edad, (error, resultado) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al crear usuario"
            });
        }

        res.status(201).json({
            mensaje: "Usuario creado correctamente",
            data: resultado
        });
    });
}

// PUT
function actualizarUsuario(req, res) {
    const id = req.params.id;
    const { nombre, email, edad } = req.body;

    if (!nombre || !email || !edad) {
        return res.status(400).json({
            mensaje: "Todos los campos son obligatorios"
        });
    }

    if (edad <= 0) {
        return res.status(400).json({
            mensaje: "La edad debe ser mayor a 0"
        });
    }

    usuarioService.actualizarUsuario(id, nombre, email, edad, (error, resultado) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al actualizar usuario"
            });
        }

        res.status(200).json({
            mensaje: "Usuario actualizado correctamente",
            data: resultado
        });
    });
}

// DELETE
function eliminarUsuario(req, res) {
    const id = req.params.id;

    usuarioService.eliminarUsuario(id, (error, resultado) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al eliminar usuario"
            });
        }

        res.status(200).json({
            mensaje: "Usuario eliminado correctamente"
        });
    });
}

module.exports = {
    obtenerUsuarios,
    crearUsuario,
    actualizarUsuario,
    eliminarUsuario
};