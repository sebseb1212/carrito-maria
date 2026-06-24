const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const db = require("../database.js");
const verificarToken = require("../middleware/authMiddleware");
const verificarAdmin = require("../middleware/adminMiddleware");

const {
  obtenerUsuarios,
  crearUsuario,
  eliminarUsuario,
  actualizarUsuario
} = require("../controllers/controller");

// GET
router.get("/usuarios", verificarToken, obtenerUsuarios);

// POST, PUT, DELETE 
router.post("/usuarios", verificarToken, verificarAdmin, crearUsuario);
router.put("/usuarios/:id", verificarToken, verificarAdmin, actualizarUsuario);
router.delete("/usuarios/:id", verificarToken, verificarAdmin, eliminarUsuario);

// LOGIN
router.post("/login", (req, res) => {
  const { usuario, contraseña } = req.body;

  if (!usuario || !contraseña) {
    return res.status(400).json({ success: false, message: "Faltan datos" });
  }

  db.query(
    "SELECT * FROM usuarios WHERE nombre = ? AND password = ?",
    [usuario, contraseña],
    (err, result) => {
      if (err) return res.status(500).json({ error: "Error servidor" });

      if (result.length > 0) {
        const usuarioEncontrado = result[0];
        const token = jwt.sign(
          {
            id: usuarioEncontrado.id,
            nombre: usuarioEncontrado.nombre,
            rol: usuarioEncontrado.rol
          },
          process.env.JWT_SECRET || "secreto",
          { expiresIn: "2h" }
        );

        return res.json({
          success: true,
          token,
          rol: usuarioEncontrado.rol
        });
      }

      return res.status(401).json({ success: false, message: "Datos incorrectos" });
    }
  );
});

// LOGOUT
router.post("/logout", (req, res) => {
  res.json({ success: true, message: "Sesión cerrada" });
});

module.exports = router;