import { getAds } from './index/indexModel.js';
import { buildAd, buildGuestNavbar, buildUserNavbar } from './index/indexView.js';

const adsListElement = document.querySelector('#ads-list');
const loaderElement = document.querySelector('#loader');
const errorElement = document.querySelector('#error-message');
const navbarAuthElement = document.querySelector('#navbar-auth');

const checkAuthStatus = () => {
  const token = localStorage.getItem('token');
  const userEmail = localStorage.getItem('userEmail');

  if (token) {
    const userNavbar = buildUserNavbar(userEmail || 'Usuario');
    navbarAuthElement.appendChild(userNavbar);

    const logoutBtn = document.querySelector('#logout-btn');
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('token');
      localStorage.removeItem('userEmail');
      alert('Sesión cerrada correctamente.');
      window.location.reload();
    });
  } else {
    const guestNavbar = buildGuestNavbar();
    navbarAuthElement.appendChild(guestNavbar);
  }
};

const drawAds = async () => {
  try {
    loaderElement.style.display = 'block';
    const ads = await getAds();

    if (ads.length === 0) {
      adsListElement.innerHTML = '<p>No hay anuncios disponibles.</p>';
    } else {
      adsListElement.innerHTML = '';
      ads.forEach(ad => {
        const adHtml = buildAd(ad);
        adsListElement.appendChild(adHtml);
      });
    }
  } catch (error) {
    errorElement.textContent = 'Hubo un error al cargar los anuncios: ' + error.message;
    errorElement.style.display = 'block';
  } finally {
    loaderElement.style.display = 'none';
  }
};

checkAuthStatus();
drawAds();