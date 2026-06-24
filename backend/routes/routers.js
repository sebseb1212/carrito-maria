const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const db = require("../database.js");
const verificarToken = require("../middleware/authMiddleware");

const {
  obtenerUsuarios,
  crearUsuario,
  eliminarUsuario,
  actualizarUsuario
} = require("../controllers/controller");

//  JWT
router.get("/usuarios", verificarToken, obtenerUsuarios);
router.post("/usuarios", verificarToken, crearUsuario);
router.put("/usuarios/:id", verificarToken, actualizarUsuario);
router.delete("/usuarios/:id", verificarToken, eliminarUsuario);

// LOGIN 
router.post("/login", (req, res) => {
  const { usuario, contraseña } = req.body;

  if (!usuario || !contraseña) {
    return res.json({ success: false, message: "Faltan datos" });
  }

  db.query(
    "SELECT * FROM usuarios WHERE nombre = ? AND password = ?",
    [usuario, contraseña],
    (err, result) => {
      if (err) return res.status(500).json({ error: "Error servidor" });

      if (result.length > 0) {
        const usuarioEncontrado = result[0];
        const token = jwt.sign(
          { id: usuarioEncontrado.id, nombre: usuarioEncontrado.nombre },
          process.env.JWT_SECRET || "secreto",
          { expiresIn: "2h" }
        );

        return res.json({ success: true, token });
      }

      return res.json({ success: false, message: "Datos incorrectos" });
    }
  );
});

// LOGOUT 
router.post("/logout", (req, res) => {
  res.json({ success: true, message: "Sesión cerrada" });
});

module.exports = router;