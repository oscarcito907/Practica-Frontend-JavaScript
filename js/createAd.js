import { createAd } from './createAd/createAdModel.js';

const token = localStorage.getItem('token');
if (!token) {
  alert('Debes iniciar sesión para poder publicar un anuncio.');
  window.location.href = 'index.html';
}

const createForm = document.querySelector('#create-ad-form');
const loaderElement = document.querySelector('#loader');
const errorElement = document.querySelector('#error-message');

createForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const nombre = document.querySelector('#nombre').value;
  const precio = parseFloat(document.querySelector('#precio').value);
  const venta = document.querySelector('#venta').value === 'true';
  const descripcion = document.querySelector('#descripcion').value;

  const newAd = {
    nombre: nombre,
    precio: precio,
    venta: venta,
    descripcion: descripcion
  };

  try {
    loaderElement.style.display = 'block';
    errorElement.style.display = 'none';

    await createAd(newAd);

    alert('¡Anuncio publicado con éxito!');
    window.location.href = 'index.html';

  } catch (error) {
    errorElement.textContent = 'Hubo un error al guardar el anuncio. Por favor, inténtalo de nuevo.';
    errorElement.style.display = 'block';
  } finally {
    loaderElement.style.display = 'none';
  }
});