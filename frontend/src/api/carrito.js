import axios from "axios";

const BASE = "http://localhost:3000";

const authHeaders = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`
  }
});

export const getProductos = () => axios.get(`${BASE}/productos`, authHeaders());
export const getCarrito  = () => axios.get(`${BASE}/carrito`, authHeaders());
export const addAlCarrito = (idProducto, cantidad) =>
  axios.post(`${BASE}/carrito`, { idProducto, cantidad }, authHeaders());
export const updateCantidad = (idDetalle, cantidad) =>
  axios.put(`${BASE}/carrito/${idDetalle}`, { cantidad }, authHeaders());
export const removeDelCarrito = (idDetalle) =>
  axios.delete(`${BASE}/carrito/${idDetalle}`, authHeaders());

// Para admin
export const createProducto = (data) =>
  axios.post(`${BASE}/productos`, data, authHeaders());
export const updateProducto = (idProducto, data) =>
  axios.put(`${BASE}/productos/${idProducto}`, data, authHeaders());
export const deleteProducto = (idProducto) =>
  axios.delete(`${BASE}/productos/${idProducto}`, authHeaders());