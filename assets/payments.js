(function () {
  'use strict';
  const modal = document.getElementById('paymentModal');
  const content = document.getElementById('paymentModalContent');
  if (!modal || !content) return;

  const payments = window.U9_PAYMENT_CONFIG || {};
  const allItems = [...(window.U9_STORE_PACKAGES || []), ...(window.U9_MEMBERSHIPS || [])];
  const usd = (value) => new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'USD' }).format(value);
  const ars = (value) => new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(value);
  const safe = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  let lastTrigger = null;
  let fetchToken = 0;

  function detail(label, value) {
    const hasValue = String(value || '').trim().length > 0;
    return `<div class="payment-detail"><div><small>${safe(label)}</small><strong>${hasValue ? safe(value) : 'Pendiente de configurar'}</strong></div><button type="button" class="copy-button" data-copy="${hasValue ? safe(value) : ''}" ${hasValue ? '' : 'disabled'}>COPIAR</button></div>`;
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
  }

  function openModal(item, method, trigger) {
    lastTrigger = trigger || document.activeElement;
    const title = `${item.name || 'Beneficio'} · ${method === 'mercadoPago' ? 'Mercado Pago' : 'Binance'}`;
    const isMembership = (window.U9_MEMBERSHIPS || []).some((entry) => entry.id === item.id);
    content.innerHTML = `<div class="page-kicker">DATOS PARA TRANSFERIR</div><h2 id="paymentTitle">${safe(title)}</h2>
      <p>Revisa el destinatario y el importe antes de realizar la transferencia. La acreditación se confirma manualmente con tu comprobante.</p>
      <div class="payment-price"><span>IMPORTE DEL ${method === 'mercadoPago' ? 'PAQUETE' : 'PAGO'}</span><strong id="paymentAmount">${usd(item.price)}</strong><small id="paymentSubamount">Precio publicado en dólares estadounidenses.</small></div>
      <div class="payment-details" id="paymentDetails"></div><div id="exchangeStatus" class="exchange-status" aria-live="polite"></div>
      <div class="payment-next-step"><strong>Después de transferir:</strong> entra al Discord compartido de Unidad 9, abre <strong>Soporte → ${isMembership ? 'Beneficios / Membresías' : 'Comprar RECONS'}</strong> y adjunta el comprobante. No se acredita automáticamente.</div>
      <div class="modal-actions"><a class="btn btn-primary" data-link="discord" href="${safe((window.U9_LINKS || {}).discord || '#')}" target="_blank" rel="noopener noreferrer">ABRIR DISCORD ↗</a><button class="btn btn-ghost" type="button" data-modal-close>LISTO</button></div>`;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const amount = content.querySelector('#paymentAmount');
    const subamount = content.querySelector('#paymentSubamount');
    const details = content.querySelector('#paymentDetails');
    const status = content.querySelector('#exchangeStatus');
    const token = ++fetchToken;

    if (method === 'binance') {
      const config = payments.binance || {};
      amount.textContent = usd(item.price);
      subamount.textContent = 'Importe solicitado en USD. Comprueba el valor final en Binance antes de confirmar.';
      details.innerHTML = detail('BINANCE PAY ID', config.payId) + (config.recipient ? detail('DESTINATARIO', config.recipient) : '');
      status.textContent = config.payId ? 'Utiliza Binance Pay ID para realizar el pago. Si no lo encuentras, revisa los datos con administración antes de transferir.' : 'El Binance Pay ID todavía no está configurado. Completa U9_PAYMENT_CONFIG.binance.payId en assets/config.js.';
      status.classList.toggle('error', !config.payId);
    } else {
      const config = payments.mercadoPago || {};
      amount.textContent = usd(item.price);
      subamount.textContent = 'Calculando importe equivalente en pesos argentinos…';
      details.innerHTML = detail('ALIAS', config.alias) + detail('CBU', config.cbu) + detail('CVU', config.cvu) + (config.titular ? detail('TITULAR', config.titular) : '');
      const recipientConfigured = Boolean(config.alias || config.cbu || config.cvu);
      status.classList.remove('error');
      status.textContent = 'Consultando la cotización de venta del dólar MEP…';
      fetchExchangeRate(config).then((result) => {
        if (token !== fetchToken || !modal.classList.contains('open')) return;
        if (!result || !Number.isFinite(result.rate) || result.rate <= 0) {
          subamount.textContent = 'No se pudo obtener una cotización válida. No realices la transferencia hasta verificar el importe.';
          status.textContent = 'Cotización no disponible. Reintenta más tarde o configura una tasa manual en assets/config.js.';
          status.classList.add('error');
          return;
        }
        const total = Math.ceil(item.price * result.rate);
        amount.textContent = ars(total);
        subamount.textContent = `${usd(item.price)} × ${new Intl.NumberFormat('es-AR', { maximumFractionDigits: 2 }).format(result.rate)} ARS/USD · redondeado al peso superior.`;
        status.textContent = `${result.label} · actualización: ${result.updated || 'fecha no informada'}.`;
        if (!recipientConfigured) {
          status.textContent += ' Los datos de destino (alias, CBU o CVU) aún no están configurados.';
          status.classList.add('error');
        }
      }).catch(() => {
        if (token !== fetchToken) return;
        subamount.textContent = 'No se pudo calcular el equivalente en pesos.';
        status.textContent = 'Error al consultar la cotización. No realices la transferencia hasta verificar el importe.';
        status.classList.add('error');
      });
    }
    const close = content.querySelector('[data-modal-close]');
    if (close) close.addEventListener('click', closeModal);
  }

  async function fetchExchangeRate(config) {
    if (Number(config.manualExchangeRate) > 0) {
      return { rate: Number(config.manualExchangeRate), label: 'Cotización manual configurada', updated: 'manual' };
    }
    const url = config.exchangeRateUrl || 'https://dolarapi.com/v1/dolares/bolsa';
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 9000);
    try {
      const response = await fetch(url, { method: 'GET', cache: 'no-store', signal: controller.signal, headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      const rate = Number(data[config.exchangeRateField || 'venta']);
      if (!Number.isFinite(rate) || rate <= 0) throw new Error('Cotización inválida');
      const date = data.fechaActualizacion ? new Date(data.fechaActualizacion) : null;
      const updated = date && !Number.isNaN(date.getTime())
        ? new Intl.DateTimeFormat('es-AR', { dateStyle: 'short', timeStyle: 'short', timeZone: 'America/Argentina/Buenos_Aires' }).format(date)
        : 'no informada';
      return { rate, label: config.exchangeRateLabel || 'Dólar MEP · venta', updated };
    } finally {
      window.clearTimeout(timer);
    }
  }

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-pay-product][data-pay-method]');
    if (trigger) {
      const item = allItems.find((entry) => entry.id === trigger.dataset.payProduct);
      if (item) openModal(item, trigger.dataset.payMethod, trigger);
      return;
    }
    if (event.target.closest('[data-modal-close]') || event.target === modal) closeModal();
    const copyButton = event.target.closest('[data-copy]');
    if (copyButton) {
      const value = copyButton.dataset.copy;
      if (value) {
        const original = copyButton.textContent;
        const copied = () => { copyButton.textContent = 'COPIADO'; window.setTimeout(() => { copyButton.textContent = original; }, 1400); };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(value).then(copied).catch(() => fallbackCopy(value, copied));
        } else fallbackCopy(value, copied);
      }
    }
  });

  function fallbackCopy(value, done) {
    const field = document.createElement('textarea');
    field.value = value; field.setAttribute('readonly', ''); field.style.position = 'fixed'; field.style.opacity = '0';
    document.body.appendChild(field); field.select();
    try { document.execCommand('copy'); done(); } catch (_) { /* El navegador no permitió copiar. */ }
    field.remove();
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
})();
