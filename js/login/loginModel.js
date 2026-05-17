import { apiClient } from '../apiClient/apiClient.js';

export const loginUser = async (email, password) => {
  const options = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      username: email,
      password: password
    })
  };

  return await apiClient('http://localhost:8000/auth/login', options);
};