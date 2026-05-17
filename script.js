/* ═══════════════════════════════════════════════
   VLTG — LUXURY FASHION STORE  |  script.js
═══════════════════════════════════════════════ */

'use strict';

/* ── PRODUCT DATA (50+ products) ── */
const PRODUCTS = [
  // ── SHOES ─────────────────────────────────
  { id:1,  name:'Air Max Pulse',        brand:'Nike',   cat:'Shoes',   price:189, rating:4.8, badge:'NEW',  img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',  desc:'Next-gen cushioning with a bold streetwear silhouette. The Air Max Pulse redefines comfort for urban explorers.' },
  { id:2,  name:'Ultraboost 23',        brand:'Adidas', cat:'Shoes',   price:220, rating:4.9, badge:'HOT',  img:'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80', desc:'Responsive Boost midsole wrapped in a Primeknit upper. Energy return meets elite style.' },
  { id:3,  name:'Suede Classic XXI',    brand:'Puma',   cat:'Shoes',   price:95,  rating:4.5, badge:'',     img:'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600&q=80', desc:'A timeless icon reissued for a new generation. Suede upper with serrated sole.' },
  { id:4,  name:'RS-X Bold',            brand:'Puma',   cat:'Shoes',   price:130, rating:4.6, badge:'SALE', img:'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80', desc:'Chunky running-system shoe inspired by the \'80s. Bold colours, massive attitude.' },
  { id:5,  name:'Forum Low',            brand:'Adidas', cat:'Shoes',   price:100, rating:4.7, badge:'',     img:'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80', desc:'Classic B-ball silhouette with a clean leather upper and signature 3-Stripes.' },
  { id:6,  name:'React Infinity Run',   brand:'Nike',   cat:'Shoes',   price:160, rating:4.7, badge:'NEW',  img:'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600&q=80', desc:'Designed to reduce injury with a wide base and React foam for responsive cushioning.' },
  { id:7,  name:'Classic Clog Mule',    brand:'Zara',   cat:'Shoes',   price:59,  rating:4.3, badge:'',     img:'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&q=80', desc:'Minimalist leather mule with block heel. Effortlessly versatile for every season.' },
  { id:8,  name:'Dunk Low Retro',       brand:'Nike',   cat:'Shoes',   price:110, rating:4.9, badge:'HOT',  img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80', desc:'The Dunk returns with premium leather and a padded collar for all-day comfort.' },
  { id:9,  name:'NMD_R1',              brand:'Adidas', cat:'Shoes',   price:140, rating:4.6, badge:'',     img:'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80', desc:'Sock-like Primeknit with Boost midsole plugs in bold tonal colourways.' },
  { id:10, name:'Leather Derby Shoe',   brand:'Zara',   cat:'Shoes',   price:89,  rating:4.4, badge:'SALE', img:'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600&q=80', desc:'Polished leather upper with contrast stitching. Goes from boardroom to street.' },

  // ── SHIRTS ────────────────────────────────
  { id:11, name:'Dry-FIT Strike Shirt', brand:'Nike',   cat:'Shirts',  price:55,  rating:4.5, badge:'',     img:'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80', desc:'Sweat-wicking technology meets minimalist design. The perfect training companion.' },
  { id:12, name:'Linen Overshirt',      brand:'Zara',   cat:'Shirts',  price:79,  rating:4.6, badge:'NEW',  img:'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80', desc:'Relaxed linen-blend overshirt in soft earth tones. Casual luxury redefined.' },
  { id:13, name:'3-Stripes Shirt',      brand:'Adidas', cat:'Shirts',  price:65,  rating:4.4, badge:'',     img:'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&q=80', desc:'Classic Oxford button-down with iconic 3-Stripes tape at the collar.' },
  { id:14, name:'PWRShape Polo',        brand:'Puma',   cat:'Shirts',  price:60,  rating:4.3, badge:'',     img:'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&q=80', desc:'Performance polo engineered for flexibility with a sleek athletic silhouette.' },
  { id:15, name:'Oxford Button Down',   brand:'Zara',   cat:'Shirts',  price:49,  rating:4.5, badge:'SALE', img:'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80', desc:'Classic Oxford weave with a relaxed modern fit. A wardrobe cornerstone.' },
  { id:16, name:'ACG Long-Sleeve',      brand:'Nike',   cat:'Shirts',  price:70,  rating:4.7, badge:'HOT',  img:'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80', desc:'All Conditions Gear long-sleeve shirt built to withstand unpredictable weather.' },
  { id:17, name:'TERREX Hiking Shirt',  brand:'Adidas', cat:'Shirts',  price:75,  rating:4.6, badge:'NEW',  img:'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&q=80', desc:'Quick-dry fabric with ventilated mesh panels for all-day outdoor pursuits.' },
  { id:18, name:'Linen Blend Shirt',    brand:'Puma',   cat:'Shirts',  price:58,  rating:4.4, badge:'',     img:'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&q=80', desc:'Breathable linen-cotton blend in a relaxed silhouette for warm-weather wear.' },

  // ── JACKETS ───────────────────────────────
  { id:19, name:'NSW Therma-FIT Jacket',brand:'Nike',   cat:'Jackets', price:175, rating:4.8, badge:'HOT',  img:'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80', desc:'Therma-FIT insulation keeps you warm without bulk. Zip-off hood, media pockets.' },
  { id:20, name:'BSC 3-Layer Jacket',   brand:'Adidas', cat:'Jackets', price:220, rating:4.9, badge:'NEW',  img:'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600&q=80', desc:'Waterproof-breathable shell with a fully taped construction for all-weather reliability.' },
  { id:21, name:'Cropped Faux Leather', brand:'Zara',   cat:'Jackets', price:139, rating:4.7, badge:'NEW',  img:'https://images.unsplash.com/photo-1520975954732-35dd22299614?w=600&q=80', desc:'Edgy cropped silhouette in premium faux leather with zippered pockets.' },
  { id:22, name:'Sherpa Zip Jacket',    brand:'Puma',   cat:'Jackets', price:110, rating:4.5, badge:'',     img:'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80', desc:'Cozy sherpa fleece with a quarter-zip and ribbed trims for maximum comfort.' },
  { id:23, name:'Essential Windbreaker',brand:'Adidas', cat:'Jackets', price:95,  rating:4.6, badge:'SALE', img:'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600&q=80', desc:'Lightweight ripstop windbreaker that packs down small. Reflective details included.' },
  { id:24, name:'Running Division Jkt', brand:'Nike',   cat:'Jackets', price:195, rating:4.8, badge:'HOT',  img:'https://images.unsplash.com/photo-1520975954732-35dd22299614?w=600&q=80', desc:'Ultra-lightweight running jacket with stretch fabric and reflective elements.' },
  { id:25, name:'Double-Breasted Coat', brand:'Zara',   cat:'Jackets', price:199, rating:4.7, badge:'NEW',  img:'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80', desc:'Tailored double-breasted overcoat in premium wool blend. A wardrobe statement piece.' },

  // ── PANTS ─────────────────────────────────
  { id:26, name:'Tech Fleece Jogger',   brand:'Nike',   cat:'Pants',   price:120, rating:4.8, badge:'HOT',  img:'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80', desc:'Nike\'s signature Tech Fleece in a tapered jogger with zip pockets and cuffed ankle.' },
  { id:27, name:'Adicolor Slim Pants',  brand:'Adidas', cat:'Pants',   price:90,  rating:4.6, badge:'',     img:'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80', desc:'Slim tracksuit bottoms with signature 3-Stripes in bold archive colourways.' },
  { id:28, name:'Wide-Leg Cargo',       brand:'Zara',   cat:'Pants',   price:79,  rating:4.5, badge:'NEW',  img:'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80', desc:'Relaxed wide-leg cargo with utility pockets and elasticated waistband.' },
  { id:29, name:'Evostripe Pants',      brand:'Puma',   cat:'Pants',   price:75,  rating:4.4, badge:'SALE', img:'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80', desc:'Tapered fit with Evostripe side panel texture for a bold, technical look.' },
  { id:30, name:'Yoga Luxe Jogger',     brand:'Adidas', cat:'Pants',   price:80,  rating:4.7, badge:'NEW',  img:'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80', desc:'Buttery-soft AEROREADY fabric with a tapered silhouette for flow and performance.' },
  { id:31, name:'Slim Chinos',          brand:'Zara',   cat:'Pants',   price:59,  rating:4.5, badge:'',     img:'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80', desc:'Clean-cut slim chinos in stretch cotton-twill. From brunch to rooftop events.' },
  { id:32, name:'ACG Trail Pants',      brand:'Nike',   cat:'Pants',   price:150, rating:4.7, badge:'HOT',  img:'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80', desc:'Articulated outdoor trousers with zip pockets and integrated belt loops.' },
  { id:33, name:'HEAT.RDY Woven Pants', brand:'Adidas', cat:'Pants',   price:85,  rating:4.5, badge:'',     img:'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80', desc:'Moisture-managing fabric with a relaxed wide-leg cut for training in the heat.' },

  // ── T-SHIRTS ──────────────────────────────
  { id:34, name:'Sportswear Club Tee',  brand:'Nike',   cat:'T-Shirts',price:35,  rating:4.7, badge:'',     img:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80', desc:'Soft cotton-polyester blend with embroidered Swoosh. A simple staple, done right.' },
  { id:35, name:'Trefoil Graphic Tee',  brand:'Adidas', cat:'T-Shirts',price:40,  rating:4.6, badge:'HOT',  img:'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80', desc:'Oversized archive graphic tee celebrating 50 years of Trefoil iconography.' },
  { id:36, name:'Essential Tee',        brand:'Puma',   cat:'T-Shirts',price:30,  rating:4.4, badge:'SALE', img:'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600&q=80', desc:'Clean 100% cotton tee with contrast cat logo. Your everyday essential.' },
  { id:37, name:'Printed Cotton Tee',   brand:'Zara',   cat:'T-Shirts',price:29,  rating:4.5, badge:'NEW',  img:'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80', desc:'Relaxed-fit tee with bold graphic print on organic cotton.' },
  { id:38, name:'Tech Pack T-Shirt',    brand:'Nike',   cat:'T-Shirts',price:55,  rating:4.8, badge:'NEW',  img:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80', desc:'Engineered mesh insets with Dri-FIT technology for premium performance wear.' },
  { id:39, name:'Always Original Tee',  brand:'Adidas', cat:'T-Shirts',price:38,  rating:4.6, badge:'',     img:'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80', desc:'Oversized drop-shoulder cut in heavyweight cotton with heritage logo print.' },
  { id:40, name:'Evostripe Tee',        brand:'Puma',   cat:'T-Shirts',price:32,  rating:4.3, badge:'',     img:'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600&q=80', desc:'Moisture-wicking performance tee with side-seam detail and Puma Cat branding.' },
  { id:41, name:'Graphic Oversized',    brand:'Zara',   cat:'T-Shirts',price:35,  rating:4.5, badge:'HOT',  img:'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80', desc:'Dropped shoulders, boxy cut and washed-effect print for a vintage streetwear feel.' },

  // ── TOPS ──────────────────────────────────
  { id:42, name:'Swoosh Cropped Top',   brand:'Nike',   cat:'Tops',    price:45,  rating:4.7, badge:'HOT',  img:'https://images.unsplash.com/photo-1548549557-dbe9946621da?w=600&q=80', desc:'Cropped ribbed top with embroidered Swoosh. Pair with high-waist joggers.' },
  { id:43, name:'3-Stripes Crop Top',   brand:'Adidas', cat:'Tops',    price:50,  rating:4.8, badge:'NEW',  img:'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600&q=80', desc:'Fitted cropped top with iconic 3-Stripes along the sides in premium jersey.' },
  { id:44, name:'Ribbed Bustier Top',   brand:'Zara',   cat:'Tops',    price:39,  rating:4.6, badge:'NEW',  img:'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80', desc:'Ribbed stretch bustier with structured boning. The ultimate going-out top.' },
  { id:45, name:'PWRSHAPE Top',         brand:'Puma',   cat:'Tops',    price:42,  rating:4.5, badge:'',     img:'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=600&q=80', desc:'Sculpting training top with built-in support and 4-way stretch fabric.' },
  { id:46, name:'Trail Running Top',    brand:'Nike',   cat:'Tops',    price:60,  rating:4.7, badge:'',     img:'https://images.unsplash.com/photo-1548549557-dbe9946621da?w=600&q=80', desc:'Lightweight Dri-FIT trail top with reflective details for low-light runs.' },
  { id:47, name:'Z.N.E. Cover-Up',      brand:'Adidas', cat:'Tops',    price:70,  rating:4.6, badge:'SALE', img:'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600&q=80', desc:'Oversized cover-up with a cocoon silhouette in premium French terry fabric.' },
  { id:48, name:'Knit Halter Top',      brand:'Zara',   cat:'Tops',    price:35,  rating:4.5, badge:'',     img:'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80', desc:'Open-back halter in textured knit with adjustable neck strap.' },
  { id:49, name:'CLOUDSPUN Top',        brand:'Puma',   cat:'Tops',    price:48,  rating:4.7, badge:'HOT',  img:'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=600&q=80', desc:'Feather-light Cloudspun fabric with a seamless construction for distraction-free training.' },
  { id:50, name:'Dri-FIT Studio Top',   brand:'Nike',   cat:'Tops',    price:55,  rating:4.8, badge:'NEW',  img:'https://images.unsplash.com/photo-1548549557-dbe9946621da?w=600&q=80', desc:'Moisture-wicking studio top with a relaxed drape and open back for yoga and pilates.' },
  { id:51, name:'Strapless Tube Top',   brand:'Zara',   cat:'Tops',    price:29,  rating:4.4, badge:'',     img:'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600&q=80', desc:'Classic strapless tube in ponte fabric that holds its shape all day long.' },
  { id:52, name:'Adicolor Crop',        brand:'Adidas', cat:'Tops',    price:45,  rating:4.6, badge:'',     img:'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80', desc:'Archive-inspired cropped hoodie with kangaroo pocket in bold block colours.' },
  { id:53, name:'Nitro Tank',           brand:'Puma',   cat:'Tops',    price:38,  rating:4.5, badge:'SALE', img:'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=600&q=80', desc:'Droptail hem tank with UltraDRY technology for intense training sessions.' },
];

/* ── STATE ── */
let cart = JSON.parse(localStorage.getItem('vltg_cart') || '[]');
let activeFilters = { brand: 'all', cat: 'all' };
let searchQuery = '';

/* ── UTILITY ── */
const $ = id => document.getElementById(id);
const qs = sel => document.querySelector(sel);
const fmt = n => `$${n.toLocaleString()}`;
const stars = r => {
  const full = Math.floor(r), half = r % 1 >= 0.5 ? 1 : 0, empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
};
function saveCart() { localStorage.setItem('vltg_cart', JSON.stringify(cart)); }

/* ── LOADER ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    $('loader').classList.add('hidden');
    document.body.style.overflow = '';
  }, 1800);
});
document.body.style.overflow = 'hidden';

/* ── CUSTOM CURSOR ── */
const cursor = $('cursor'), follower = $('cursorFollower');
let mx = 0, my = 0, fx = 0, fy = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
(function animCursor() {
  cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
  fx += (mx - fx) * 0.12; fy += (my - fy) * 0.12;
  follower.style.left = fx + 'px'; follower.style.top = fy + 'px';
  requestAnimationFrame(animCursor);
})();
document.querySelectorAll('a,button,.pill,.product-card,.featured-card,.trending-card').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.classList.add('hover'); follower.classList.add('hover'); });
  el.addEventListener('mouseleave', () => { cursor.classList.remove('hover'); follower.classList.remove('hover'); });
});

/* ── NAVBAR ── */
const navbar = $('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});
$('hamburger').addEventListener('click', () => {
  $('hamburger').classList.toggle('open');
  $('mobileMenu').classList.toggle('open');
});
document.querySelectorAll('.mob-link').forEach(l => l.addEventListener('click', () => {
  $('hamburger').classList.remove('open');
  $('mobileMenu').classList.remove('open');
}));

/* ── SEARCH ── */
$('searchToggle').addEventListener('click', () => {
  $('searchOverlay').classList.add('open');
  setTimeout(() => $('searchInput').focus(), 300);
});
$('searchClose').addEventListener('click', () => $('searchOverlay').classList.remove('open'));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    $('searchOverlay').classList.remove('open');
    closeModal();
    closeCart();
  }
});

$('searchInput').addEventListener('input', function() {
  const q = this.value.trim().toLowerCase();
  const results = $('searchResults');
  results.innerHTML = '';
  if (!q) return;
  const matches = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q)
  ).slice(0, 8);
  if (!matches.length) {
    results.innerHTML = '<p style="color:var(--text-muted);font-size:0.8rem">No results found.</p>';
    return;
  }
  matches.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.cssText = 'cursor:none;';
    card.innerHTML = `
      <div class="card-img-wrap" style="aspect-ratio:1">
        <img src="${p.img}" alt="${p.name}" loading="lazy"/>
      </div>
      <div class="card-body" style="padding:12px">
        <p class="card-brand">${p.brand}</p>
        <p class="card-name" style="font-size:0.8rem">${p.name}</p>
        <p class="card-price" style="font-size:1rem;margin-top:4px">${fmt(p.price)}</p>
      </div>`;
    card.addEventListener('click', () => { $('searchOverlay').classList.remove('open'); openModal(p); });
    results.appendChild(card);
  });
});

/* ── CART ── */
function openCart() {
  $('cartPanel').classList.add('open');
  $('cartOverlay').classList.add('open');
}
function closeCart() {
  $('cartPanel').classList.remove('open');
  $('cartOverlay').classList.remove('open');
}
$('cartToggle').addEventListener('click', openCart);
$('cartClose').addEventListener('click', closeCart);
$('cartOverlay').addEventListener('click', closeCart);

function addToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const existing = cart.find(i => i.id === id);
  if (existing) { existing.qty++; }
  else { cart.push({ ...p, qty: 1 }); }
  saveCart(); renderCart(); updateBadge();
  showToast(`${p.name} added to bag`);
  openCart();
}
function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart(); renderCart(); updateBadge();
}
function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else { saveCart(); renderCart(); updateBadge(); }
}
function updateBadge() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  const badge = $('cartBadge');
  badge.textContent = total;
  badge.classList.toggle('show', total > 0);
}
function renderCart() {
  const container = $('cartItems');
  const footer = $('cartFooter');
  const empty = $('cartEmpty');
  container.querySelectorAll('.cart-item').forEach(el => el.remove());
  if (!cart.length) {
    empty.style.display = 'block'; footer.style.display = 'none'; return;
  }
  empty.style.display = 'none'; footer.style.display = 'block';
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.dataset.id = item.id;
    el.innerHTML = `
      <div class="cart-item-img"><img src="${item.img}" alt="${item.name}" loading="lazy"/></div>
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-brand">${item.brand} · ${item.cat}</p>
        <p class="cart-item-price">${fmt(item.price)}</p>
        <div class="cart-item-controls">
          <button class="qty-btn" data-action="dec" data-id="${item.id}">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" data-action="inc" data-id="${item.id}">+</button>
          <button class="remove-btn" data-id="${item.id}">REMOVE</button>
        </div>
      </div>`;
    container.insertBefore(el, empty);
  });
  $('cartTotal').textContent = fmt(total);
  container.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = +btn.dataset.id;
      changeQty(id, btn.dataset.action === 'inc' ? 1 : -1);
    });
  });
  container.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', () => removeFromCart(+btn.dataset.id));
  });
}

/* ── PRODUCT CARD FACTORY ── */
function createCard(p, delay = 0) {
  const card = document.createElement('div');
  card.className = 'product-card reveal';
  card.style.animationDelay = delay + 'ms';
  card.dataset.id = p.id;

  const badgeHtml = p.badge
    ? `<div class="card-badge badge-${p.badge.toLowerCase()}">${p.badge}</div>` : '';

  card.innerHTML = `
    <div class="card-img-wrap">
      <img src="${p.img}" alt="${p.name}" loading="lazy"/>
      ${badgeHtml}
      <div class="card-quick-view">
        <button class="btn-quick-view" data-id="${p.id}">QUICK VIEW</button>
      </div>
    </div>
    <div class="card-body">
      <p class="card-brand">${p.brand}</p>
      <p class="card-name">${p.name}</p>
      <p class="card-cat">${p.cat}</p>
      <div class="card-meta">
        <span class="card-price">${fmt(p.price)}</span>
        <div class="card-stars">
          <span class="star">${stars(p.rating)}</span>
          <span class="card-rating">${p.rating}</span>
        </div>
      </div>
      <button class="btn-add-cart" data-id="${p.id}"><span>ADD TO BAG</span></button>
    </div>`;

  card.querySelector('.btn-quick-view').addEventListener('click', e => { e.stopPropagation(); openModal(p); });
  card.querySelector('.btn-add-cart').addEventListener('click', e => { e.stopPropagation(); addToCart(p.id); });
  card.addEventListener('click', () => openModal(p));
  return card;
}

/* ── RENDER PRODUCTS ── */
function renderProducts() {
  const grid = $('productsGrid');
  grid.innerHTML = '';
  let filtered = PRODUCTS;
  if (activeFilters.brand !== 'all') filtered = filtered.filter(p => p.brand === activeFilters.brand);
  if (activeFilters.cat !== 'all')   filtered = filtered.filter(p => p.cat   === activeFilters.cat);
  if (searchQuery) filtered = filtered.filter(p =>
    p.name.toLowerCase().includes(searchQuery) || p.brand.toLowerCase().includes(searchQuery)
  );
  $('noResults').style.display = filtered.length ? 'none' : 'block';
  filtered.forEach((p, i) => grid.appendChild(createCard(p, i * 40)));
  initReveal();
}

/* ── FILTERS ── */
$('brandFilters').addEventListener('click', e => {
  if (!e.target.dataset.brand) return;
  $('brandFilters').querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
  e.target.classList.add('active');
  activeFilters.brand = e.target.dataset.brand;
  renderProducts();
});
$('categoryFilters').addEventListener('click', e => {
  if (!e.target.dataset.cat) return;
  $('categoryFilters').querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
  e.target.classList.add('active');
  activeFilters.cat = e.target.dataset.cat;
  renderProducts();
});

/* ── FEATURED SECTION ── */
function renderFeatured() {
  const featured = [
    PRODUCTS[0], PRODUCTS[18], PRODUCTS[25], PRODUCTS[19], PRODUCTS[41]
  ];
  const grid = $('featuredGrid');
  featured.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'featured-card reveal';
    card.style.animationDelay = (i * 100) + 'ms';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}" loading="lazy"/>
      <div class="featured-overlay">
        <p class="featured-tag">${p.brand} · ${p.cat}</p>
        <p class="featured-name">${p.name}</p>
        <p class="featured-price">${fmt(p.price)}</p>
      </div>`;
    card.addEventListener('click', () => openModal(p));
    grid.appendChild(card);
  });
}

/* ── TRENDING SECTION ── */
function renderTrending() {
  const trending = PRODUCTS.filter(p => p.badge === 'HOT' || p.rating >= 4.8).slice(0, 8);
  const scroll = $('trendingScroll');
  trending.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'trending-card reveal';
    card.innerHTML = `
      <div class="trending-img"><img src="${p.img}" alt="${p.name}" loading="lazy"/></div>
      <div class="trending-body">
        <div class="trending-num">0${i + 1}</div>
        <p class="trending-name">${p.name}</p>
        <p class="trending-brand">${p.brand}</p>
        <p class="trending-price">${fmt(p.price)}</p>
      </div>`;
    card.addEventListener('click', () => openModal(p));
    scroll.appendChild(card);
  });
}

/* ── MODAL ── */
function openModal(p) {
  const inner = $('modalInner');
  const badgeHtml = p.badge ? `<span class="card-badge badge-${p.badge.toLowerCase()} modal-badge">${p.badge}</span>` : '';
  inner.innerHTML = `
    <div class="modal-img"><img src="${p.img}" alt="${p.name}"/></div>
    <div class="modal-info">
      ${badgeHtml}
      <p class="modal-brand">${p.brand}</p>
      <h2 class="modal-name">${p.name}</h2>
      <p class="modal-cat">${p.cat}</p>
      <div class="modal-stars">
        <span class="star">${stars(p.rating)}</span>
        <span class="modal-rating-num">${p.rating} / 5</span>
      </div>
      <p class="modal-price">${fmt(p.price)}</p>
      <p class="modal-desc">${p.desc}</p>
      <button class="modal-btn" data-id="${p.id}">ADD TO BAG</button>
    </div>`;
  inner.querySelector('.modal-btn').addEventListener('click', () => { addToCart(p.id); closeModal(); });
  $('productModal').classList.add('open');
  $('modalOverlay').classList.add('open');
}
function closeModal() {
  $('productModal').classList.remove('open');
  $('modalOverlay').classList.remove('open');
}
$('modalClose').addEventListener('click', closeModal);
$('modalOverlay').addEventListener('click', closeModal);

/* ── TOAST ── */
function showToast(msg) {
  const t = $('toast'); t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2800);
}

/* ── COUNTDOWN ── */
(function startCountdown() {
  const end = Date.now() + 1000 * (3600 * 11 + 60 * 23 + 59);
  function tick() {
    const diff = Math.max(0, end - Date.now());
    const h = Math.floor(diff / 3600000), m = Math.floor(diff % 3600000 / 60000), s = Math.floor(diff % 60000 / 1000);
    $('cd-h').textContent = String(h).padStart(2,'0');
    $('cd-m').textContent = String(m).padStart(2,'0');
    $('cd-s').textContent = String(s).padStart(2,'0');
    requestAnimationFrame(tick);
  }
  tick();
})();

/* ── STATS COUNTER ── */
function animateStats() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = +el.dataset.target;
    let current = 0;
    const step = target / 60;
    const suffix = el.parentElement.querySelector('.stat-label').textContent.includes('%') ? '%+' : '+';
    const interval = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current).toLocaleString() + (current >= target ? suffix : '');
      if (current >= target) clearInterval(interval);
    }, 16);
  });
}

/* ── INTERSECTION OBSERVER ── */
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ── STATS OBSERVER ── */
const statsObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) { animateStats(); statsObserver.disconnect(); }
}, { threshold: 0.5 });
statsObserver.observe(document.querySelector('.stats-bar'));

/* ── NEWSLETTER ── */
$('newsletterForm').addEventListener('submit', e => {
  e.preventDefault();
  $('newsletterForm').style.display = 'none';
  $('newsletterSuccess').classList.add('show');
});

/* ── INIT ── */
renderProducts();
renderFeatured();
renderTrending();
renderCart();
updateBadge();
initReveal();

/* ── SMOOTH SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});

/* ── PARALLAX HERO ── */
window.addEventListener('scroll', () => {
  const heroGrid = qs('.hero-grid');
  if (heroGrid) heroGrid.style.transform = `translateY(${window.scrollY * 0.15}px)`;
});