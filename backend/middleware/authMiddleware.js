const jwt = require("jsonwebtoken");

function verificarToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: "Token requerido" });
  }

  const token = authHeader.split(" ")[1]; // Saca el token del "Bearer TOKEN"

  jwt.verify(token, process.env.JWT_SECRET || "secreto", (err, usuario) => {
    if (err) {
      return res.status(403).json({ error: "Token inválido" });
    }
    req.usuario = usuario;
    next();
  });
}

module.exports = verificarToken;