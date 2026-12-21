UNIDAD 9 — SITIO WEB (REWORK)
================================

PROYECTO
- Sitio estático preparado para GitHub Pages / hosting estático.
- Conserva la identidad oscura, roja y cinematográfica de Unidad 9.
- Las secciones importantes tienen URL propia.
- No requiere Node, PHP ni base de datos para publicar.

RUTAS PRINCIPALES
- /                 Inicio
- /discord/         Discord unificado de PlayStation + Xbox
- /servidores/      Servidores por plataforma
- /como-jugar/      Guía de ingreso y comando de enlace
- /normas/          Normativas
- /records/         Alias que redirige a /recons/ por compatibilidad
- /redes/           Discord y TikTok
- /beneficios/      VIP, beneficios y progresión de fidelidad
- /recons/          Tienda de paquetes RECONS
- /preguntas/       Preguntas frecuentes

CONFIGURACIÓN ANTES DE PUBLICAR
1. Abre assets/config.js.
2. Revisa U9_LINKS.discord. Se conservó como punto de partida el enlace de Discord que figuraba en la antigua sección de PlayStation. Sustitúyelo por la invitación definitiva del Discord unificado si corresponde.
3. Revisa U9_LINKS.mapChernarus y U9_LINKS.tiktok.
4. Completa U9_PAYMENT_CONFIG.mercadoPago:
   - alias
   - cbu (opcional si usas CVU)
   - cvu (opcional si usas CBU)
   - titular
5. Completa U9_PAYMENT_CONFIG.binance:
   - payId
   - recipient (opcional)
6. PayPal queda desactivado / no se muestra, tal como se pidió.
7. Revisa U9_DAMAGE_SCHEDULE si cambió el horario de daño a estructuras.

PAGOS Y CONVERSIÓN A PESOS
- Mercado Pago consulta DolarApi: https://dolarapi.com/v1/dolares/bolsa
- La web utiliza el campo "venta" del dólar MEP para calcular el equivalente ARS.
- El monto se redondea al peso argentino superior para evitar diferencias por centavos.
- Si la API no responde, la página no muestra un total ARS inventado y advierte que no se debe transferir hasta obtener la cotización.
- Puede configurarse U9_PAYMENT_CONFIG.mercadoPago.manualExchangeRate como respaldo numérico, en ARS por USD. Déjalo en null para utilizar la API.
- Los datos de cuenta son campos de configuración vacíos: no se inventó alias, CBU, CVU ni Binance Pay ID.
- La web solo muestra datos y calcula montos. No detecta transferencias, no valida comprobantes y no acredita RECONS automáticamente. La validación sigue siendo manual mediante ticket de Discord.
- La API de cotización es pública y no requiere clave. La cotización que devuelve puede cambiar durante el día; verifica siempre el importe que aparece antes de transferir.

PAQUETES
- Inicial: US$ 0,99 — 2.500 RECONS.
- Superviviente: US$ 2,49 — 6.250 RECONS.
- Avanzado: US$ 4,99 — 12.500 base + 1.250 bonus = 13.750 RECONS.
- Élite: US$ 9,99 — 25.000 base + 6.250 bonus = 31.250 RECONS + VIP Básico durante 31 días.
- Peces Gordos: US$ 29,99 — 90.000 RECONS.
- Peces Gordos Plus: US$ 49,99 — 160.000 RECONS + VIP Premium durante 31 días.
- Peces Gordos Ultra: US$ 99,99 — 300.000 RECONS.
- El bonus de primera compra es del 25% adicional por paquete, independiente de los bonos normales de Avanzado y Élite. La página lo comunica como una promoción; los totales de las tarjetas no incluyen ese extra de primera compra.

MEMBRESÍAS Y FIDELIDAD
- VIP Básico: US$ 0,56 por semana (referencia), US$ 2,49 por mes, o 12.500 RECONS por mes. La opción de RECONS dirige al Discord para solicitar la renovación.
- VIP Premium: US$ 1,12 por semana (referencia), US$ 4,99 por mes; incluye VIP Básico y 10.000 RECONS de regalo.
- Las membresías duran 31 días.
- Bases y Radares: Nivel 0 = 12.500 RECONS; Nivel 1 = 10.625 (15%); Nivel 2 = 9.375 (25%); Nivel 3 = 7.500 (40%).
- La progresión y los importes se editan en U9_LOYALTY_LEVELS dentro de assets/config.js.

RECONS GRATIS
- 10 RECONS cada 5 minutos = 60 cada 30 minutos = 120 por hora.
- 500 RECONS por eliminación.
- 7.500 RECONS en la competencia por mejor clip o foto.
- 5.000 RECONS para cada persona por invitación válida (quien invita y el amigo).

ALIAS /records/
El término "records" puede usarse como alias de la tienda RECONS. La ruta principal de la tienda es /recons/.

ESTRUCTURA
- index.html: portada.
- carpetas de rutas: cada una contiene index.html para URL limpia.
- assets/config.js: enlaces, pagos, paquetes, fidelidad y horario.
- assets/site.js: navegación, acordeones y contador.
- assets/store.js: render de paquetes.
- assets/benefits.js: membresías y niveles de fidelidad.
- assets/payments.js: modal, cotización y botones de copia.
- assets/site.css: componentes nuevos del rework.
- recons.html: redirección de compatibilidad a /recons/.

PUBLICACIÓN
1. Descomprime el ZIP.
2. Completa los datos de configuración indicados arriba.
3. Sube el contenido de la carpeta unidad9_web26-main a la raíz del hosting.
4. El dominio personalizado se mantiene en CNAME.
5. Comprueba cada URL directa después de publicar.
