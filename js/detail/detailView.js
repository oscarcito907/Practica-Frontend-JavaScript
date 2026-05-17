export const buildAdDetail = (ad, isOwner) => {
  const detailElement = document.createElement('article');
  detailElement.classList.add('detail-card'); // <-- Le añadimos la clase de la tarjeta de detalle
  
  detailElement.innerHTML = `
    <span class="price">${ad.precio}€</span>
    <h2>${ad.nombre}</h2>
    <span class="badge" style="display:inline-block; margin-bottom: 20px;">${ad.venta ? 'Venta' : 'Compra'}</span>
    <div style="margin-bottom: 30px;">
      <h3 style="margin-bottom: 10px; font-size: 16px; text-transform: uppercase; color: var(--text-muted);">Descripción</h3>
      <p>${ad.descripcion}</p>
    </div>
  `;

  if (isOwner) {
    const deleteBtn = document.createElement('button');
    deleteBtn.id = 'delete-ad-btn';
    deleteBtn.textContent = 'Eliminar Anuncio';
    deleteBtn.classList.add('btn-danger');
    
    detailElement.appendChild(deleteBtn);
  }
  
  return detailElement;
};