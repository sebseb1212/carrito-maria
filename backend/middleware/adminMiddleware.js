function verificarAdmin(req, res, next) {
  if (req.usuario.rol === "admin") {
    next();
  } else {
    res.status(403).json({
      error: "Acceso denegado. Se requiere rol administrador"
    });
  }
}

module.exports = verificarAdmin;