const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const request = async (endpoint) => {
  const response = await fetch(`${API_BASE_URL}${endpoint}`);

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.message || 'Unable to complete the request.');
  }

  return response.json();
};

export const getProducts = () => request('/products');

export const getProductById = (id) => request(`/products/${id}`);
