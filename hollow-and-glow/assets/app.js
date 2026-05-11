/* =========================================================
   Hollow & Glow — shared app logic
   - Product catalog
   - SVG product illustrations
   - Cart (localStorage)
   - Demo auth + order history
   - UI helpers (toast, mobile nav, year stamp)
   ========================================================= */

// ---------- Product catalog ----------
const PRODUCTS = [
  {
    id: "reed-pendant",
    name: "Reed Pendant",
    category: "Pendants",
    price: 189,
    type: "pendant",
    short: "A single bamboo column suspended from a slim brass cord — quiet, sculptural, and warm.",
    desc: "The Reed Pendant is hand-cut from a single 60 cm section of moso bamboo, then split, sanded, and oiled by hand. Each piece carries the natural variation of the stalk — knots, grain, and color shifts that make every lamp one-of-a-kind. Wired with a textile cord and a warm 2700 K bulb.",
    materials: "Moso bamboo, brass, organic cotton cord",
    dimensions: "Ø 14 cm × 60 cm",
    bulb: "E27 · 8W LED · 2700 K (included)",
    leadTime: "Ships in 2–3 weeks",
    variants: ["Natural", "Smoked", "Bleached"],
    badges: ["Bestseller"]
  },
  {
    id: "solstice-floor",
    name: "Solstice Floor Lamp",
    category: "Floor Lamps",
    price: 349,
    type: "floor",
    short: "A tall, basket-woven shade rests on a slim bamboo trunk — a quiet companion in any reading corner.",
    desc: "Built around a kiln-dried bamboo trunk and crowned with an open-weave shade, the Solstice throws a soft directional glow upward and downward. The shade is woven over three days by one of our partner artisans in Hue.",
    materials: "Moso bamboo, woven rattan, iron base",
    dimensions: "Ø 38 cm × 150 cm",
    bulb: "E27 · 12W LED · 2700 K (included)",
    leadTime: "Ships in 3–4 weeks",
    variants: ["Natural", "Smoked"],
    badges: []
  },
  {
    id: "nikko-table",
    name: "Nikko Table Lamp",
    category: "Table Lamps",
    price: 129,
    type: "table",
    short: "Petite table lamp with a hand-knotted bamboo shade — perfect for bedside or console.",
    desc: "Nikko brings the warmth of bamboo to a small footprint. The shade is hand-knotted from thin bamboo strips and lined with a translucent rice paper, diffusing the light into a buttery glow.",
    materials: "Bamboo, rice paper, cast iron base",
    dimensions: "Ø 22 cm × 38 cm",
    bulb: "E14 · 6W LED · 2700 K (included)",
    leadTime: "Ships in 1–2 weeks",
    variants: ["Natural", "Smoked", "Ebonized"],
    badges: []
  },
  {
    id: "bamboo-sconce",
    name: "Bamboo Sconce (Pair)",
    category: "Wall Lights",
    price: 159,
    type: "wall",
    short: "Half-cylinder wall sconces in matched grain — sold as a hand-paired set.",
    desc: "Mounted, hardwired, or plug-in. Each sconce is cut from a single bamboo stalk so the grain runs continuously across the pair. Casts a soft uplight ideal for hallways and bedside reading.",
    materials: "Bamboo, brass mount, hardwire-ready",
    dimensions: "12 cm × 28 cm × 10 cm (each)",
    bulb: "E14 · 5W LED · 2700 K (included)",
    leadTime: "Ships in 2 weeks",
    variants: ["Hardwired", "Plug-in"],
    badges: ["Pair"]
  },
  {
    id: "lantern-trio",
    name: "Hanging Lantern Trio",
    category: "Pendants",
    price: 249,
    type: "pendant",
    short: "Three woven bamboo lanterns at staggered heights — a constellation over a dining table.",
    desc: "A graduated set of three woven bamboo lanterns, designed to be hung at varied heights for a layered, lantern-lit effect. Each lantern has its own canopy and adjustable cord (up to 180 cm).",
    materials: "Woven bamboo, brass canopy, textile cord",
    dimensions: "Lanterns Ø 22/28/34 cm",
    bulb: "3 × E27 · 6W LED · 2700 K (included)",
    leadTime: "Ships in 3–4 weeks",
    variants: ["Natural"],
    badges: ["New"]
  },
  {
    id: "forest-floor",
    name: "Forest Floor Lamp",
    category: "Floor Lamps",
    price: 389,
    type: "floor",
    short: "A grove of bamboo stalks bound together — a sculptural floor lamp that looks alive.",
    desc: "Five lengths of bamboo of varying thickness, bound at the base and topped with a soft linen-wrapped diffuser. Casts dappled light through the gaps in the stalks.",
    materials: "Moso bamboo, linen, blackened steel base",
    dimensions: "Ø 32 cm × 162 cm",
    bulb: "E27 · 10W LED · 2700 K (included)",
    leadTime: "Ships in 4 weeks",
    variants: ["Natural", "Smoked"],
    badges: []
  },
  {
    id: "bedside-glow",
    name: "Bedside Glow",
    category: "Table Lamps",
    price: 99,
    type: "table",
    short: "Compact bedside lamp with a soft, contained glow — quiet enough not to wake a sleeping partner.",
    desc: "A single short bamboo column with an internal warm LED. No exposed bulb, no glare — just a soft contained glow that comes up through the bamboo grain. Touch-dimmable in three settings.",
    materials: "Moso bamboo, integrated LED",
    dimensions: "Ø 10 cm × 22 cm",
    bulb: "Integrated · 4W LED · 2700 K · 3-step dim",
    leadTime: "Ships in 1 week",
    variants: ["Natural", "Smoked", "Bleached"],
    badges: ["Bestseller"]
  },
  {
    id: "atrium-chandelier",
    name: "Atrium Chandelier",
    category: "Pendants",
    price: 549,
    type: "pendant",
    short: "Our largest piece — a hand-woven bamboo orb for entryways and double-height spaces.",
    desc: "The Atrium is woven from over 200 individual bamboo splits around an internal steel frame. It throws complex shadow patterns across walls and ceilings — best appreciated in a tall space with a single warm bulb.",
    materials: "Woven bamboo, steel frame, brass canopy",
    dimensions: "Ø 72 cm × 64 cm",
    bulb: "E27 · 12W LED · 2700 K (included)",
    leadTime: "Ships in 5–6 weeks",
    variants: ["Natural", "Smoked"],
    badges: ["Statement"]
  }
];

// ---------- SVG illustrations ----------
// Each returns an SVG string. Bamboo color via CSS var fallback.
function svgPendant(opts = {}) {
  const glow = opts.glow !== false;
  return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="bamboo-${opts.id||'p'}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#A98660"/>
        <stop offset="0.5" stop-color="#C8A37A"/>
        <stop offset="1" stop-color="#8B6F47"/>
      </linearGradient>
      <radialGradient id="glow-${opts.id||'p'}" cx="0.5" cy="0.55" r="0.4">
        <stop offset="0" stop-color="#FFE3A8" stop-opacity="0.85"/>
        <stop offset="1" stop-color="#FFE3A8" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="400" height="400" fill="#F3EBDC"/>
    ${glow ? `<ellipse cx="200" cy="230" rx="170" ry="130" fill="url(#glow-${opts.id||'p'})"/>` : ''}
    <!-- cord -->
    <line x1="200" y1="0" x2="200" y2="120" stroke="#8B6F47" stroke-width="1.5"/>
    <!-- canopy -->
    <rect x="190" y="0" width="20" height="10" fill="#8B6F47"/>
    <!-- lamp body: bamboo column -->
    <rect x="170" y="120" width="60" height="180" fill="url(#bamboo-${opts.id||'p'})" rx="3"/>
    <!-- bamboo segments -->
    <line x1="170" y1="160" x2="230" y2="160" stroke="#5C4827" stroke-width="1.5"/>
    <line x1="170" y1="210" x2="230" y2="210" stroke="#5C4827" stroke-width="1.5"/>
    <line x1="170" y1="260" x2="230" y2="260" stroke="#5C4827" stroke-width="1.5"/>
    <!-- grain lines -->
    <line x1="180" y1="130" x2="180" y2="295" stroke="#5C4827" stroke-width="0.5" opacity="0.4"/>
    <line x1="195" y1="130" x2="195" y2="295" stroke="#5C4827" stroke-width="0.5" opacity="0.4"/>
    <line x1="210" y1="130" x2="210" y2="295" stroke="#5C4827" stroke-width="0.5" opacity="0.4"/>
    <line x1="220" y1="130" x2="220" y2="295" stroke="#5C4827" stroke-width="0.5" opacity="0.4"/>
    <!-- bulb glow at bottom -->
    <ellipse cx="200" cy="305" rx="22" ry="8" fill="#FFE3A8" opacity="0.9"/>
  </svg>`;
}

function svgFloor(opts = {}) {
  const glow = opts.glow !== false;
  return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="bamboo-${opts.id||'f'}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#A98660"/>
        <stop offset="0.5" stop-color="#C8A37A"/>
        <stop offset="1" stop-color="#8B6F47"/>
      </linearGradient>
      <radialGradient id="glow-${opts.id||'f'}" cx="0.5" cy="0.25" r="0.35">
        <stop offset="0" stop-color="#FFE3A8" stop-opacity="0.85"/>
        <stop offset="1" stop-color="#FFE3A8" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="400" height="400" fill="#F3EBDC"/>
    ${glow ? `<ellipse cx="200" cy="100" rx="140" ry="120" fill="url(#glow-${opts.id||'f'})"/>` : ''}
    <!-- shade (basket woven) -->
    <path d="M 145 50 L 255 50 L 270 150 L 130 150 Z" fill="url(#bamboo-${opts.id||'f'})" opacity="0.9"/>
    <!-- weave pattern -->
    <line x1="145" y1="50" x2="270" y2="150" stroke="#5C4827" stroke-width="0.5" opacity="0.5"/>
    <line x1="255" y1="50" x2="130" y2="150" stroke="#5C4827" stroke-width="0.5" opacity="0.5"/>
    <line x1="155" y1="50" x2="265" y2="150" stroke="#5C4827" stroke-width="0.4" opacity="0.5"/>
    <line x1="245" y1="50" x2="135" y2="150" stroke="#5C4827" stroke-width="0.4" opacity="0.5"/>
    <line x1="170" y1="50" x2="260" y2="150" stroke="#5C4827" stroke-width="0.4" opacity="0.5"/>
    <line x1="230" y1="50" x2="140" y2="150" stroke="#5C4827" stroke-width="0.4" opacity="0.5"/>
    <line x1="145" y1="75" x2="270" y2="75" stroke="#5C4827" stroke-width="0.4" opacity="0.4"/>
    <line x1="140" y1="100" x2="270" y2="100" stroke="#5C4827" stroke-width="0.4" opacity="0.4"/>
    <line x1="135" y1="125" x2="270" y2="125" stroke="#5C4827" stroke-width="0.4" opacity="0.4"/>
    <!-- trunk -->
    <rect x="194" y="150" width="12" height="200" fill="url(#bamboo-${opts.id||'f'})"/>
    <line x1="194" y1="200" x2="206" y2="200" stroke="#5C4827" stroke-width="1"/>
    <line x1="194" y1="250" x2="206" y2="250" stroke="#5C4827" stroke-width="1"/>
    <line x1="194" y1="300" x2="206" y2="300" stroke="#5C4827" stroke-width="1"/>
    <!-- base -->
    <ellipse cx="200" cy="356" rx="55" ry="8" fill="#2C1F14"/>
    <rect x="170" y="345" width="60" height="12" fill="#3D2D1F" rx="2"/>
  </svg>`;
}

function svgTable(opts = {}) {
  const glow = opts.glow !== false;
  return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="bamboo-${opts.id||'t'}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#A98660"/>
        <stop offset="0.5" stop-color="#D4B287"/>
        <stop offset="1" stop-color="#8B6F47"/>
      </linearGradient>
      <radialGradient id="glow-${opts.id||'t'}" cx="0.5" cy="0.5" r="0.35">
        <stop offset="0" stop-color="#FFE3A8" stop-opacity="0.9"/>
        <stop offset="1" stop-color="#FFE3A8" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="400" height="400" fill="#F3EBDC"/>
    ${glow ? `<ellipse cx="200" cy="180" rx="160" ry="120" fill="url(#glow-${opts.id||'t'})"/>` : ''}
    <!-- shade -->
    <path d="M 130 130 L 270 130 L 285 230 L 115 230 Z" fill="url(#bamboo-${opts.id||'t'})"/>
    <!-- shade strips -->
    <line x1="130" y1="130" x2="115" y2="230" stroke="#5C4827" stroke-width="0.6" opacity="0.5"/>
    <line x1="160" y1="130" x2="150" y2="230" stroke="#5C4827" stroke-width="0.6" opacity="0.5"/>
    <line x1="200" y1="130" x2="200" y2="230" stroke="#5C4827" stroke-width="0.6" opacity="0.5"/>
    <line x1="240" y1="130" x2="250" y2="230" stroke="#5C4827" stroke-width="0.6" opacity="0.5"/>
    <line x1="270" y1="130" x2="285" y2="230" stroke="#5C4827" stroke-width="0.6" opacity="0.5"/>
    <line x1="120" y1="160" x2="280" y2="160" stroke="#5C4827" stroke-width="0.5" opacity="0.4"/>
    <line x1="117" y1="195" x2="283" y2="195" stroke="#5C4827" stroke-width="0.5" opacity="0.4"/>
    <!-- neck -->
    <rect x="190" y="230" width="20" height="60" fill="url(#bamboo-${opts.id||'t'})"/>
    <!-- base -->
    <ellipse cx="200" cy="298" rx="55" ry="6" fill="#3D2D1F"/>
    <rect x="155" y="285" width="90" height="13" fill="#2C1F14" rx="2"/>
  </svg>`;
}

function svgWall(opts = {}) {
  const glow = opts.glow !== false;
  return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="bamboo-${opts.id||'w'}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#A98660"/>
        <stop offset="0.5" stop-color="#C8A37A"/>
        <stop offset="1" stop-color="#8B6F47"/>
      </linearGradient>
      <radialGradient id="glow-${opts.id||'w'}" cx="0.3" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#FFE3A8" stop-opacity="0.7"/>
        <stop offset="1" stop-color="#FFE3A8" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="glow2-${opts.id||'w'}" cx="0.7" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#FFE3A8" stop-opacity="0.7"/>
        <stop offset="1" stop-color="#FFE3A8" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="400" height="400" fill="#F3EBDC"/>
    ${glow ? `<ellipse cx="120" cy="200" rx="120" ry="100" fill="url(#glow-${opts.id||'w'})"/>` : ''}
    ${glow ? `<ellipse cx="280" cy="200" rx="120" ry="100" fill="url(#glow2-${opts.id||'w'})"/>` : ''}
    <!-- left sconce: half cylinder -->
    <path d="M 95 130 L 145 130 L 145 270 L 95 270 Z" fill="url(#bamboo-${opts.id||'w'})"/>
    <ellipse cx="120" cy="130" rx="25" ry="6" fill="#8B6F47"/>
    <line x1="95" y1="170" x2="145" y2="170" stroke="#5C4827" stroke-width="0.8"/>
    <line x1="95" y1="210" x2="145" y2="210" stroke="#5C4827" stroke-width="0.8"/>
    <line x1="95" y1="250" x2="145" y2="250" stroke="#5C4827" stroke-width="0.8"/>
    <line x1="105" y1="135" x2="105" y2="265" stroke="#5C4827" stroke-width="0.3" opacity="0.4"/>
    <line x1="120" y1="135" x2="120" y2="265" stroke="#5C4827" stroke-width="0.3" opacity="0.4"/>
    <line x1="135" y1="135" x2="135" y2="265" stroke="#5C4827" stroke-width="0.3" opacity="0.4"/>
    <ellipse cx="120" cy="270" rx="25" ry="6" fill="#5C4827"/>
    <!-- right sconce -->
    <path d="M 255 130 L 305 130 L 305 270 L 255 270 Z" fill="url(#bamboo-${opts.id||'w'})"/>
    <ellipse cx="280" cy="130" rx="25" ry="6" fill="#8B6F47"/>
    <line x1="255" y1="170" x2="305" y2="170" stroke="#5C4827" stroke-width="0.8"/>
    <line x1="255" y1="210" x2="305" y2="210" stroke="#5C4827" stroke-width="0.8"/>
    <line x1="255" y1="250" x2="305" y2="250" stroke="#5C4827" stroke-width="0.8"/>
    <line x1="265" y1="135" x2="265" y2="265" stroke="#5C4827" stroke-width="0.3" opacity="0.4"/>
    <line x1="280" y1="135" x2="280" y2="265" stroke="#5C4827" stroke-width="0.3" opacity="0.4"/>
    <line x1="295" y1="135" x2="295" y2="265" stroke="#5C4827" stroke-width="0.3" opacity="0.4"/>
    <ellipse cx="280" cy="270" rx="25" ry="6" fill="#5C4827"/>
  </svg>`;
}

function productSvg(product, opts = {}) {
  const seed = product.id;
  const o = { id: seed, ...opts };
  switch (product.type) {
    case "pendant": return svgPendant(o);
    case "floor": return svgFloor(o);
    case "table": return svgTable(o);
    case "wall": return svgWall(o);
    default: return svgPendant(o);
  }
}

// Hero illustration (larger composition)
function svgHero() {
  return `<svg viewBox="0 0 500 600" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="hbg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#2C1F14"/>
        <stop offset="1" stop-color="#3D2D1F"/>
      </linearGradient>
      <linearGradient id="hbamboo" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#A98660"/>
        <stop offset="0.5" stop-color="#D4B287"/>
        <stop offset="1" stop-color="#8B6F47"/>
      </linearGradient>
      <radialGradient id="hglow" cx="0.5" cy="0.45" r="0.5">
        <stop offset="0" stop-color="#FFE3A8" stop-opacity="0.85"/>
        <stop offset="0.4" stop-color="#F2C679" stop-opacity="0.4"/>
        <stop offset="1" stop-color="#F2C679" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="500" height="600" fill="url(#hbg)"/>
    <!-- floor line -->
    <ellipse cx="250" cy="560" rx="220" ry="22" fill="#1A110A"/>
    <!-- big glow -->
    <ellipse cx="250" cy="280" rx="230" ry="220" fill="url(#hglow)"/>
    <!-- cord -->
    <line x1="250" y1="0" x2="250" y2="180" stroke="#5C4827" stroke-width="2"/>
    <!-- main pendant -->
    <rect x="210" y="180" width="80" height="240" fill="url(#hbamboo)" rx="3"/>
    <line x1="210" y1="230" x2="290" y2="230" stroke="#3D2D1F" stroke-width="2"/>
    <line x1="210" y1="290" x2="290" y2="290" stroke="#3D2D1F" stroke-width="2"/>
    <line x1="210" y1="350" x2="290" y2="350" stroke="#3D2D1F" stroke-width="2"/>
    <!-- grain -->
    <line x1="225" y1="185" x2="225" y2="415" stroke="#3D2D1F" stroke-width="0.6" opacity="0.4"/>
    <line x1="245" y1="185" x2="245" y2="415" stroke="#3D2D1F" stroke-width="0.6" opacity="0.4"/>
    <line x1="265" y1="185" x2="265" y2="415" stroke="#3D2D1F" stroke-width="0.6" opacity="0.4"/>
    <line x1="280" y1="185" x2="280" y2="415" stroke="#3D2D1F" stroke-width="0.6" opacity="0.4"/>
    <!-- glow at bottom -->
    <ellipse cx="250" cy="425" rx="40" ry="14" fill="#FFE3A8" opacity="0.95"/>
    <ellipse cx="250" cy="430" rx="80" ry="28" fill="#FFE3A8" opacity="0.35"/>
    <!-- soft particles -->
    <circle cx="120" cy="320" r="2" fill="#F2C679" opacity="0.5"/>
    <circle cx="380" cy="260" r="2" fill="#F2C679" opacity="0.5"/>
    <circle cx="90" cy="450" r="1.5" fill="#F2C679" opacity="0.4"/>
    <circle cx="420" cy="380" r="1.5" fill="#F2C679" opacity="0.4"/>
  </svg>`;
}

// ---------- Cart (localStorage) ----------
const CART_KEY = "hg_cart_v1";

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
  } catch (e) { return []; }
}
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}
function addToCart(productId, variant, qty = 1) {
  const cart = getCart();
  const key = `${productId}::${variant || ""}`;
  const existing = cart.find(i => i.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ key, productId, variant: variant || "", qty });
  }
  saveCart(cart);
  toast(`Added to bag — ${PRODUCTS.find(p => p.id === productId).name}`);
}
function updateQty(key, qty) {
  const cart = getCart();
  const item = cart.find(i => i.key === key);
  if (!item) return;
  item.qty = Math.max(0, qty);
  const next = cart.filter(i => i.qty > 0);
  saveCart(next);
}
function removeFromCart(key) {
  saveCart(getCart().filter(i => i.key !== key));
}
function clearCart() { saveCart([]); }
function cartCount() {
  return getCart().reduce((n, i) => n + i.qty, 0);
}
function cartSubtotal() {
  return getCart().reduce((sum, i) => {
    const p = PRODUCTS.find(pp => pp.id === i.productId);
    return sum + (p ? p.price * i.qty : 0);
  }, 0);
}
function updateCartBadge() {
  document.querySelectorAll(".cart-count").forEach(el => {
    const n = cartCount();
    el.textContent = n;
    el.dataset.empty = n === 0 ? "true" : "false";
  });
}

// ---------- Auth (demo, localStorage) ----------
const AUTH_KEY = "hg_auth_v1";
const ORDERS_KEY = "hg_orders_v1";

function getUser() {
  try { return JSON.parse(localStorage.getItem(AUTH_KEY) || "null"); }
  catch (e) { return null; }
}
function setUser(user) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
}
function signOut() {
  localStorage.removeItem(AUTH_KEY);
}
function getOrders() {
  try { return JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]"); }
  catch (e) { return []; }
}
function saveOrder(order) {
  const orders = getOrders();
  orders.unshift(order);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

// ---------- Formatting ----------
function fmtMoney(n) {
  return "$" + n.toFixed(2);
}

// ---------- Toast ----------
function toast(message) {
  let t = document.querySelector(".toast");
  if (!t) {
    t = document.createElement("div");
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = message;
  requestAnimationFrame(() => t.classList.add("show"));
  clearTimeout(window.__toastT);
  window.__toastT = setTimeout(() => t.classList.remove("show"), 2400);
}

// ---------- Mobile nav ----------
function initMobileNav() {
  const toggle = document.querySelector(".mobile-toggle");
  const links = document.querySelector(".nav-links");
  if (!toggle || !links) return;
  toggle.addEventListener("click", () => links.classList.toggle("open"));
}

// ---------- Year stamp ----------
function initYearStamp() {
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
}

// ---------- URL helpers ----------
function getQuery(name) {
  return new URLSearchParams(window.location.search).get(name);
}

// ---------- On every page ----------
document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initYearStamp();
  updateCartBadge();
});
