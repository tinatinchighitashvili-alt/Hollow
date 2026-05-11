/* =========================================================
   Hollow & Glow — shared header/footer renderer
   Loaded synchronously in <head>; each page calls
   mount.header('home') and mount.footer() via document.write
   so the chrome renders as part of the initial paint.
   ========================================================= */

const NAV_ITEMS = [
  { key: "home",    label: "Home",    href: "index.html" },
  { key: "shop",    label: "Shop",    href: "shop.html" },
  { key: "about",   label: "About",   href: "about.html" },
  { key: "faq",     label: "FAQ",     href: "faq.html" },
  { key: "contact", label: "Contact", href: "contact.html" }
];

function brandMarkSvg() {
  return `<svg class="mark" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="3" width="8" height="22" rx="2" stroke="currentColor" stroke-width="1.4"/>
    <line x1="10" y1="9"  x2="18" y2="9"  stroke="currentColor" stroke-width="1.4"/>
    <line x1="10" y1="15" x2="18" y2="15" stroke="currentColor" stroke-width="1.4"/>
    <line x1="10" y1="21" x2="18" y2="21" stroke="currentColor" stroke-width="1.4"/>
    <circle cx="14" cy="26" r="3" fill="currentColor" opacity="0.45"/>
  </svg>`;
}

function renderHeader(active) {
  const items = NAV_ITEMS.map(n => {
    const isActive = n.key === active ? "active" : "";
    return `<li><a class="${isActive}" href="${n.href}">${n.label}</a></li>`;
  }).join("");

  return `<header class="site-header">
    <div class="container nav">
      <a href="index.html" class="brand">${brandMarkSvg()} Hollow &amp; Glow</a>
      <ul class="nav-links">${items}</ul>
      <div class="nav-actions">
        <a href="account.html" class="icon-btn" aria-label="Account" title="Account">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>
          </svg>
        </a>
        <a href="cart.html" class="icon-btn" aria-label="Cart" title="Cart">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <path d="M6 7h14l-1.5 10.5a2 2 0 0 1-2 1.7H9.5a2 2 0 0 1-2-1.7L6 7Z"/>
            <path d="M9 7V5a3 3 0 0 1 6 0v2"/>
          </svg>
          <span class="cart-count" data-empty="true">0</span>
        </a>
        <button class="icon-btn mobile-toggle" aria-label="Menu" title="Menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
            <line x1="4" y1="7" x2="20" y2="7"/>
            <line x1="4" y1="12" x2="20" y2="12"/>
            <line x1="4" y1="17" x2="20" y2="17"/>
          </svg>
        </button>
      </div>
    </div>
  </header>`;
}

function renderFooter() {
  return `<footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="index.html" class="brand">${brandMarkSvg()} Hollow &amp; Glow</a>
          <p style="margin-top:14px; max-width: 320px;">
            Handcrafted bamboo lighting, made one stalk at a time by a small studio of artisans.
          </p>
          <div class="newsletter">
            <input type="email" placeholder="Your email for new drops" aria-label="Email"/>
            <button class="btn btn-primary btn-sm" onclick="toast('Subscribed — welcome to the studio.')">Join</button>
          </div>
        </div>
        <div>
          <h5>Shop</h5>
          <ul class="footer-list">
            <li><a href="shop.html?cat=Pendants">Pendants</a></li>
            <li><a href="shop.html?cat=Floor%20Lamps">Floor lamps</a></li>
            <li><a href="shop.html?cat=Table%20Lamps">Table lamps</a></li>
            <li><a href="shop.html?cat=Wall%20Lights">Wall lights</a></li>
          </ul>
        </div>
        <div>
          <h5>Studio</h5>
          <ul class="footer-list">
            <li><a href="about.html">Our story</a></li>
            <li><a href="about.html#artisans">Artisans</a></li>
            <li><a href="about.html#materials">Materials</a></li>
            <li><a href="contact.html">Contact</a></li>
          </ul>
        </div>
        <div>
          <h5>Help</h5>
          <ul class="footer-list">
            <li><a href="faq.html#shipping">Shipping</a></li>
            <li><a href="faq.html#care">Care guide</a></li>
            <li><a href="faq.html#returns">Returns</a></li>
            <li><a href="account.html">Order status</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; <span data-year></span> Hollow &amp; Glow Studio. Made with bamboo and patience.</span>
        <span>Privacy &middot; Terms &middot; Accessibility</span>
      </div>
    </div>
  </footer>`;
}

const mount = {
  header(active) { document.write(renderHeader(active)); },
  footer() { document.write(renderFooter()); }
};
