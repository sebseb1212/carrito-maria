import axios from "axios";

const API = "http://localhost:3000/usuarios";

const authHeaders = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`
  }
});

export const getUsuarios = () => axios.get(API, authHeaders());
export const createUsuario = (data) => axios.post(API, data, authHeaders());
export const updateUsuario = (id, data) => axios.put(`${API}/${id}`, data, authHeaders());
export const deleteUsuario = (id) => axios.delete(`${API}/${id}`, authHeaders());