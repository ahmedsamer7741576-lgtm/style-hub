/* =========================================================
   STYLE HUB — Shared code (loaded on every page)
   Depends on: products.js
   ========================================================= */

/* ---------- Constants ---------- */
const CART_STORAGE_KEY = "styleHubCart";
const FREE_SHIPPING_THRESHOLD = 2000; // EGP
const SHIPPING_FEE = 60; // EGP
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PLACEHOLDER_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800">
       <rect width="600" height="800" fill="#e9e6df"/>
       <text x="300" y="410" font-family="Georgia, serif" font-size="42"
             letter-spacing="8" text-anchor="middle" fill="#b8a58a">STYLE HUB</text>
     </svg>`
  );

/* ---------- Formatting helpers ---------- */
function formatPrice(amount) {
  return `EGP ${amount.toLocaleString("en-US")}`;
}

function getProductById(id) {
  return products.find((product) => product.id === Number(id));
}

/* Used by <img onerror="handleImageError(this)"> to avoid broken images */
function handleImageError(imgElement) {
  imgElement.onerror = null;
  imgElement.src = PLACEHOLDER_IMAGE;
}

/* ---------- Cart (LocalStorage) ----------
   Cart item shape: { id, size, color, quantity }              */
function getCart() {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.warn("Cart could not be saved:", error);
  }
  updateCartBadge();
}

function addToCart(productId, size, color, quantity = 1) {
  const cart = getCart();
  const existing = cart.find(
    (item) => item.id === productId && item.size === size && item.color === color
  );

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ id: productId, size, color, quantity });
  }
  saveCart(cart);
}

function removeFromCart(productId, size, color) {
  const cart = getCart().filter(
    (item) => !(item.id === productId && item.size === size && item.color === color)
  );
  saveCart(cart);
}

function updateCartQuantity(productId, size, color, newQuantity) {
  if (newQuantity < 1) {
    removeFromCart(productId, size, color);
    return;
  }
  const cart = getCart();
  const item = cart.find(
    (entry) => entry.id === productId && entry.size === size && entry.color === color
  );
  if (item) {
    item.quantity = newQuantity;
    saveCart(cart);
  }
}

function clearCart() {
  saveCart([]);
}

function getCartCount() {
  return getCart().reduce((total, item) => total + item.quantity, 0);
}

function getCartSubtotal() {
  return getCart().reduce((total, item) => {
    const product = getProductById(item.id);
    return product ? total + product.price * item.quantity : total;
  }, 0);
}

function calculateShipping(subtotal) {
  if (subtotal === 0) return 0;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
}

function updateCartBadge() {
  const badge = document.getElementById("cart-count");
  if (!badge) return;
  const count = getCartCount();
  badge.textContent = count;
  badge.hidden = count === 0;
}

/* ---------- Toast notification ---------- */
let toastTimer;
function showToast(message) {
  let toast = document.getElementById("toast-message");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast-message";
    toast.className = "toast-message";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

/* ---------- Reusable product card ---------- */
function createSwatches(product) {
  const colorNames = product.colors.map((color) => color.name).join(", ");
  const dots = product.colors
    .slice(0, 4)
    .map((color) => `<li class="swatch" style="--swatch:${color.hex}" title="${color.name}"></li>`)
    .join("");
  return `<ul class="swatches" aria-label="Available colors: ${colorNames}">${dots}</ul>`;
}

function createProductCard(product, columnClasses = "col-6 col-lg-3") {
  let badge = "";
  if (product.newArrival) badge = '<span class="product-card__badge">New</span>';
  else if (product.bestSeller) badge = '<span class="product-card__badge">Best Seller</span>';

  return `
    <div class="${columnClasses}">
      <article class="product-card">
        <a class="product-card__media" href="product.html?id=${product.id}"
           aria-label="View ${product.name}">
          <img src="${product.image}" alt="${product.name}" loading="lazy"
               onerror="handleImageError(this)">
          ${badge}
          <span class="product-card__quick">View Details</span>
        </a>
        <div class="product-card__body">
          <p class="product-card__category">${product.category}</p>
          <h3 class="product-card__title">
            <a href="product.html?id=${product.id}">${product.name}</a>
          </h3>
          ${createSwatches(product)}
          <p class="product-card__price">${formatPrice(product.price)}</p>
        </div>
      </article>
    </div>`;
}

function renderProductGrid(containerId, productList) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = productList.map((product) => createProductCard(product)).join("");
}

/* ---------- Shared layout: header + search + footer ---------- */
function renderHeader() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const activePage = header.dataset.active;
  const links = [
    { key: "home", label: "Home", href: "index.html" },
    { key: "shop", label: "Shop", href: "shop.html" },
    { key: "about", label: "About", href: "about.html" },
    { key: "contact", label: "Contact", href: "contact.html" },
  ];

  const linksHtml = links
    .map((link) => {
      const isActive = link.key === activePage;
      return `<li class="nav-item">
        <a class="nav-link${isActive ? " active" : ""}" href="${link.href}"
           ${isActive ? 'aria-current="page"' : ""}>${link.label}</a>
      </li>`;
    })
    .join("");

  header.innerHTML = `
    <nav class="navbar navbar-expand-lg site-nav fixed-top" aria-label="Main navigation">
      <div class="container">
        <a class="navbar-brand" href="index.html" aria-label="STYLE HUB home">STYLE<span>HUB</span></a>

        <div class="collapse navbar-collapse" id="navMenu">
          <ul class="navbar-nav">${linksHtml}</ul>
        </div>

        <div class="site-nav__actions">
          <button type="button" class="nav-icon" id="search-toggle" aria-label="Open search"
                  aria-expanded="false" aria-controls="search-panel">
            <i class="bi bi-search"></i>
          </button>
          <a href="cart.html" class="nav-icon" aria-label="Shopping cart">
            <i class="bi bi-bag"></i>
            <span id="cart-count" class="cart-badge" hidden>0</span>
          </a>
          <button class="navbar-toggler nav-icon" type="button" data-bs-toggle="collapse"
                  data-bs-target="#navMenu" aria-controls="navMenu"
                  aria-expanded="false" aria-label="Toggle navigation">
            <i class="bi bi-list fs-2"></i>
          </button>
        </div>
      </div>
    </nav>

    <div class="search-panel" id="search-panel">
      <div class="container search-panel__inner">
        <form class="search-panel__form" action="shop.html" method="get" role="search">
          <i class="bi bi-search" aria-hidden="true"></i>
          <label for="site-search-input" class="visually-hidden">Search products</label>
          <input id="site-search-input" type="search" name="search" autocomplete="off"
                 placeholder="Search for t-shirts, hoodies, jackets…">
          <button type="submit" class="search-panel__submit">Search</button>
          <button type="button" class="search-panel__close" id="search-close"
                  aria-label="Close search"><i class="bi bi-x-lg"></i></button>
        </form>
        <p class="search-panel__popular">
          Popular:
          <a href="shop.html?category=T-Shirts">T-Shirts</a>
          <a href="shop.html?category=Hoodies">Hoodies</a>
          <a href="shop.html?category=Jackets">Jackets</a>
        </p>
      </div>
    </div>`;
}

/* Search panel: open/close behaviour. Submitting goes to shop.html?search=term */
function initSearch() {
  const toggle = document.getElementById("search-toggle");
  const panel = document.getElementById("search-panel");
  const closeButton = document.getElementById("search-close");
  const input = document.getElementById("site-search-input");
  if (!toggle || !panel || !input) return;

  function setOpen(isOpen, returnFocus = false) {
    panel.classList.toggle("is-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close search" : "Open search");
    if (isOpen) input.focus();
    else if (returnFocus) toggle.focus();
  }

  toggle.addEventListener("click", () => setOpen(!panel.classList.contains("is-open")));
  closeButton.addEventListener("click", () => setOpen(false, true));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && panel.classList.contains("is-open")) setOpen(false, true);
  });

  document.addEventListener("click", (event) => {
    const clickedInside = panel.contains(event.target) || toggle.contains(event.target);
    if (!clickedInside && panel.classList.contains("is-open")) setOpen(false);
  });
}

function renderFooter() {
  const footer = document.getElementById("site-footer");
  if (!footer) return;

  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="container">
      <div class="row gy-5">
        <div class="col-lg-4">
          <a class="footer-brand" href="index.html">STYLE<span>HUB</span></a>
          <p class="footer-about">
            Define Your Style. Modern essentials designed for young adults who care
            about quality fabrics, clean cuts and everyday confidence.
          </p>
          <div class="footer-social">
            <a href="#" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
            <a href="#" aria-label="Facebook"><i class="bi bi-facebook"></i></a>
            <a href="#" aria-label="TikTok"><i class="bi bi-tiktok"></i></a>
            <a href="#" aria-label="Pinterest"><i class="bi bi-pinterest"></i></a>
          </div>
        </div>

        <div class="col-6 col-md-4 col-lg-2 offset-lg-1">
          <h3>Shop</h3>
          <ul>
            <li><a href="shop.html">All Products</a></li>
            <li><a href="shop.html?category=T-Shirts">T-Shirts</a></li>
            <li><a href="shop.html?category=Hoodies">Hoodies</a></li>
            <li><a href="shop.html?category=Pants">Pants</a></li>
            <li><a href="shop.html?category=Jackets">Jackets</a></li>
            <li><a href="shop.html?category=Accessories">Accessories</a></li>
          </ul>
        </div>

        <div class="col-6 col-md-4 col-lg-2">
          <h3>Company</h3>
          <ul>
            <li><a href="about.html">About Us</a></li>
            <li><a href="contact.html">Contact</a></li>
            <li><a href="cart.html">Shopping Cart</a></li>
            <li><a href="checkout.html">Checkout</a></li>
          </ul>
        </div>

        <div class="col-12 col-md-4 col-lg-3">
          <h3>Customer Care</h3>
          <ul class="footer-contact">
            <li><i class="bi bi-geo-alt"></i><span>Cairo, Egypt</span></li>
            <li><i class="bi bi-envelope"></i><span>hello@stylehub-demo.com</span></li>
            <li><i class="bi bi-clock"></i><span>Sat – Thu, 10 AM – 8 PM</span></li>
            <li><i class="bi bi-truck"></i><span>Free shipping over EGP 2,000</span></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>&copy; ${new Date().getFullYear()} STYLE HUB. A fictional brand created for portfolio purposes.</span>
        <span class="footer-payments">
          <span><i class="bi bi-cash-coin"></i>Cash on Delivery</span>
          <span><i class="bi bi-credit-card"></i>Demo Payment</span>
        </span>
      </div>
    </div>`;
}

/* ---------- Newsletter form (homepage) ---------- */
function initNewsletter() {
  const form = document.getElementById("newsletter-form");
  if (!form) return;

  const input = document.getElementById("newsletter-email");
  const feedback = document.getElementById("newsletter-feedback");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = input.value.trim();

    if (!EMAIL_REGEX.test(email)) {
      feedback.textContent = "Please enter a valid email address.";
      feedback.className = "form-feedback is-error";
      input.focus();
      return;
    }

    feedback.textContent = "Thank you for subscribing! (Demo only — nothing was saved.)";
    feedback.className = "form-feedback is-success";
    form.reset();
  });
}

/* ---------- Homepage sections ---------- */
function initHomepage() {
  if (!document.getElementById("new-arrivals")) return;

  const newArrivals = products.filter((product) => product.newArrival).slice(0, 4);
  const newArrivalIds = newArrivals.map((product) => product.id);

  /* Best sellers: avoid repeating products already shown in New Arrivals */
  const bestSellerPool = products.filter((product) => product.bestSeller);
  const uniqueBestSellers = bestSellerPool.filter((product) => !newArrivalIds.includes(product.id));
  const bestSellers = [...uniqueBestSellers, ...bestSellerPool].slice(0, 4);

  renderProductGrid("new-arrivals", newArrivals);
  renderProductGrid("best-sellers", bestSellers);
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
  updateCartBadge();
  initSearch();
  initNewsletter();
  initHomepage();
});