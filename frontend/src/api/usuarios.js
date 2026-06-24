import axios from "axios";

const API = "http://localhost:3000/usuarios";

const getAuthHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`
  }
});

export const getUsuarios = () => axios.get(API, getAuthHeader());
export const createUsuario = (data) => axios.post(API, data, getAuthHeader());
export const updateUsuario = (id, data) => axios.put(`${API}/${id}`, data, getAuthHeader());
export const deleteUsuario = (id) => axios.delete(`${API}/${id}`, getAuthHeader());