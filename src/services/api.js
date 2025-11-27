import axios from 'axios';

const API_URL = 'http://localhost:3000';

// ==================== CATEGORÍAS ====================
export const obtenerCategorias = async () => {
  const response = await axios.get(`${API_URL}/categorias`);
  return response.data;
};

export const obtenerCategoria = async (id) => {
  const response = await axios.get(`${API_URL}/categorias/${id}`);
  return response.data;
};

export const crearCategoria = async (categoria) => {
  const response = await axios.post(`${API_URL}/categorias`, categoria);
  return response.data;
};

export const actualizarCategoria = async (id, categoria) => {
  const response = await axios.patch(`${API_URL}/categorias/${id}`, categoria);
  return response.data;
};

export const eliminarCategoria = async (id) => {
  const response = await axios.delete(`${API_URL}/categorias/${id}`);
  return response.data;
};

// ==================== PRODUCTOS ====================
export const obtenerProductos = async () => {
  const response = await axios.get(`${API_URL}/productos`);
  return response.data;
};

export const obtenerProducto = async (id) => {
  const response = await axios.get(`${API_URL}/productos/${id}`);
  return response.data;
};

export const crearProducto = async (producto) => {
  const response = await axios.post(`${API_URL}/productos`, producto);
  return response.data;
};

export const actualizarProducto = async (id, producto) => {
  const response = await axios.patch(`${API_URL}/productos/${id}`, producto);
  return response.data;
};

export const eliminarProducto = async (id) => {
  const response = await axios.delete(`${API_URL}/productos/${id}`);
  return response.data;
};