const carritoService = require("../service/carritoService");

function agregarAlCarrito(req, res) {
  const { idProducto, cantidad } = req.body;
  const idUsuario = req.usuario.id;

  if (!idProducto || !cantidad) {
    return res.status(400).json({ mensaje: "Faltan datos: idProducto y cantidad son obligatorios" });
  }
  if (cantidad <= 0) {
    return res.status(400).json({ mensaje: "La cantidad debe ser mayor a 0" });
  }

  // PASO 1: buscar si el usuario tiene un pedido pendiente
  carritoService.buscarPedidoPendiente(idUsuario, (err, pedidos) => {
    if (err) return res.status(500).json({ mensaje: "Error al buscar pedido" });

    if (pedidos.length > 0) {
      // Ya tiene pedido pendiente, usar ese
      const idPedido = pedidos[0].idPedido;

      // PASO 2: verificar si el producto ya está en el carrito
      carritoService.buscarProductoEnCarrito(idPedido, idProducto, (err, items) => {
        if (err) return res.status(500).json({ mensaje: "Error al verificar carrito" });

        if (items.length > 0) {
          // PASO 3A: el producto ya existe → solo sumar cantidad
          const idDetalle = items[0].idDetalle;
          carritoService.sumarCantidad(idDetalle, cantidad, (err) => {
            if (err) return res.status(500).json({ mensaje: "Error al actualizar cantidad" });
            res.status(200).json({ mensaje: "Cantidad actualizada en el carrito" });
          });
        } else {
          // PASO 3B: el producto no existe → insertar nueva fila
          carritoService.agregarDetalle(idPedido, idProducto, cantidad, (err) => {
            if (err) return res.status(500).json({ mensaje: "Error al agregar producto al carrito" });
            res.status(200).json({ mensaje: "Producto agregado al carrito correctamente" });
          });
        }
      });

    } else {
      // No tiene pedido pendiente → crear uno nuevo y agregar el producto
      carritoService.crearPedido(idUsuario, (err, resultado) => {
        if (err) return res.status(500).json({ mensaje: "Error al crear pedido" });
        const idPedido = resultado.insertId;
        carritoService.agregarDetalle(idPedido, idProducto, cantidad, (err) => {
          if (err) return res.status(500).json({ mensaje: "Error al agregar producto al carrito" });
          res.status(201).json({ mensaje: "Producto agregado al carrito correctamente" });
        });
      });
    }
  });
}

function verCarrito(req, res) {
  const idUsuario = req.usuario.id;
  carritoService.obtenerCarrito(idUsuario, (err, items) => {
    if (err) return res.status(500).json({ mensaje: "Error al obtener carrito" });
    const total = items.reduce((acc, item) => acc + parseFloat(item.subtotal), 0);
    res.status(200).json({ mensaje: "Carrito obtenido correctamente", data: items, total });
  });
}

function verProductos(req, res) {
  carritoService.obtenerProductos((err, productos) => {
    if (err) return res.status(500).json({ mensaje: "Error al obtener productos" });
    res.status(200).json({ mensaje: "Lista de productos", data: productos });
  });
}

function modificarCantidad(req, res) {
  const idDetalle = req.params.idDetalle;
  const { cantidad } = req.body;
  if (!cantidad || cantidad <= 0) {
    return res.status(400).json({ mensaje: "La cantidad debe ser mayor a 0" });
  }
  carritoService.modificarCantidad(idDetalle, cantidad, (err) => {
    if (err) return res.status(500).json({ error: "Error al modificar cantidad" });
    res.json({ mensaje: "Cantidad modificada correctamente" });
  });
}

function eliminarDelCarrito(req, res) {
  const idDetalle = req.params.idDetalle;
  carritoService.eliminarDelCarrito(idDetalle, (err) => {
    if (err) return res.status(500).json({ mensaje: "Error al eliminar producto del carrito" });
    res.status(200).json({ mensaje: "Producto eliminado del carrito correctamente" });
  });
}

function crearProducto(req, res) {
  const { nombre, precio, stock } = req.body;
  if (!nombre || !precio || stock === undefined) {
    return res.status(400).json({ mensaje: "Todos los campos son obligatorios" });
  }
  carritoService.crearProducto(nombre, precio, stock, (err) => {
    if (err) return res.status(500).json({ mensaje: "Error al crear producto" });
    res.status(201).json({ mensaje: "Producto creado correctamente" });
  });
}

function actualizarProducto(req, res) {
  const idProducto = req.params.idProducto;
  const { nombre, precio, stock } = req.body;
  if (!nombre || !precio || stock === undefined) {
    return res.status(400).json({ mensaje: "Todos los campos son obligatorios" });
  }
  carritoService.actualizarProducto(idProducto, nombre, precio, stock, (err) => {
    if (err) return res.status(500).json({ mensaje: "Error al actualizar producto" });
    res.status(200).json({ mensaje: "Producto actualizado correctamente" });
  });
}

function eliminarProducto(req, res) {
  const idProducto = req.params.idProducto;
  carritoService.eliminarProducto(idProducto, (err) => {
    if (err) return res.status(500).json({ mensaje: "Error al eliminar producto" });
    res.status(200).json({ mensaje: "Producto eliminado correctamente" });
  });
}

module.exports = {
  agregarAlCarrito,
  verCarrito,
  verProductos,
  modificarCantidad,
  eliminarDelCarrito,
  crearProducto,
  actualizarProducto,
  eliminarProducto
};