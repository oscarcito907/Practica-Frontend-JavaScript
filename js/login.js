import { loginUser } from './login/loginModel.js';

const loginForm = document.querySelector('#login-form');
const loaderElement = document.querySelector('#loader');
const errorElement = document.querySelector('#error-message');

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const email = document.querySelector('#email').value;
  const password = document.querySelector('#password').value;

  try {
    loaderElement.style.display = 'block';
    errorElement.style.display = 'none';

    const data = await loginUser(email, password);

    if (data.accessToken) {
      localStorage.setItem('token', data.accessToken);
      
      localStorage.setItem('userEmail', email);

      alert('¡Bienvenido de nuevo!');
      window.location.href = 'index.html';
    } else {
      throw new Error('No se recibió el token de acceso');
    }

  } catch (error) {
    errorElement.textContent = 'Email o contraseña incorrectos.';
    errorElement.style.display = 'block';
  } finally {
    loaderElement.style.display = 'none';
  }
});