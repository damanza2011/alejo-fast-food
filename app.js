// ALEJO FAST FOOD KILLA - Motor Interactivo y Lógica de Negocio
// Desarrollado con las mejores prácticas de programación (Modular, Reactivo, Zero-Lag)

const WHATSAPP_PHONE = "573009477864";

// Catálogo de Productos Gastronómicos de Barranquilla
const PRODUCTS = [
  // --- SALCHIPAPAS SALVAJES ---
  {
    id: "sp-1",
    name: "Salchipapa Sencilla Tradicional",
    category: "salchipapas",
    badge: "Clásico",
    price: 16000,
    desc: "Cama generosa de papas a la francesa crocantes, salchicha manguera tradicional seleccionada, queso costeño rallado fresco y salsas de la casa.",
    image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=600&q=80",
    tags: ["mas-vendidos", "salchipapas"]
  },
  {
    id: "sp-2",
    name: "Salchipapa Mixta Costeña",
    category: "salchipapas",
    badge: "⭐ Popular",
    price: 23000,
    desc: "Papas francesas, salchicha manguera, butifarra de Soledad salteada y pechuga de pollo desmechada a la plancha, bañada en queso costeño.",
    image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=600&q=80",
    tags: ["mas-vendidos", "salchipapas"]
  },
  {
    id: "sp-3",
    name: "Salchipapa Suiza Especial",
    category: "salchipapas",
    badge: "Especialidad",
    price: 25000,
    desc: "Exclusiva salchicha suiza artesanal ahumada y dorada a la plancha, tocineta crocante, lluvia de papita ripio, abundante queso costeño y tártara casera.",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80",
    tags: ["salchipapas"]
  },
  {
    id: "sp-4",
    name: "Salchipapa Salvaje Chef Alejo",
    category: "salchipapas",
    badge: "🔥 La Más Pedida",
    price: 30000,
    desc: "La reina de la casa: Salchicha suiza, carne de res en cubos al carbón, pollo grillé, chorizo santarrosano, tocineta ahumada y doble queso costeño fundido.",
    image: "https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=600&q=80",
    tags: ["mas-vendidos", "salchipapas"]
  },
  {
    id: "sp-5",
    name: "Super Salvaje Imperial (Para 2-3 Personas)",
    category: "salchipapas",
    badge: "👥 Para Compartir",
    price: 55000,
    desc: "Bandeja monumental para compartir: Todas las carnes de la casa, maíz tierno dulce, tocineta en trozos gruesos, gratinado especial con queso costeño.",
    image: "https://images.unsplash.com/photo-1518013034458-30b0ee5d57b2?auto=format&fit=crop&w=600&q=80",
    tags: ["salchipapas"]
  },

  // --- PERROS & NOJODA ---
  {
    id: "pr-1",
    name: "Perro Caliente Sencillo Killa",
    category: "perros",
    badge: "Callejero",
    price: 9000,
    desc: "Pan suave al vapor, salchicha premium dorada, papita ripio crocante, queso costeño fresco y mezcla de salsa tártara y piña de la casa.",
    image: "https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&w=600&q=80",
    tags: ["perros"]
  },
  {
    id: "pr-2",
    name: "Perro Nojoda Manguera a la Plancha",
    category: "perros",
    badge: "🔥 Gigante",
    price: 15000,
    desc: "Salchicha manguera gigante de 30cm sellada a la plancha con cebollita caramelizada, tocineta, papita ripio y queso costeño hasta el tope.",
    image: "https://images.unsplash.com/photo-1627054234599-4d6cbba47721?auto=format&fit=crop&w=600&q=80",
    tags: ["mas-vendidos", "perros"]
  },
  {
    id: "pr-3",
    name: "Perro Suizo Gratinado del Chef",
    category: "perros",
    badge: "Gourmet",
    price: 21000,
    desc: "Pan brioche artesanal, auténtica salchicha suiza rellena de especias, tocineta ahumada, maíz tierno y gratinado con queso costeño al soplete.",
    image: "https://images.unsplash.com/photo-1612392062631-94dd85fa2dd1?auto=format&fit=crop&w=600&q=80",
    tags: ["perros"]
  },

  // --- HAMBURGUESAS CHEF ---
  {
    id: "hb-1",
    name: "Hamburguesa Artesanal Clásica 180g",
    category: "hamburguesas",
    badge: "100% Res",
    price: 24000,
    desc: "180g de carne de res seleccionada molida a mano por el Chef Alejo, queso cheddar, tocineta, lechuga fresca, tomate, pan brioche y papas a la francesa.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
    tags: ["hamburguesas"]
  },
  {
    id: "hb-2",
    name: "Hamburguesa Doble Carne Angus",
    category: "hamburguesas",
    badge: "Doble Poder",
    price: 29000,
    desc: "Doble carne de 150g al carbón (300g total), doble tocineta, cebolla crispy caramelizada, salsa BBQ ahumada artesanal y papas crocantes.",
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=80",
    tags: ["mas-vendidos", "hamburguesas"]
  },
  {
    id: "hb-3",
    name: "Hamburguesa Killa Gratinada Suprema",
    category: "hamburguesas",
    badge: "Chef Signature",
    price: 33000,
    desc: "Carne angus 200g, aro de queso costeño apanado y frito, tocineta laqueada en salsa de piña caramelizada, tártara de la casa y pan artesanal.",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80",
    tags: ["hamburguesas"]
  },

  // --- CHUZOS DESGRANADOS ---
  {
    id: "ch-1",
    name: "Chuzo Desgranado Mixto (Pollo & Res)",
    category: "chuzos",
    badge: "Auténtico Killa",
    price: 21000,
    desc: "Generosa porción de pechuga de pollo y punta de anca en cubos marinados, lechuga finamente picada, papita ripio, abundante queso costeño y salsas.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    tags: ["chuzos"]
  },
  {
    id: "ch-2",
    name: "Chuzo Desgranado Suizo",
    category: "chuzos",
    badge: "Recomendado",
    price: 25000,
    desc: "Cubos de salchicha suiza ahumada, pollo a la plancha, maíz dulce tierno desgranado, papita ripio y baño completo de tártara y queso costeño.",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80",
    tags: ["mas-vendidos", "chuzos"]
  },
  {
    id: "ch-3",
    name: "Desgranado Salvaje Alejo Fast Food",
    category: "chuzos",
    badge: "🔥 Monstruo Killa",
    price: 29000,
    desc: "Tres carnes (Res, Pollo y Suiza), butifarra fresca en rodajas, tocineta ahumada, maíz tierno, lechuga, papita ripio y corona de queso gratinado.",
    image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=600&q=80",
    tags: ["mas-vendidos", "chuzos"]
  },

  // --- PATACONES & MAZORCAS ---
  {
    id: "pt-1",
    name: "Patacón Relleno Mixto Costeño",
    category: "patacones",
    badge: "Crocante",
    price: 22000,
    desc: "Patacón de plátano verde gigante recién frito, relleno con pollo desmechado, carne desmechada, queso costeño rallado y salsa tártara.",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
    tags: ["patacones"]
  },
  {
    id: "pt-2",
    name: "Mazorca Desgranada Especial del Chef",
    category: "patacones",
    badge: "Dulce & Salado",
    price: 26000,
    desc: "Mazorca desgranada salteada en mantequilla con pollo en cubos, tocineta crocante, queso costeño fundido y toque de salsa de piña artesanal.",
    image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=600&q=80",
    tags: ["patacones"]
  },

  // --- BEBIDAS & CERVEZAS ---
  {
    id: "bb-1",
    name: "Coca Cola Personal 400ml (Fría)",
    category: "bebidas",
    badge: "Bebida",
    price: 4000,
    desc: "Coca Cola original bien fría en botella pet 400ml.",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80",
    tags: ["bebidas"]
  },
  {
    id: "bb-2",
    name: "Coca Cola Familiar 1.5L",
    category: "bebidas",
    badge: "Familiar",
    price: 8000,
    desc: "Botella 1.5 litros ideal para acompañar salchipapas salvajes y combos familiares.",
    image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=600&q=80",
    tags: ["bebidas"]
  },
  {
    id: "bb-3",
    name: "Cerveza Águila / Club Colombia Bien Helada",
    category: "bebidas",
    badge: "🍺 Helada",
    price: 6000,
    desc: "Lata 330ml vestida de novia para el calor de Barranquilla.",
    image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=600&q=80",
    tags: ["bebidas"]
  }
];

// Opciones de Adicionales Disponibles en el Modal
const ADICIONALES_LIST = [
  { id: "ad-gratinado", name: "Gratinado con Queso Costeño al Soplete", price: 6000 },
  { id: "ad-tocineta", name: "Porción de Tocineta Ahumada Gruesa", price: 6000 },
  { id: "ad-suiza", name: "Salchicha Suiza Artesanal Adicional", price: 12000 },
  { id: "ad-pollo", name: "Porción de Pollo Grillé en Cubos", price: 10000 },
  { id: "ad-carne", name: "Porción de Carne de Res al Carbón", price: 12000 },
  { id: "ad-butifarra", name: "Butifarra Soledeña Salteada", price: 7000 },
  { id: "ad-maiz", name: "Maíz Tierno Dulce Desgranado", price: 5000 },
  { id: "ad-queso", name: "Extra Queso Costeño Rallado Fresco", price: 5000 },
  { id: "ad-papas", name: "Porción de Papas Francesas Crocantes", price: 6000 }
];

// Salsas de la casa
const SALSAS_LIST = [
  "Tártara Especial de la Casa (Recomendada)",
  "Salsa de Piña Caramelizada Artesanal",
  "Salsa Rosada Clásica Costeña",
  "Salsa de Ajo Suave & Hierbas",
  "Mostaza Miel Gourmet"
];

// Estado Global de la Aplicación
let currentCategory = "all";
let activeModalProduct = null;
let modalQuantity = 1;
let selectedQuickNotes = new Set();
let cart = JSON.parse(localStorage.getItem("alejo_killa_cart") || "[]");

// Inicialización al Cargar el DOM
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  updateCartUI();
  updateDeliveryCalc();
});

// Renderizado de Productos con Filtros
function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const search = (document.getElementById("searchInput")?.value || "").toLowerCase().trim();

  let filtered = PRODUCTS.filter(prod => {
    // Filtro de categoría
    const matchesCat = (currentCategory === "all") ||
      (currentCategory === "mas-vendidos" && prod.tags.includes("mas-vendidos")) ||
      (prod.category === currentCategory);

    // Filtro de búsqueda
    const matchesSearch = !search ||
      prod.name.toLowerCase().includes(search) ||
      prod.desc.toLowerCase().includes(search);

    return matchesCat && matchesSearch;
  });

  document.getElementById("visibleCount").innerText = filtered.length;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">
        <p style="font-size: 1.2rem; margin-bottom: 8px;">No encontramos platos con tu búsqueda 🔍</p>
        <p>Prueba con términos como "salchipapa", "suiza", "perro", "hamburguesa" o "desgranado".</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(prod => `
    <div class="product-card" onclick="openProductModal('${prod.id}')">
      <div class="card-image-box">
        <span style="font-size: 3.5rem; filter: drop-shadow(0 4px 10px rgba(0,0,0,0.5));">
          ${prod.category === 'salchipapas' ? '🍟' : prod.category === 'perros' ? '🌭' : prod.category === 'hamburguesas' ? '🍔' : prod.category === 'chuzos' ? '🌽' : prod.category === 'patacones' ? '🍌' : '🥤'}
        </span>
        <img src="${prod.image}" alt="${prod.name}" loading="lazy" style="position: absolute; top:0; left:0;" onerror="this.remove()">
        <span class="card-badge ${prod.badge.includes('La Más') ? 'gold' : ''}">${prod.badge}</span>
      </div>
      <div class="card-content">
        <div class="card-header-row">
          <h3 class="card-title">${prod.name}</h3>
          <span class="card-price">$${prod.price.toLocaleString("es-CO")}</span>
        </div>
        <p class="card-desc">${prod.desc}</p>
        <button class="btn-card-action" type="button" onclick="event.stopPropagation(); openProductModal('${prod.id}')">
          <span>✨ Personalizar & Agregar</span>
        </button>
      </div>
    </div>
  `).join("");
}

// Selector de Categoría
function setCategory(catKey) {
  currentCategory = catKey;

  // Actualizar botones de categoría
  const pills = document.querySelectorAll(".cat-pill");
  pills.forEach(p => p.classList.remove("active"));
  event.target.classList.add("active");

  const titles = {
    "all": "Nuestra Carta de Especialidades",
    "mas-vendidos": "⭐ Los Platos Más Vendidos de Barranquilla",
    "salchipapas": "🍟 Salchipapas Salvajes & Especiales",
    "perros": "🌭 Perros Calientes & Perros Nojoda",
    "hamburguesas": "🍔 Hamburguesas con Técnica de Chef",
    "chuzos": "🌽 Chuzos Desgranados Killa",
    "patacones": "🍌 Patacones Rellenos & Mazorcas",
    "bebidas": "🥤 Bebidas & Cervezas Heladas"
  };
  document.getElementById("currentCategoryTitle").innerText = titles[catKey] || "Carta de Especialidades";

  renderProducts();
}

function filterProducts() {
  renderProducts();
}

// Lógica del Modal de Personalización (Plato Modal)
function openProductModal(productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;

  activeModalProduct = prod;
  modalQuantity = 1;
  selectedQuickNotes.clear();

  document.getElementById("modalProductName").innerText = prod.name;
  document.getElementById("modalProductDesc").innerText = prod.desc;
  document.getElementById("modalBasePriceDisplay").innerText = `$${prod.price.toLocaleString("es-CO")}`;
  document.getElementById("modalProductImg").src = prod.image;
  document.getElementById("modalTagPill").innerText = prod.badge;
  document.getElementById("modalQtyDisplay").innerText = "1";
  document.getElementById("modalSpecialNotes").value = "";

  // Renderizar Adicionales
  const adContainer = document.getElementById("adicionalesContainer");
  adContainer.innerHTML = ADICIONALES_LIST.map(ad => `
    <label class="option-row">
      <div class="option-left">
        <input type="checkbox" name="modalAdicional" value="${ad.id}" data-name="${ad.name}" data-price="${ad.price}" onchange="recalcModalTotal()">
        <span>${ad.name}</span>
      </div>
      <span class="option-price">+$${ad.price.toLocaleString("es-CO")}</span>
    </label>
  `).join("");

  // Renderizar Salsas
  const salsasContainer = document.getElementById("salsasContainer");
  salsasContainer.innerHTML = SALSAS_LIST.map((salsa, idx) => `
    <label class="salsa-chip">
      <input type="checkbox" name="modalSalsa" value="${salsa}" ${idx === 0 || idx === 1 ? 'checked' : ''} onchange="recalcModalTotal()">
      <span>${salsa}</span>
    </label>
  `).join("");

  // Reset chips de notas
  document.querySelectorAll(".quick-chip").forEach(c => c.classList.remove("selected"));

  recalcModalTotal();
  document.getElementById("productModal").style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closeProductModal() {
  document.getElementById("productModal").style.display = "none";
  document.body.style.overflow = "auto";
  activeModalProduct = null;
}

function closeModalOnOverlay(e) {
  if (e.target.id === "productModal") {
    closeProductModal();
  }
}

function changeModalQty(delta) {
  modalQuantity = Math.max(1, modalQuantity + delta);
  document.getElementById("modalQtyDisplay").innerText = modalQuantity;
  recalcModalTotal();
}

function toggleQuickNote(btn, noteText) {
  if (selectedQuickNotes.has(noteText)) {
    selectedQuickNotes.delete(noteText);
    btn.classList.remove("selected");
  } else {
    selectedQuickNotes.add(noteText);
    btn.classList.add("selected");
  }
}

function recalcModalTotal() {
  if (!activeModalProduct) return;

  let unitTotal = activeModalProduct.price;

  // Sumar adicionales seleccionados
  const checkedAds = document.querySelectorAll('input[name="modalAdicional"]:checked');
  checkedAds.forEach(input => {
    unitTotal += parseInt(input.dataset.price, 10);
  });

  const total = unitTotal * modalQuantity;
  document.getElementById("modalTotalCalc").innerText = `$${total.toLocaleString("es-CO")}`;
}

// Confirmar y Agregar al Carrito
function confirmAddToCart() {
  if (!activeModalProduct) return;

  const checkedAds = Array.from(document.querySelectorAll('input[name="modalAdicional"]:checked')).map(i => ({
    name: i.dataset.name,
    price: parseInt(i.dataset.price, 10)
  }));

  const checkedSalsas = Array.from(document.querySelectorAll('input[name="modalSalsa"]:checked')).map(i => i.value);

  const customNotes = document.getElementById("modalSpecialNotes").value.trim();
  const allNotes = Array.from(selectedQuickNotes);
  if (customNotes) allNotes.push(customNotes);

  let itemUnitPrice = activeModalProduct.price;
  checkedAds.forEach(a => { itemUnitPrice += a.price; });

  const cartItem = {
    cartItemId: Date.now().toString(),
    productId: activeModalProduct.id,
    name: activeModalProduct.name,
    basePrice: activeModalProduct.price,
    unitPrice: itemUnitPrice,
    quantity: modalQuantity,
    adicionales: checkedAds,
    salsas: checkedSalsas,
    notes: allNotes
  };

  cart.push(cartItem);
  saveCart();
  closeProductModal();
  updateCartUI();
  openCartDrawer();
}

// Gestión del Carrito
function saveCart() {
  localStorage.setItem("alejo_killa_cart", JSON.stringify(cart));
}

function updateCartUI() {
  const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cart.reduce((acc, item) => acc + (item.unitPrice * item.quantity), 0);

  document.getElementById("cartCountBadge").innerText = totalCount;
  document.getElementById("mobileCartCount").innerText = totalCount;
  document.getElementById("mobileCartTotal").innerText = `$${subtotal.toLocaleString("es-CO")}`;

  const list = document.getElementById("cartItemsList");

  if (cart.length === 0) {
    list.innerHTML = `
      <div class="empty-cart-msg">
        <p style="font-size: 2.2rem; margin-bottom: 8px;">🛒</p>
        <h4>Tu carrito está vacío</h4>
        <p>Selecciona tus comidas rápidas favoritas para armar tu pedido.</p>
      </div>
    `;
  } else {
    list.innerHTML = cart.map(item => `
      <div class="cart-item-card">
        <div class="cic-top">
          <span class="cic-name">${item.quantity}x ${item.name}</span>
          <span class="cic-price">$${(item.unitPrice * item.quantity).toLocaleString("es-CO")}</span>
        </div>
        <div class="cic-details">
          ${item.adicionales.length > 0 ? `<div><strong>Adicionales:</strong> ${item.adicionales.map(a => a.name).join(", ")}</div>` : ''}
          ${item.salsas.length > 0 ? `<div><strong>Salsas:</strong> ${item.salsas.join(", ")}</div>` : ''}
          ${item.notes.length > 0 ? `<div><strong>Notas:</strong> ${item.notes.join(" · ")}</div>` : ''}
        </div>
        <div class="cic-bottom">
          <span style="font-size: 0.8rem; color: var(--text-muted);">$${item.unitPrice.toLocaleString("es-CO")} c/u</span>
          <button class="cic-delete" onclick="removeCartItem('${item.cartItemId}')">Eliminar</button>
        </div>
      </div>
    `).join("");
  }

  updateDeliveryCalc();
}

function removeCartItem(cartItemId) {
  cart = cart.filter(i => i.cartItemId !== cartItemId);
  saveCart();
  updateCartUI();
}

// Cálculo de Domicilio o Recogida en Cocina Oculta
function updateDeliveryCalc() {
  const subtotal = cart.reduce((acc, item) => acc + (item.unitPrice * item.quantity), 0);
  const orderType = document.querySelector('input[name="orderType"]:checked')?.value || "delivery";
  const neighborhoodSection = document.getElementById("neighborhoodSection");
  const deliveryFeeRow = document.getElementById("deliveryFeeRow");

  let deliveryFee = 0;

  if (orderType === "delivery") {
    neighborhoodSection.style.display = "block";
    deliveryFeeRow.style.display = "flex";
    const select = document.getElementById("neighborhoodSelect");
    deliveryFee = parseInt(select.value, 10) || 5000;
    document.getElementById("cartDeliveryVal").innerText = `$${deliveryFee.toLocaleString("es-CO")}`;
  } else {
    neighborhoodSection.style.display = "none";
    deliveryFeeRow.style.display = "none";
  }

  const grandTotal = subtotal + deliveryFee;
  document.getElementById("cartSubtotalVal").innerText = `$${subtotal.toLocaleString("es-CO")}`;
  document.getElementById("cartGrandTotalVal").innerText = `$${grandTotal.toLocaleString("es-CO")}`;
}

// Control del Drawer del Carrito
function openCartDrawer() {
  document.getElementById("cartDrawerOverlay").style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closeCartDrawer() {
  document.getElementById("cartDrawerOverlay").style.display = "none";
  document.body.style.overflow = "auto";
}

function closeCartOnOverlay(e) {
  if (e.target.id === "cartDrawerOverlay") {
    closeCartDrawer();
  }
}

// Envío Estructurado Directo a WhatsApp (Checkout Sin Fricción)
function sendOrderToWhatsApp() {
  if (cart.length === 0) {
    alert("¡Tu carrito está vacío! Por favor agrega al menos un plato a tu pedido.");
    return;
  }

  const custName = document.getElementById("custName").value.trim();
  const custAddress = document.getElementById("custAddress").value.trim();
  const custPayment = document.getElementById("custPayment").value;
  const orderType = document.querySelector('input[name="orderType"]:checked')?.value || "delivery";

  if (!custName) {
    alert("Por favor ingresa tu Nombre para el pedido.");
    document.getElementById("custName").focus();
    return;
  }

  if (orderType === "delivery" && !custAddress) {
    alert("Por favor ingresa tu Dirección de entrega (Barrio, Calle, Torre/Apto).");
    document.getElementById("custAddress").focus();
    return;
  }

  const neighborhoodSelect = document.getElementById("neighborhoodSelect");
  const neighborhoodName = neighborhoodSelect.options[neighborhoodSelect.selectedIndex].getAttribute("data-name") || "Barranquilla";
  const deliveryFee = orderType === "delivery" ? parseInt(neighborhoodSelect.value, 10) : 0;
  const subtotal = cart.reduce((acc, item) => acc + (item.unitPrice * item.quantity), 0);
  const grandTotal = subtotal + deliveryFee;

  // Construcción del mensaje para WhatsApp
  let msg = `👨‍🍳 *NUEVO PEDIDO · ALEJO FAST FOOD KILLA*\n`;
  msg += `_Cocina Oculta Barranquilla_\n`;
  msg += `--------------------------------------\n`;
  msg += `👤 *Cliente:* ${custName}\n`;
  msg += `🛵 *Modalidad:* ${orderType === 'delivery' ? 'Domicilio a Casa' : '🥡 Recoger en Cocina Oculta'}\n`;
  if (orderType === 'delivery') {
    msg += `📍 *Barrio:* ${neighborhoodName}\n`;
    msg += `🏠 *Dirección:* ${custAddress}\n`;
  }
  msg += `💳 *Método de Pago:* ${custPayment}\n`;
  msg += `--------------------------------------\n`;
  msg += `📋 *DETALLE DEL PEDIDO:*\n\n`;

  cart.forEach((item, index) => {
    msg += `${index + 1}. *${item.quantity}x ${item.name}* - $${(item.unitPrice * item.quantity).toLocaleString("es-CO")}\n`;
    if (item.adicionales && item.adicionales.length > 0) {
      msg += `   ➕ _Adicionales:_ ${item.adicionales.map(a => `${a.name} (+$${a.price.toLocaleString("es-CO")})`).join(", ")}\n`;
    }
    if (item.salsas && item.salsas.length > 0) {
      msg += `   🥣 _Salsas:_ ${item.salsas.join(", ")}\n`;
    }
    if (item.notes && item.notes.length > 0) {
      msg += `   📝 _Notas:_ ${item.notes.join(" · ")}\n`;
    }
    msg += `\n`;
  });

  msg += `--------------------------------------\n`;
  msg += `Subtotal Platos: $${subtotal.toLocaleString("es-CO")}\n`;
  if (orderType === 'delivery') {
    msg += `Tarifa Domicilio (${neighborhoodName}): $${deliveryFee.toLocaleString("es-CO")}\n`;
  }
  msg += `🔥 *TOTAL A PAGAR: $${grandTotal.toLocaleString("es-CO")}*\n`;
  msg += `--------------------------------------\n`;
  msg += `_Por favor confirmar el tiempo estimado de entrega y recepción del pedido. ¡Muchas gracias!_`;

  const encodedMsg = encodeURIComponent(msg);
  const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodedMsg}`;

  // Abrir WhatsApp en nueva pestaña o app
  window.open(whatsappUrl, "_blank");
}
