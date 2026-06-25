const express = require("express");
const router = express.Router();
const verificarToken = require("../middleware/authMiddleware");
const verificarAdmin = require("../middleware/adminMiddleware");
const {
  agregarAlCarrito,
  verCarrito,
  verProductos,
  modificarCantidad,
  eliminarDelCarrito,
  crearProducto,
  actualizarProducto,
  eliminarProducto
} = require("../controllers/carritoController");

// Productos — usuario
router.get("/productos", verificarToken, verProductos);

// Productos — admin 
router.post("/productos", verificarToken, verificarAdmin, crearProducto);
router.put("/productos/:idProducto", verificarToken, verificarAdmin, actualizarProducto);
router.delete("/productos/:idProducto", verificarToken, verificarAdmin, eliminarProducto);

// Carrito — usuario
router.post("/carrito", verificarToken, agregarAlCarrito);
router.get("/carrito", verificarToken, verCarrito);
router.put("/carrito/:idDetalle", verificarToken, modificarCantidad);
router.delete("/carrito/:idDetalle", verificarToken, eliminarDelCarrito);

module.exports = router;