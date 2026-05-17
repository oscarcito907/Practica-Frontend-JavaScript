import { registerUser } from './signup/signupModel.js';

const signupForm = document.querySelector('#signup-form');
const loaderElement = document.querySelector('#loader');
const errorElement = document.querySelector('#error-message');

signupForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const email = document.querySelector('#email').value;
  const password = document.querySelector('#password').value;

  try {
    loaderElement.style.display = 'block';
    errorElement.style.display = 'none';

    await registerUser(email, password);

    alert('¡Cuenta creada con éxito! Redirigiendo al login...');
    window.location.href = 'login.html';

  } catch (error) {
    errorElement.textContent = 'No se pudo crear la cuenta. Inténtalo con otro email.';
    errorElement.style.display = 'block';
  } finally {
    loaderElement.style.display = 'none';
  }
});