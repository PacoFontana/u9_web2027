/* ==========================================================
   UNIDAD 9 — CONFIGURACIÓN GENERAL
   Edita aquí los enlaces y datos privados de cobro.
   No publiques credenciales, contraseñas ni claves API secretas.
   ========================================================== */
window.U9_LINKS = {
  // Invitación del Discord compartido por PlayStation y Xbox.
  // Se conserva como punto de partida el enlace que ya figuraba
  // para PlayStation en el proyecto entregado. Cámbialo si tienes
  // una invitación nueva para el Discord unificado.
  discord: "https://discord.gg/dayz-unidad-9-playstaton-1405716664317644873",
  mapChernarus: "https://www.izurvive.com/invite/20Akl21K2gIzznHm-JPhUg",
  tiktok: "https://www.tiktok.com/@lapaconeta?_r=1&_t=ZS-97eb11w6ooW"
};

/* ==========================================================
   DATOS DE COBRO
   Mercado Pago usa el precio de VENTA del dólar MEP por defecto.
   Completa los datos del destinatario antes de recibir transferencias.
   ========================================================== */
window.U9_PAYMENT_CONFIG = {
  mercadoPago: {
    alias: "pacofontana",
    cbu: "0000003100058184832113",
    cvu: "0000003100058184832113",
    titular: "Paco Ramon Fontana Fernandez",
    // API pública de cotización. Campo esperado: venta.
    exchangeRateUrl: "https://dolarapi.com/v1/dolares/bolsa",
    exchangeRateField: "venta",
    exchangeRateLabel: "Dólar MEP · venta",
    // Respaldo opcional. Déjalo en null para no usar una cotización manual.
    manualExchangeRate: null
  },
  binance: {
    payId: "1030475746",
    recipient: ""
  },
  paypal: {
    enabled: false
  }
};

/* ==========================================================
   PAQUETES RECONS
   El porcentaje del bonus inicial se muestra en la tienda para que
   administración lo aplique al validar cada primera compra. El bonus
   normal de Avanzado y Élite ya está sumado en bonus.
   ========================================================== */
window.U9_STORE_PACKAGES = [
  { id: "inicial", name: "INICIAL", price: 0.99, base: 2500, bonus: 0, description: "Para empezar a moverte en la economía de Unidad 9.", tier: "standard" },
  { id: "superviviente", name: "SUPERVIVIENTE", price: 2.49, base: 6250, bonus: 0, description: "Un impulso para tus primeras compras y beneficios.", tier: "standard" },
  { id: "avanzado", name: "AVANZADO", price: 4.99, base: 12500, bonus: 1250, description: "El equilibrio recomendado entre precio y recompensa.", tier: "gold", badge: "RECOMENDADO" },
  { id: "elite", name: "ÉLITE", price: 9.99, base: 25000, bonus: 6250, description: "Más RECONS y un VIP Básico de regalo durante 31 días.", tier: "violet", badge: "MÁS COMPLETO", gift: "VIP BÁSICO INCLUIDO · 31 DÍAS" },
  { id: "peces-gordos", name: "PECES GORDOS", price: 29.99, base: 90000, bonus: 0, description: "Una reserva importante de RECONS para tus planes.", tier: "standard", group: "PECES GORDOS" },
  { id: "peces-gordos-plus", name: "PECES GORDOS PLUS", price: 49.99, base: 160000, bonus: 0, description: "La mejor oferta de esta categoría, con VIP Premium incluido.", tier: "gold", badge: "MEJOR OFERTA", gift: "VIP PREMIUM INCLUIDO · 31 DÍAS", group: "PECES GORDOS" },
  { id: "peces-gordos-ultra", name: "PECES GORDOS ULTRA", price: 99.99, base: 300000, bonus: 0, description: "La recompensa más grande de la tienda.", tier: "violet", group: "PECES GORDOS" }
];
window.U9_FIRST_PURCHASE_BONUS_PERCENT = 25;

window.U9_MEMBERSHIPS = [
  {
    id: "vip-basico",
    name: "VIP BÁSICO",
    price: 2.49,
    weeklyPrice: 0.56,
    reconsPrice: 12500,
    tier: "gold",
    benefits: [
      "Prioridad en la cola de espera cuando el servidor está lleno.",
      "Descuentos en la tienda de ítems.",
      "Prioridad de atención en los tickets.",
      "Rol exclusivo en Discord.",
      "Participación en sorteos exclusivos."
    ]
  },
  {
    id: "vip-premium",
    name: "VIP PREMIUM",
    price: 4.99,
    weeklyPrice: 1.12,
    tier: "violet",
    bonusRecons: 10000,
    benefits: [
      "Incluye todos los beneficios del VIP Básico.",
      "10.000 RECONS de regalo durante la membresía.",
      "Válido para los servidores de PlayStation y Xbox."
    ]
  }
];

/* ==========================================================
   PROGRESIÓN DE FIDELIDAD — BASES Y RADARES
   Las recompensas y precios pueden ajustarse aquí.
   ========================================================== */
window.U9_LOYALTY_LEVELS = [
  { level: 0, discount: 0, price: 12500, label: "INICIAL" },
  { level: 1, discount: 15, price: 10625, label: "FIEL" },
  { level: 2, discount: 25, price: 9375, label: "LEAL" },
  { level: 3, discount: 40, price: 7500, label: "MÁXIMO", tier: "violet" }
];

/* Daño a estructuras — horario Argentina (UTC−3). */
window.U9_DAMAGE_SCHEDULE = {
  disabledStart: "00:00",
  disabledEnd: "18:00"
};
