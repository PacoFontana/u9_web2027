(function () {
  'use strict';
  const packages = window.U9_STORE_PACKAGES || [];
  const number = (value) => new Intl.NumberFormat('es-AR').format(value);
  const money = (value) => new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'USD' }).format(value);
  const firstPurchaseLabel = document.querySelector('[data-first-purchase-percent]');
  if (firstPurchaseLabel) firstPurchaseLabel.textContent = String(window.U9_FIRST_PURCHASE_BONUS_PERCENT ?? 25);

  function makeCard(item, index) {
    const total = Number(item.base || 0) + Number(item.bonus || 0);
    const tier = item.tier === 'gold' ? 'tier-gold' : item.tier === 'violet' ? 'tier-violet' : '';
    const badge = item.badge ? `<span class="package-badge">${item.badge}</span>` : '';
    const gift = item.gift ? `<div class="package-gift">${item.gift}</div>` : '';
    const regularBonus = item.bonus
      ? `<div class="package-bonus has-bonus">+${number(item.bonus)} RECONS DE BONUS</div>`
      : `<div class="package-bonus">RECOMPENSA BASE</div>`;
    const baseDetail = item.bonus
      ? `<div class="package-amount-label">${number(item.base)} BASE + ${number(item.bonus)} BONUS</div>`
      : `<div class="package-amount-label">RECONS</div>`;
    const card = document.createElement('article');
    card.className = `package-card ${tier} ${item.id === 'peces-gordos-plus' ? 'big-plus' : ''} reveal visible`;
    card.innerHTML = `${gift}<div class="package-top"><span class="package-number">PAQUETE ${String(index + 1).padStart(2, '0')}</span>${badge}</div>
      <h3>${item.name}</h3><p class="package-description">${item.description || ''}</p>
      <div class="package-amount">${number(total)}</div>${baseDetail}${regularBonus}
      <div class="package-price-row"><span class="package-price">${money(item.price)}</span><small>USD</small></div>
      <div class="package-actions"><button class="pay-choice mp" type="button" data-pay-product="${item.id}" data-pay-method="mercadoPago">Mercado Pago</button><button class="pay-choice binance" type="button" data-pay-product="${item.id}" data-pay-method="binance">Binance</button></div>`;
    return card;
  }

  const standard = document.getElementById('standardPackages');
  const big = document.getElementById('bigPackages');
  if (standard && big) {
    packages.filter((item) => !item.group).forEach((item, i) => standard.appendChild(makeCard(item, i)));
    packages.filter((item) => item.group).forEach((item) => big.appendChild(makeCard(item, packages.indexOf(item))));
  }
})();
