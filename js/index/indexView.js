export const buildAd = (ad) => {
  const adElement = document.createElement('div');
  adElement.classList.add('ad-item');
  
  adElement.innerHTML = `
    <a href="detail.html?id=${ad.id}">
      <span class="price-tag">${ad.precio}€</span>
      <h3>${ad.nombre}</h3>
      <p>${ad.descripcion}</p>
      <span class="badge">${ad.venta ? 'Venta' : 'Compra'}</span>
    </a>
  `;
  return adElement;
};

export const buildGuestNavbar = () => {
  const nav = document.createElement('div');
  nav.innerHTML = `
    <a href="login.html" class="link-secondary">Iniciar Sesión</a>
    <a href="signup.html" class="btn-primary">Registrarse</a>
  `;
  return nav;
};

export const buildUserNavbar = (email) => {
  const nav = document.createElement('div');
  nav.innerHTML = `
    <span style="margin-right: 20px; color: var(--text-muted);">Hola, <strong>${email}</strong></span>
    <a href="create-ad.html" class="btn-primary" style="margin-right: 15px;">Crear Anuncio</a>
    <button id="logout-btn" class="btn-danger">Cerrar Sesión</button>
  `;
  return nav;
};