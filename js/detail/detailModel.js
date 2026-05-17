import { apiClient } from '../apiClient/apiClient.js';

export const getAdById = async (id) => {
  return await apiClient(`http://localhost:8000/api/ads/${id}`);
};

export const deleteAd = async (id) => {
  const token = localStorage.getItem('token');

  const options = {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  };

  return await apiClient(`http://localhost:8000/api/ads/${id}`, options);
};