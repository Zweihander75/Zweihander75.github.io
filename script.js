// =========================================================
// BASE DE DATOS DE PRODUCTOS (Con múltiples fotos y detalles)
// =========================================================
const PRODUCTS_DATA = [
  {
    id: 'choker-perla',
    name: 'Choker Terciopelo & Perla',
    category: 'chokers',
    categoryLabel: 'Chokers',
    price: 18.0,
    rating: '★★★★★',
    reviews: 32,
    materials: 'Terciopelo suave, perla cultivada y broche hipoalergénico',
    description:
      'Gargantilla artesanal confeccionada en cinta de terciopelo negro de alta suavidad con un dije central de perla natural. Ideal para complementar tanto atuendos de noche como estilos románticos diarios.',
    bullets: [
      'Cinta de terciopelo de 1.5 cm de ancho que no irrita la piel.',
      'Cadena extensora trasera ajustable de 32 cm a 39 cm.',
      'Dije colgante con perla seleccionada a mano y engaste dorado.',
      'Incluye bolsita de organza y caja protectora.'
    ],
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'tiara-botanica',
    name: 'Tiara Botánica Dorada',
    category: 'tiaras',
    categoryLabel: 'Tiaras y Tocados',
    price: 35.0,
    rating: '★★★★★',
    reviews: 19,
    materials: 'Alambre de joyería bañado en oro, hojas metálicas y cristales',
    description:
      'Tocado artesanal inspirado en ramas de olivo y flores silvestres. Moldeado manualmente hilo por hilo para adaptarse con comodidad a cualquier tipo de peinado, recogido o cabello suelto.',
    bullets: [
      'Estructura flexible que permite ajustar la curvatura a la cabeza.',
      'Hojas texturizadas con acabado dorado satinado resistente al deslustre.',
      'Extremos con presillas ocultas para sujetar fácilmente con horquillas.',
      'Ligera y cómoda para uso prolongado en eventos o sesiones fotográficas.'
    ],
    images: [
      'https://images.unsplash.com/photo-1546167889-0b4b5ff0aec3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'ramo-silvestre',
    name: 'Ramo Silvestre Preservado',
    category: 'flores',
    categoryLabel: 'Arreglos Florales',
    price: 42.0,
    rating: '★★★★★',
    reviews: 41,
    materials: 'Eucalipto, paniculata, lavanda y flores botánicas preservadas',
    description:
      'Arreglo floral compuesto 100% por flores y follaje natural sometidos a un proceso de preservación ecológica. Mantiene su textura, caída y tonos cálidos durante años sin necesidad de agua ni luz solar directa.',
    bullets: [
      'No requiere riego ni mantenimiento.',
      'Altura aproximada de 38 cm con tallos atados en cinta de lino crudo.',
      'Aroma botánico sutil y natural.',
      'Ideal para jarrones decorativos, regalos o decoración de interiores.'
    ],
    images: [
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'aretes-porcelana',
    name: 'Aretes Pétalos de Porcelana',
    category: 'otros',
    categoryLabel: 'Aretes y Pulseras',
    price: 22.0,
    rating: '★★★★☆',
    reviews: 15,
    materials: 'Porcelana fría moldeada a mano y postes de acero inoxidable',
    description:
      'Pendientes ultraligeros esculpidos pétalo por pétalo en porcelana fría con acabado translúcido mate. Cada par presenta ligeras variaciones naturales propias del trabajo manual.',
    bullets: [
      'Peso pluma (menos de 4 gramos por arete) para máxima comodidad.',
      'Postes y mariposas de acero quirúrgico libre de níquel.',
      'Sellados con barniz protector resistente a la humedad ambiental.',
      'Largo total de 4.5 cm.'
    ],
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'choker-encaje',
    name: 'Choker Encaje Floral Negro',
    category: 'chokers',
    categoryLabel: 'Chokers',
    price: 20.0,
    rating: '★★★★★',
    reviews: 27,
    materials: 'Encaje guipur francés, cuentas de cristal y cierres metálicos',
    description:
      'Choker de inspiración vintage tejido con encaje floral calado que se adapta delicadamente al contorno del cuello, rematado con una pequeña lágrima de cristal facetado.',
    bullets: [
      'Encaje suave de patrón botánico detallado.',
      'Cierre tipo mosquetón con cadena de ajuste de 6 cm.',
      'Diseño versátil para usar solo o combinado con collares largos.',
      'Fabricado íntegramente en nuestro taller.'
    ],
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'centro-flores-secas',
    name: 'Centro de Mesa Flores Secas',
    category: 'flores',
    categoryLabel: 'Arreglos Florales',
    price: 48.0,
    rating: '★★★★★',
    reviews: 14,
    materials: 'Base cerámica artesanal, hortensias, espigas y rosas preservadas',
    description:
      'Composición floral en paleta de tonos tierra, rosa empolvado y crema, montada sobre un cuenco de cerámica mate. Pensado como pieza protagonista para mesas de comedor o recibidores.',
    bullets: [
      'Incluye base de cerámica artesanal reutilizable.',
      'Dimensiones aproximadas: 28 cm de ancho x 24 cm de alto.',
      'Durabilidad estimada de 2 a 4 años en interiores.',
      'Embalaje reforzado para transporte seguro.'
    ],
    images: [
      'https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=800&q=80'
    ]
  }
];

// =========================================================
// 0. EFECTO PARALLAX SUAVE PARA EL FONDO FLORAL
// =========================================================
const parallaxBg = document.querySelector('.floral-parallax-bg');

window.addEventListener(
  'scroll',
  () => {
    if (!parallaxBg) return;
    const offset = window.scrollY * 0.15;
    parallaxBg.style.transform = `translate3d(0, -${offset}px, 0)`;
  },
  { passive: true }
);

// =========================================================
// 1. EXPANDIR / CERRAR BARRA LATERAL
// =========================================================
const sidebar = document.getElementById('sidebar');
const toggleBtn = document.getElementById('toggleBtn');

toggleBtn.addEventListener('click', () => {
  sidebar.classList.toggle('collapsed');
});

// =========================================================
// 2. RENDERIZAR CATÁLOGO Y GESTIONAR VISTAS (TIENDA vs DETALLE)
// =========================================================
const storeMainView = document.getElementById('storeMainView');
const productDetailView = document.getElementById('productDetailView');
const productsGrid = document.getElementById('productsGrid');
const catalogSubtitle = document.getElementById('catalogSubtitle');

let currentCategoryFilter = 'todos';
let currentOpenedProduct = null;

const categoryLabels = {
  todos: 'Mostrando todas las piezas disponibles',
  chokers: 'Categoría: Chokers artesanales',
  tiaras: 'Categoría: Tiaras y tocados',
  flores: 'Categoría: Arreglos florales preservados',
  otros: 'Categoría: Aretes y pulseras',
};

function renderCatalog(category = 'todos') {
  currentCategoryFilter = category;
  productsGrid.innerHTML = '';

  const filtered =
    category === 'todos'
      ? PRODUCTS_DATA
      : PRODUCTS_DATA.filter((p) => p.category === category);

  filtered.forEach((product) => {
    const card = document.createElement('article');
    card.className = 'product-card';

    card.innerHTML = `
      <div class="product-clickable" onclick="openProductDetail('${product.id}')">
        <div class="product-img">
          <img src="${product.images[0]}" alt="${product.name}" />
        </div>
        <span class="badge">${product.categoryLabel}</span>
        <h3>${product.name}</h3>
        <div class="card-rating">${product.rating} <span style="color:#7a6c70">(${product.reviews})</span></div>
        <p class="price">$${product.price.toFixed(2)}</p>
      </div>
      <div class="card-actions">
        <button class="add-to-cart" onclick="addToCart('${product.id}', 1)">
          Agregar al carrito
        </button>
        <button class="view-detail-link" onclick="openProductDetail('${product.id}')">
          Ver más fotos y detalles
        </button>
      </div>
    `;

    productsGrid.appendChild(card);
  });

  catalogSubtitle.textContent = categoryLabels[category] || categoryLabels.todos;
}

// Abrir página de detalle estilo Amazon
function openProductDetail(productId) {
  const product = PRODUCTS_DATA.find((p) => p.id === productId);
  if (!product) return;

  currentOpenedProduct = product;

  // Rellenar textos
  document.getElementById('detailCategory').textContent = product.categoryLabel;
  document.getElementById('detailTitle').textContent = product.name;
  document.getElementById('detailStars').textContent = product.rating;
  document.getElementById('detailReviews').textContent = `(${product.reviews} valoraciones de clientes)`;
  document.getElementById('detailPrice').textContent = `$${product.price.toFixed(2)}`;
  document.getElementById('buyBoxPrice').textContent = `$${product.price.toFixed(2)}`;
  document.getElementById('detailDescription').textContent = product.description;
  document.getElementById('detailMaterials').textContent = product.materials;
  document.getElementById('detailQty').value = '1';

  // Rellenar lista de características
  const bulletsEl = document.getElementById('detailBullets');
  bulletsEl.innerHTML = '';
  product.bullets.forEach((text) => {
    const li = document.createElement('li');
    li.textContent = text;
    bulletsEl.appendChild(li);
  });

  // Construir galería de imágenes y miniaturas
  const mainImgEl = document.getElementById('detailMainImg');
  const thumbsContainer = document.getElementById('detailThumbnails');
  mainImgEl.src = product.images[0];
  mainImgEl.alt = product.name;
  thumbsContainer.innerHTML = '';

  product.images.forEach((imgUrl, index) => {
    const thumb = document.createElement('div');
    thumb.className = `thumb-item ${index === 0 ? 'active' : ''}`;
    thumb.innerHTML = `<img src="${imgUrl}" alt="Vista ${index + 1}" />`;

    const activateImage = () => {
      mainImgEl.src = imgUrl;
      document.querySelectorAll('.thumb-item').forEach((t) => t.classList.remove('active'));
      thumb.classList.add('active');
    };

    thumb.addEventListener('click', activateImage);
    thumb.addEventListener('mouseenter', activateImage);
    thumbsContainer.appendChild(thumb);
  });

  // Cambiar vista a detalle
  storeMainView.classList.add('hidden');
  productDetailView.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Volver al catálogo desde la página de producto
function closeProductDetail(scrollToCatalog = true) {
  productDetailView.classList.add('hidden');
  storeMainView.classList.remove('hidden');

  if (scrollToCatalog) {
    const catalogEl = document.getElementById('catalogo');
    if (catalogEl) catalogEl.scrollIntoView({ behavior: 'smooth' });
  }
}

document.getElementById('backToCatalogBtn').addEventListener('click', () => {
  closeProductDetail(true);
});

// Botones de la caja de compra en la vista de detalle
document.getElementById('detailAddToCartBtn').addEventListener('click', () => {
  if (!currentOpenedProduct) return;
  const qty = parseInt(document.getElementById('detailQty').value, 10) || 1;
  addToCart(currentOpenedProduct.id, qty);
});

document.getElementById('detailBuyNowBtn').addEventListener('click', () => {
  if (!currentOpenedProduct) return;
  const qty = parseInt(document.getElementById('detailQty').value, 10) || 1;
  addToCart(currentOpenedProduct.id, qty);
  cartDrawer.classList.add('open');
});

// Navegación desde la barra lateral
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.forEach((item) => item.classList.remove('active'));
    link.classList.add('active');

    const action = link.getAttribute('data-action');
    const selectedCategory = link.getAttribute('data-category');

    // Si estaba viendo un producto individual, vuelve a la vista principal
    if (!productDetailView.classList.contains('hidden')) {
      closeProductDetail(false);
    }

    if (action === 'home') {
      renderCatalog('todos');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (selectedCategory) {
      renderCatalog(selectedCategory);
    }
  });
});

// Botón rápido "Ver Arte Floral" en el Hero
const quickFloralBtn = document.querySelector('[data-quick-filter="flores"]');
if (quickFloralBtn) {
  quickFloralBtn.addEventListener('click', () => {
    renderCatalog('flores');
    navLinks.forEach((item) => {
      item.classList.toggle('active', item.getAttribute('data-category') === 'flores');
    });
  });
}

// =========================================================
// 3. CARRITO DE COMPRAS
// =========================================================
const cartDrawer = document.getElementById('cartDrawer');
const cartBtn = document.getElementById('cartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsList = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const cartTotalEl = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');

let cart = [];

cartBtn.addEventListener('click', () => cartDrawer.classList.add('open'));
closeCartBtn.addEventListener('click', () => cartDrawer.classList.remove('open'));

function addToCart(productId, quantity = 1) {
  const product = PRODUCTS_DATA.find((p) => p.id === productId);
  if (!product) return;

  for (let i = 0; i < quantity; i++) {
    cart.push({ name: product.name, price: product.price });
  }
  updateCartUI();
}

function updateCartUI() {
  cartCountEl.textContent = cart.length;
  cartItemsList.innerHTML = '';

  if (cart.length === 0) {
    cartItemsList.innerHTML = '<li class="empty-msg">Tu carrito está vacío.</li>';
    cartTotalEl.textContent = '0.00';
    return;
  }

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const li = document.createElement('li');
    li.innerHTML = `
      <span>${item.name} - $${item.price.toFixed(2)}</span>
      <button class="remove-item" onclick="removeFromCart(${index})">Eliminar</button>
    `;
    cartItemsList.appendChild(li);
  });

  cartTotalEl.textContent = total.toFixed(2);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) {
    alert('Agrega algún accesorio o arreglo floral antes de finalizar.');
    return;
  }
  alert(`¡Gracias por tu compra! Total procesado: $${cartTotalEl.textContent}`);
  cart = [];
  updateCartUI();
  cartDrawer.classList.remove('open');
});

// Inicializar catálogo al cargar la página
renderCatalog('todos');
