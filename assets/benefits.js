(function () {
  'use strict';
  const memberships = window.U9_MEMBERSHIPS || [];
  const levels = window.U9_LOYALTY_LEVELS || [];
  const money = (value) => `US$ ${new Intl.NumberFormat('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value)}`;
  const number = (value) => new Intl.NumberFormat('es-AR').format(value);
  const safe = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const discordUrl = safe((window.U9_LINKS || {}).discord || '#');

  const membershipGrid = document.getElementById('membershipGrid');
  if (membershipGrid) {
    memberships.forEach((item) => {
      const isGold = item.tier === 'gold';
      const card = document.createElement('article');
      card.className = `membership-card ${isGold ? 'gold' : 'violet'}`;
      const list = (item.benefits || []).map((benefit) => `<li>${benefit}</li>`).join('');
      const extra = item.reconsPrice
        ? `<div class="membership-recons">O PAGA CON ${number(item.reconsPrice)} RECONS / MES</div><a class="membership-recons-link" href="${discordUrl}" target="_blank" rel="noopener noreferrer">SOLICITAR RENOVACIÓN CON RECONS ↗</a>`
        : `<div class="membership-recons">+${number(item.bonusRecons || 0)} RECONS DE REGALO</div>`;
      card.innerHTML = `<span class="platform-tag ${isGold ? 'gold-text' : 'violet-text'}">${isGold ? 'AURA DORADA' : 'AURA VIOLETA'}</span>
        <h3>${item.name}</h3><div class="membership-pricing"><div class="membership-weekly">${money(item.weeklyPrice)} <small>/ SEMANA</small></div>
        <div class="membership-monthly">Equivale a ${money(item.price)} por mes · duración 31 días</div></div>
        <ul>${list}</ul>${extra}
        <div class="package-actions"><button class="pay-choice mp" type="button" data-pay-product="${item.id}" data-pay-method="mercadoPago">Mercado Pago</button><button class="pay-choice binance" type="button" data-pay-product="${item.id}" data-pay-method="binance">Binance</button></div>`;
      membershipGrid.appendChild(card);
    });
  }

  const loyaltyGrid = document.getElementById('loyaltyGrid');
  if (loyaltyGrid) {
    levels.forEach((item) => {
      const card = document.createElement('article');
      card.className = `loyalty-level ${item.level === 3 ? 'level-max' : ''}`;
      const discount = item.discount === 0 ? 'PRECIO BASE' : `${item.discount}% OFF`;
      card.innerHTML = `<small>NIVEL ${item.level} · ${item.label}</small><h3>${item.level === 3 ? 'FIDELIDAD MÁXIMA' : `NIVEL ${item.level}`}</h3>
        <div class="loyalty-discount">${discount}</div><div class="loyalty-price">${number(item.price)} RECONS / MES</div>
        <p>${item.level === 0 ? 'Precio inicial del beneficio.' : `Precio mensual después de alcanzar este nivel.`}</p>`;
      loyaltyGrid.appendChild(card);
    });
  }
})();
