// ─── Cart State ────────────────────────────────────────────────────────────────
let cart = JSON.parse(localStorage.getItem('ecom_cart') || '[]');
let cartOpen = false;

function saveCart() {
  localStorage.setItem('ecom_cart', JSON.stringify(cart));
  updateCartCount();
  if (cartOpen) renderCartDrawer();
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('#cart-count').forEach(el => {
    const showing = el.style.display === 'flex';
    el.textContent = count;
    if (count > 0) {
      el.style.display = 'flex';
      if (!showing && typeof anime !== 'undefined') {
        anime({ targets: el, scale: [1.6, 1], duration: 400, easing: 'spring(1,80,10,0)' });
      }
    } else {
      el.style.display = 'none';
    }
  });
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  saveCart();

  // Animate the add-to-cart button with a quick pulse
  const btn = document.getElementById('add-' + productId) || document.getElementById('btn-add-detail');
  if (btn && typeof anime !== 'undefined') {
    anime({
      targets: btn,
      scale: [1, 0.88, 1],
      duration: 360,
      easing: 'easeInOutQuad'
    });
  }

  openCartDrawer();
}

// ─── Cart Drawer ───────────────────────────────────────────────────────────────
function openCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-overlay');
  if (!drawer) return;

  renderCartDrawer();
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  cartOpen = true;

  if (typeof anime !== 'undefined') {
    anime({
      targets: drawer,
      translateX: ['100%', '0%'],
      duration: 420,
      easing: 'cubicBezier(0.25, 0.46, 0.45, 0.94)'
    });
  } else {
    drawer.style.transform = 'translateX(0)';
  }
}

function closeCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-overlay');
  if (!drawer) return;
  cartOpen = false;

  if (typeof anime !== 'undefined') {
    anime({
      targets: drawer,
      translateX: ['0%', '100%'],
      duration: 360,
      easing: 'cubicBezier(0.55, 0, 1, 0.45)',
      complete: () => {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  } else {
    drawer.style.transform = 'translateX(100%)';
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function renderCartDrawer() {
  const wrap = document.getElementById('cart-items-wrap');
  const footer = document.getElementById('cart-drawer-footer');
  const totalEl = document.getElementById('cart-total');
  if (!wrap) return;

  if (cart.length === 0) {
    wrap.innerHTML = `
      <div class="cart-empty">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 01-8 0"/>
        </svg>
        <p>Your cart is empty</p>
        <a href="products.html">Browse products</a>
      </div>
    `;
    if (footer) footer.style.display = 'none';
    return;
  }

  let total = 0;
  wrap.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return '';
    const lineTotal = product.price * item.qty;
    total += lineTotal;
    return `
      <div class="cart-item" id="ci-${product.id}">
        <div class="cart-item-img">
          <img src="${product.image}" alt="${product.name}" />
        </div>
        <div class="cart-item-info">
          <div class="cart-item-name">${product.name}</div>
          <div class="cart-item-price">&#8377;${product.price.toLocaleString('en-IN')}</div>
        </div>
        <div class="cart-item-actions">
          <button class="qty-btn" onclick="changeQty(${product.id}, -1)">&#8722;</button>
          <span class="qty-val" id="qty-${product.id}">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${product.id}, 1)">&#43;</button>
          <button class="cart-item-remove" onclick="removeFromCart(${product.id})" aria-label="Remove">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      </div>
    `;
  }).join('');

  if (footer) {
    footer.style.display = 'block';
    if (totalEl) totalEl.innerHTML = '&#8377;' + total.toLocaleString('en-IN');
  }

  // Stagger animate items appearing — anime.js stagger
  if (typeof anime !== 'undefined') {
    anime({
      targets: '.cart-item',
      opacity: [0, 1],
      translateX: [24, 0],
      delay: anime.stagger(70),
      duration: 350,
      easing: 'easeOutQuad'
    });
  }
}

function changeQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  saveCart();
  // Animate qty value
  const qtyEl = document.getElementById('qty-' + productId);
  if (qtyEl && typeof anime !== 'undefined') {
    anime({ targets: qtyEl, scale: [1.4, 1], duration: 250, easing: 'spring(1,90,12,0)' });
  }
}

function removeFromCart(productId) {
  const itemEl = document.getElementById('ci-' + productId);
  if (itemEl && typeof anime !== 'undefined') {
    anime({
      targets: itemEl,
      opacity: [1, 0],
      translateX: [0, 40],
      duration: 280,
      easing: 'easeInQuad',
      complete: () => {
        cart = cart.filter(i => i.id !== productId);
        saveCart();
        renderCartDrawer();
      }
    });
  } else {
    cart = cart.filter(i => i.id !== productId);
    saveCart();
    renderCartDrawer();
  }
}

// ─── Product Card HTML ─────────────────────────────────────────────────────────
function buildProductCard(product) {
  return `
    <div class="product-card" id="product-${product.id}">
      <a href="detail.html?id=${product.id}" class="card-image-link">
        <div class="card-image">
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
        </div>
      </a>
      <div class="card-body">
        <span class="card-category">${product.category}</span>
        <h3 class="card-name">
          <a href="detail.html?id=${product.id}">${product.name}</a>
        </h3>
        <p class="card-desc">${product.description.slice(0, 72)}...</p>
        <div class="card-footer">
          <span class="card-price">&#8377;${product.price.toLocaleString('en-IN')}</span>
          <button class="btn-add-cart" id="add-${product.id}" onclick="addToCart(${product.id})">Add to cart</button>
        </div>
      </div>
    </div>
  `;
}

// ─── Animate product cards with anime.js stagger ──────────────────────────────
function animateCards(selector) {
  if (typeof anime === 'undefined') return;
  anime({
    targets: selector,
    opacity: [0, 1],
    translateY: [28, 0],
    delay: anime.stagger(70, { start: 60 }),
    duration: 450,
    easing: 'easeOutQuad'
  });
}

// ══════════════════════════════════════════════════════════════════════════════
// HOMEPAGE
// ══════════════════════════════════════════════════════════════════════════════
function initHomepage() {
  const grid = document.getElementById('categories-grid');
  if (!grid) return;

  const categories = [
    { name: 'Electronics', desc: 'Headphones, Watches, Speakers and more', image: 'images/headphones.jpg' },
    { name: 'Clothing', desc: 'Tees, Jackets, Sneakers and more', image: 'images/denim-jacket.jpg' },
    { name: 'Accessories', desc: 'Wallets, Bags, Sunglasses and more', image: 'images/backpack.jpg' }
  ];

  grid.innerHTML = categories.map(cat => `
    <a href="products.html?category=${encodeURIComponent(cat.name)}" class="category-card" id="cat-${cat.name}">
      <div class="cat-image"><img src="${cat.image}" alt="${cat.name}" /></div>
      <div class="cat-body">
        <h3 class="cat-name">${cat.name}</h3>
        <p class="cat-desc">${cat.desc}</p>
        <span class="cat-count">${products.filter(p => p.category === cat.name).length} products</span>
      </div>
    </a>
  `).join('');

  // Animate hero content + category cards
  if (typeof anime !== 'undefined') {
    anime({
      targets: '.hero-content > *',
      opacity: [0, 1],
      translateY: [30, 0],
      delay: anime.stagger(100, { start: 100 }),
      duration: 600,
      easing: 'easeOutQuad'
    });
    anime({
      targets: '.category-card',
      opacity: [0, 1],
      translateY: [40, 0],
      delay: anime.stagger(120, { start: 400 }),
      duration: 500,
      easing: 'easeOutQuad'
    });
  }
}

// ══════════════════════════════════════════════════════════════════════════════
// PRODUCTS PAGE
// ══════════════════════════════════════════════════════════════════════════════
let currentCategory = 'All';
let currentMaxPrice = 4000;

function initProductsPage() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  const params = new URLSearchParams(window.location.search);
  const urlCat = params.get('category') || 'All';
  setCategory(urlCat, false);

  const slider = document.getElementById('price-slider');
  const priceVal = document.getElementById('price-val');

  slider.addEventListener('input', () => {
    currentMaxPrice = parseInt(slider.value);
    priceVal.innerHTML = '&#8377;' + currentMaxPrice.toLocaleString('en-IN');
    renderProducts();
  });

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => setCategory(btn.dataset.cat, true));
  });
  document.querySelectorAll('input[name="cat"]').forEach(radio => {
    radio.addEventListener('change', () => setCategory(radio.value, true));
  });
  document.getElementById('btn-reset').addEventListener('click', resetFilters);
  renderProducts();
}

function setCategory(cat, updateURL) {
  currentCategory = cat;
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.cat === cat));
  const radio = document.getElementById('radio-' + cat);
  if (radio) radio.checked = true;
  const titleEl = document.getElementById('page-category-title');
  const subEl = document.getElementById('page-category-sub');
  if (titleEl) titleEl.textContent = cat === 'All' ? 'All Products' : cat;
  if (subEl) subEl.textContent = cat === 'All' ? 'Showing all available items' : 'Browsing ' + cat + ' collection';
  if (updateURL) {
    const url = new URL(window.location.href);
    cat === 'All' ? url.searchParams.delete('category') : url.searchParams.set('category', cat);
    history.replaceState(null, '', url.toString());
  }
  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById('products-grid');
  const emptyState = document.getElementById('empty-state');
  const resultsCount = document.getElementById('results-count');
  if (!grid) return;

  const filtered = products.filter(p => {
    return (currentCategory === 'All' || p.category === currentCategory) && p.price <= currentMaxPrice;
  });

  if (resultsCount) resultsCount.textContent = filtered.length + ' product' + (filtered.length !== 1 ? 's' : '') + ' found';

  if (filtered.length === 0) {
    grid.innerHTML = '';
    if (emptyState) emptyState.style.display = 'flex';
    return;
  }
  if (emptyState) emptyState.style.display = 'none';
  grid.innerHTML = filtered.map(buildProductCard).join('');

  // Use anime.js stagger for product cards
  if (typeof anime !== 'undefined') {
    animateCards('#products-grid .product-card');
  } else {
    grid.querySelectorAll('.product-card').forEach((card, i) => {
      card.style.animationDelay = i * 50 + 'ms';
      card.classList.add('card-animate-in');
    });
  }
}

function resetFilters() {
  currentCategory = 'All';
  currentMaxPrice = 4000;
  const slider = document.getElementById('price-slider');
  const priceVal = document.getElementById('price-val');
  if (slider) slider.value = 4000;
  if (priceVal) priceVal.innerHTML = '&#8377;4,000';
  setCategory('All', true);
}

function toggleSidebar() {
  const sidebar = document.getElementById('filter-sidebar');
  if (sidebar) sidebar.classList.toggle('sidebar-open');
}

// ══════════════════════════════════════════════════════════════════════════════
// DETAIL PAGE
// ══════════════════════════════════════════════════════════════════════════════
function initDetailPage() {
  const main = document.getElementById('detail-main');
  const loading = document.getElementById('detail-loading');
  if (!main) return;

  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  const product = products.find(p => p.id === id);
  if (loading) loading.style.display = 'none';

  if (!product) {
    main.innerHTML = '<div class="empty-state"><p>Product not found.</p><a href="products.html" class="btn-primary">Back to Products</a></div>';
    return;
  }

  document.title = product.name + ' — E-com';
  const breadCat = document.getElementById('bread-cat');
  const breadName = document.getElementById('bread-name');
  if (breadCat) { breadCat.textContent = product.category; breadCat.href = 'products.html?category=' + encodeURIComponent(product.category); }
  if (breadName) breadName.textContent = product.name;

  main.innerHTML = `
    <div class="detail-container">
      <div class="detail-image-wrap">
        <img src="${product.image}" alt="${product.name}" />
      </div>
      <div class="detail-info">
        <span class="card-category">${product.category}</span>
        <h1 class="detail-name">${product.name}</h1>
        <div class="detail-stars">
          <span class="stars">&#9733;&#9733;&#9733;&#9733;&#9734;</span>
          <span class="detail-rating">4.5 / 5.0 &nbsp;&bull;&nbsp; 128 reviews</span>
        </div>
        <p class="detail-price">&#8377;${product.price.toLocaleString('en-IN')}</p>
        <p class="detail-desc">${product.description}</p>
        <div class="detail-actions">
          <button class="btn-primary btn-buy" id="btn-add-detail" onclick="addToCart(${product.id})">Add to Cart</button>
          <a href="products.html?category=${encodeURIComponent(product.category)}" class="btn-secondary">More ${product.category}</a>
        </div>
        <div class="detail-badges">
          <span class="badge">Free Delivery</span>
          <span class="badge">30-day Return</span>
          <span class="badge">Secure Payment</span>
        </div>
      </div>
    </div>
  `;

  // Animate detail page content
  if (typeof anime !== 'undefined') {
    anime({
      targets: '.detail-info > *',
      opacity: [0, 1],
      translateY: [20, 0],
      delay: anime.stagger(80, { start: 200 }),
      duration: 500,
      easing: 'easeOutQuad'
    });
    anime({
      targets: '.detail-image-wrap',
      opacity: [0, 1],
      scale: [0.97, 1],
      duration: 600,
      easing: 'easeOutQuad'
    });
  }

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);
  const relSection = document.getElementById('related-section');
  const relGrid = document.getElementById('related-grid');
  if (related.length > 0 && relGrid && relSection) {
    relSection.style.display = 'block';
    relGrid.innerHTML = related.map(buildProductCard).join('');
    if (typeof anime !== 'undefined') animateCards('#related-grid .product-card');
  }
}

// ─── Router ────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();

  // Wire up cart drawer open/close
  const cartBtn = document.getElementById('nav-cart-btn');
  const closeBtn = document.getElementById('cart-close-btn');
  const overlay = document.getElementById('cart-overlay');
  if (cartBtn) cartBtn.addEventListener('click', openCartDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeCartDrawer);
  if (overlay) overlay.addEventListener('click', closeCartDrawer);

  // Keyboard close
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && cartOpen) closeCartDrawer(); });

  const path = window.location.pathname;
  if (path.includes('index') || path.endsWith('/') || path.endsWith('ecommerce') || path.endsWith('ecommerce/')) {
    initHomepage();
  } else if (path.includes('products')) {
    initProductsPage();
  } else if (path.includes('detail')) {
    initDetailPage();
  }
});
