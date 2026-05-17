import { getAdById, deleteAd } from './detail/detailModel.js';
import { buildAdDetail } from './detail/detailView.js';
import { apiClient } from './apiClient/apiClient.js';

const detailContainer = document.querySelector('#ad-detail');
const loaderElement = document.querySelector('#loader');
const errorElement = document.querySelector('#error-message');

const getLoggedUserId = async () => {
  const token = localStorage.getItem('token');
  if (!token) return null;

  try {
    const response = await fetch('http://localhost:8000/auth/me', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (response.ok) {
      const userData = await response.json();
      return userData.id;
    }
    return null;
  } catch (error) {
    return null;
  }
};

const loadDetail = async () => {
  const params = new URLSearchParams(window.location.search);
  const adId = params.get('id');

  if (!adId) {
    loaderElement.style.display = 'none';
    errorElement.textContent = 'No se ha proporcionado un identificador válido.';
    errorElement.style.display = 'block';
    return;
  }

  try {
    loaderElement.style.display = 'block';

    const ad = await getAdById(adId);
    const loggedUserId = await getLoggedUserId();

    const isOwner = loggedUserId !== null && ad.userId === loggedUserId;

    detailContainer.innerHTML = ''; 
    const adDetailHtml = buildAdDetail(ad, isOwner);
    detailContainer.appendChild(adDetailHtml);

    const deleteBtn = document.querySelector('#delete-ad-btn');
    if (deleteBtn) {
      deleteBtn.addEventListener('click', async () => {
        const confirmDelete = confirm('¿Seguro que quieres borrar este anuncio de Wallapop?');
        
        if (confirmDelete) {
          try {
            loaderElement.style.display = 'block';
            await deleteAd(adId);
            alert('Anuncio eliminado con éxito.');
            window.location.href = 'index.html';
          } catch (err) {
            alert('No se pudo borrar el anuncio.');
          } finally {
            loaderElement.style.display = 'none';
          }
        }
      });
    }

  } catch (error) {
    errorElement.textContent = 'No se pudo cargar la información de este anuncio.';
    errorElement.style.display = 'block';
  } finally {
    loaderElement.style.display = 'none';
  }
};

loadDetail();