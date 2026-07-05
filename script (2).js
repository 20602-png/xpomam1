/* =========================================================
   COMICVERSE — script.js
   หมายเหตุ: ข้อมูลสินค้าเก็บเป็น Array ในไฟล์นี้ (mock data)
   ในอนาคตสามารถแทนที่ฟังก์ชัน fetchProducts() ด้วยการเรียก
   API จริง เช่น fetch('/api/products') ได้ทันที โดยไม่ต้อง
   แก้ไขส่วน UI ที่เหลือ
   ========================================================= */

/* ---------------------------------------------------------
   1) ข้อมูลหมวดหมู่
   --------------------------------------------------------- */
const CATEGORIES = [
  { id: "manga",   label: "มังงะ",          icon: "fa-solid fa-torii-gate", css: "cat-manga"   },
  { id: "action",  label: "การ์ตูนแอ็กชัน", icon: "fa-solid fa-burst",      css: "cat-action"  },
  { id: "fantasy", label: "แฟนตาซี",        icon: "fa-solid fa-dragon",     css: "cat-fantasy" },
  { id: "romance", label: "โรแมนติก",       icon: "fa-solid fa-heart",      css: "cat-romance" },
  { id: "comedy",  label: "การ์ตูนตลก",     icon: "fa-solid fa-face-laugh-beam", css: "cat-comedy" },
];

function getCategory(id) {
  return CATEGORIES.find((c) => c.id === id);
}

/* ---------------------------------------------------------
   2) ข้อมูลสินค้าเริ่มต้น (mock database)
   ในอนาคต: เปลี่ยนเป็น const PRODUCTS = await fetch('/api/products').then(r => r.json());
   --------------------------------------------------------- */
const PRODUCTS = [
  {
    id: 1,
    title: "มังกรเวหา เล่ม 1",
    category: "manga",
    price: 129,
    inStock: true,
    image: "https://placehold.co/300x450/2B5FAD/ffffff?font=kanit&text=มังกรเวหา",
    description:
      "จุดเริ่มต้นการผจญภัยของเด็กหนุ่มผู้ตื่นพลังมังกรโบราณ ต้องฝ่าฟันเหล่านักล่ามังกรเพื่อปกป้องหมู่บ้านบ้านเกิด เรื่องราวเข้มข้นตั้งแต่เล่มแรก",
  },
  {
    id: 2,
    title: "นักดาบสายฟ้า เล่ม 3",
    category: "action",
    price: 149,
    inStock: true,
    image: "https://placehold.co/300x450/E63946/ffffff?font=kanit&text=นักดาบสายฟ้า",
    description:
      "การประลองครั้งใหญ่ที่สุดในสำนักดาบสายฟ้ากำลังจะเริ่มขึ้น ใครจะได้เป็นทายาทลับสุดยอดวิชา ติดตามฉากบู๊สุดมันส์ตลอดทั้งเล่ม",
  },
  {
    id: 3,
    title: "อาณาจักรเงาราตรี เล่ม 1",
    category: "fantasy",
    price: 159,
    inStock: true,
    image: "https://placehold.co/300x450/7C5CFC/ffffff?font=kanit&text=เงาราตรี",
    description:
      "โลกคู่ขนานที่ปกครองด้วยเวทมนตร์และเงามืด เจ้าหญิงพลัดถิ่นต้องรวบรวมพันธมิตรเพื่อทวงบัลลังก์คืนจากจอมมารผู้ครองนคร",
  },
  {
    id: 4,
    title: "รักนี้มีเธอเป็นคำตอบ",
    category: "romance",
    price: 119,
    inStock: true,
    image: "https://placehold.co/300x450/E0568C/ffffff?font=kanit&text=รักนี้มีเธอ",
    description:
      "เรื่องราวความรักวัยมัธยมปลายสุดใส ระหว่างนักเรียนย้ายโรงเรียนกับรุ่นพี่ประธานชมรมดนตรี ที่ค่อย ๆ เติบโตไปด้วยกัน",
  },
  {
    id: 5,
    title: "ทีมป่วนก๊วนฮา เล่ม 2",
    category: "comedy",
    price: 99,
    inStock: true,
    image: "https://placehold.co/300x450/FFC93C/14141A?font=kanit&text=ทีมป่วนก๊วนฮา",
    description:
      "รวมมุกฮาระดับตำนานจากแก๊งเพื่อนซี้สี่คนในโรงเรียนสุดป่วน ที่ทำให้ชีวิตนักเรียนไม่มีวันน่าเบื่ออีกต่อไป",
  },
  {
    id: 6,
    title: "มังกรเวหา เล่ม 2",
    category: "manga",
    price: 129,
    inStock: true,
    image: "https://placehold.co/300x450/2B5FAD/ffffff?font=kanit&text=มังกรเวหา+2",
    description:
      "การเดินทางยังไม่จบ เมื่อพลังมังกรเริ่มเกินควบคุม เขาต้องออกตามหาปรมาจารย์ผู้เดียวที่จะสอนวิธีควบคุมพลังนี้ได้",
  },
  {
    id: 7,
    title: "หน่วยรบสายฟ้าแลบ เล่ม 1",
    category: "action",
    price: 139,
    inStock: false,
    image: "https://placehold.co/300x450/E63946/ffffff?font=kanit&text=หน่วยรบสายฟ้าแลบ",
    description:
      "ทีมพิเศษที่รวมตัวนักสู้เก่งที่สุดจากทั่วประเทศ เพื่อภารกิจกู้โลกจากองค์กรลับที่วางแผนครอบครองพลังงานล้ำยุค",
  },
  {
    id: 8,
    title: "ตำนานเทพอสูรสี่ทิศ เล่ม 1",
    category: "fantasy",
    price: 169,
    inStock: true,
    image: "https://placehold.co/300x450/7C5CFC/ffffff?font=kanit&text=เทพอสูรสี่ทิศ",
    description:
      "สี่เทพอสูรผู้พิทักษ์ทิศทั้งสี่ต้องตื่นขึ้นอีกครั้ง เมื่อลายสักปีศาจปรากฏบนแขนของเด็กหนุ่มธรรมดาคนหนึ่ง",
  },
  {
    id: 9,
    title: "ฤดูฝนที่มีเธอ",
    category: "romance",
    price: 109,
    inStock: true,
    image: "https://placehold.co/300x450/E0568C/ffffff?font=kanit&text=ฤดูฝนที่มีเธอ",
    description:
      "ความทรงจำในวันฝนพรำของสองคนที่ไม่คาดคิดว่าจะได้พบกันอีกครั้งหลังแยกทางกันไปเรียนต่อคนละเมือง",
  },
  {
    id: 10,
    title: "ป่วนโรงเรียนสัตว์ประหลาด เล่ม 1",
    category: "comedy",
    price: 99,
    inStock: true,
    image: "https://placehold.co/300x450/FFC93C/14141A?font=kanit&text=โรงเรียนสัตว์ประหลาด",
    description:
      "โรงเรียนที่นักเรียนทุกคนคือสัตว์ประหลาดตัวน้อยกำลังจะป่วนเมืองอีกครั้ง เมื่อครูใหญ่คนใหม่ดันเป็นมนุษย์ธรรมดา",
  },
  {
    id: 11,
    title: "นักดาบสายฟ้า เล่ม 4",
    category: "action",
    price: 149,
    inStock: true,
    image: "https://placehold.co/300x450/E63946/ffffff?font=kanit&text=นักดาบสายฟ้า+4",
    description:
      "หลังการประลองจบลง ศัตรูตัวจริงจากนอกสำนักก็เริ่มปรากฏตัว ความลับของดาบสายฟ้าเล่มแรกกำลังจะถูกเปิดเผย",
  },
  {
    id: 12,
    title: "อาณาจักรเงาราตรี เล่ม 2",
    category: "fantasy",
    price: 159,
    inStock: true,
    image: "https://placehold.co/300x450/7C5CFC/ffffff?font=kanit&text=เงาราตรี+2",
    description:
      "พันธมิตรใหม่ปรากฏตัวพร้อมความลับมืดหม่น ขณะที่จอมมารเริ่มขยับแผนการยึดครองนครทั้งเจ็ด",
  },
];

/* ---------------------------------------------------------
   3) STATE
   --------------------------------------------------------- */
const state = {
  currentPage: "home",
  activeCategory: "all",
  searchTerm: "",
  currentDetailId: null,
  cart: loadCart(), // [{ id, qty }]
};

/* ---------------------------------------------------------
   4) LOCALSTORAGE — CART PERSISTENCE
   --------------------------------------------------------- */
const CART_STORAGE_KEY = "comicverse_cart";

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error("ไม่สามารถโหลดตะกร้าจาก localStorage:", e);
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
  } catch (e) {
    console.error("ไม่สามารถบันทึกตะกร้าลง localStorage:", e);
  }
}

/* ---------------------------------------------------------
   5) HELPERS
   --------------------------------------------------------- */
function formatPrice(n) {
  return "฿" + n.toLocaleString("th-TH");
}

function findProduct(id) {
  return PRODUCTS.find((p) => p.id === Number(id));
}

function getCartDetailed() {
  return state.cart
    .map((line) => ({ ...line, product: findProduct(line.id) }))
    .filter((line) => line.product); // กันกรณีสินค้าไม่พบ
}

function cartTotalItems() {
  return state.cart.reduce((sum, l) => sum + l.qty, 0);
}

function cartTotalPrice() {
  return getCartDetailed().reduce((sum, l) => sum + l.qty * l.product.price, 0);
}

function addToCart(id, qty = 1) {
  const existing = state.cart.find((l) => l.id === Number(id));
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ id: Number(id), qty });
  }
  saveCart();
  renderCartCount();
}

function updateCartQty(id, qty) {
  const line = state.cart.find((l) => l.id === Number(id));
  if (!line) return;
  line.qty = Math.max(1, qty);
  saveCart();
  renderCartPage();
  renderCartCount();
}

function removeFromCart(id) {
  state.cart = state.cart.filter((l) => l.id !== Number(id));
  saveCart();
  renderCartPage();
  renderCartCount();
}

function clearCart() {
  state.cart = [];
  saveCart();
  renderCartCount();
}

/* ---------------------------------------------------------
   6) ROUTING — สลับหน้าแบบ SPA (ไม่มีการโหลดหน้าใหม่)
   --------------------------------------------------------- */
function showPage(pageId, options = {}) {
  document.querySelectorAll(".page").forEach((el) => el.classList.remove("active"));
  const target = document.getElementById("page-" + pageId);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.page === pageId);
  });

  state.currentPage = pageId;
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });

  // ปิดเมนูมือถือเมื่อเปลี่ยนหน้า
  closeMobileNav();

  if (pageId === "products") renderProductsPage();
  if (pageId === "detail" && options.productId) renderDetailPage(options.productId);
  if (pageId === "cart") renderCartPage();
  if (pageId === "checkout") renderCheckoutPage();
}

/* จับคลิกทุกลิงก์ที่มี data-page ทั่วทั้งเว็บไซต์ */
function bindNavigationClicks() {
  document.body.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-page]");
    if (!trigger) return;
    e.preventDefault();
    showPage(trigger.dataset.page);
  });

  document.body.addEventListener("click", (e) => {
    const detailTrigger = e.target.closest("[data-view-product]");
    if (!detailTrigger) return;
    e.preventDefault();
    showPage("detail", { productId: detailTrigger.dataset.viewProduct });
  });

  document.body.addEventListener("click", (e) => {
    const addTrigger = e.target.closest("[data-add-to-cart]");
    if (!addTrigger) return;
    e.preventDefault();
    addToCart(addTrigger.dataset.addToCart, 1);
    flashButton(addTrigger);
  });

  document.body.addEventListener("click", (e) => {
    const catTrigger = e.target.closest("[data-go-category]");
    if (!catTrigger) return;
    e.preventDefault();
    state.activeCategory = catTrigger.dataset.goCategory;
    showPage("products");
  });
}

function flashButton(btn) {
  const original = btn.innerHTML;
  btn.innerHTML = '<i class="fa-solid fa-check"></i> เพิ่มแล้ว';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = original;
    btn.disabled = false;
  }, 900);
}

/* ---------------------------------------------------------
   7) RENDER: หน้าแรก — หมวดหมู่ + สินค้าแนะนำ
   --------------------------------------------------------- */
function renderCategoryStrip() {
  const grid = document.getElementById("categoryGrid");
  grid.innerHTML = CATEGORIES.map(
    (c) => `
    <div class="category-card" data-go-category="${c.id}">
      <i class="${c.icon} ${c.css}"></i>
      <span>${c.label}</span>
    </div>`
  ).join("");
}

function renderFeaturedProducts() {
  const grid = document.getElementById("featuredGrid");
  const featured = PRODUCTS.slice(0, 6);
  grid.innerHTML = featured.map(productCardHTML).join("");
}

/* ---------------------------------------------------------
   8) PRODUCT CARD TEMPLATE (ใช้ร่วมกันหลายหน้า)
   --------------------------------------------------------- */
function productCardHTML(p) {
  const cat = getCategory(p.category);
  return `
  <article class="product-card">
    <div class="product-cover">
      <span class="product-cat-badge ${cat.css}">${cat.label}</span>
      <img src="${p.image}" alt="ปกหนังสือ ${p.title}" loading="lazy">
    </div>
    <div class="product-body">
      <h3 class="product-title">${p.title}</h3>
      <span class="product-price">${formatPrice(p.price)}</span>
      <div class="product-actions">
        <button class="btn btn-ghost" data-view-product="${p.id}">ดูรายละเอียด</button>
        <button class="btn btn-primary" data-add-to-cart="${p.id}" ${p.inStock ? "" : "disabled"}>
          ${p.inStock ? "เพิ่มลงตะกร้า" : "หมดสต็อก"}
        </button>
      </div>
    </div>
  </article>`;
}

/* ---------------------------------------------------------
   9) RENDER: หน้ารายการสินค้า (ค้นหา + กรอง)
   --------------------------------------------------------- */
function renderFilterChips() {
  const wrap = document.getElementById("filterChips");
  const chips = [{ id: "all", label: "ทั้งหมด" }, ...CATEGORIES];
  wrap.innerHTML = chips
    .map(
      (c) => `<button class="chip ${state.activeCategory === c.id ? "active" : ""}" data-filter-cat="${c.id}">${c.label}</button>`
    )
    .join("");

  wrap.querySelectorAll("[data-filter-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeCategory = btn.dataset.filterCat;
      renderProductsPage();
    });
  });
}

function getFilteredProducts() {
  return PRODUCTS.filter((p) => {
    const matchCat = state.activeCategory === "all" || p.category === state.activeCategory;
    const matchSearch = p.title.toLowerCase().includes(state.searchTerm.trim().toLowerCase());
    return matchCat && matchSearch;
  });
}

function renderProductsPage() {
  renderFilterChips();

  const grid = document.getElementById("productsGrid");
  const emptyState = document.getElementById("emptyState");
  const resultCount = document.getElementById("resultCount");

  const results = getFilteredProducts();
  resultCount.textContent = `พบ ${results.length} รายการ`;

  if (results.length === 0) {
    grid.innerHTML = "";
    emptyState.hidden = false;
  } else {
    emptyState.hidden = true;
    grid.innerHTML = results.map(productCardHTML).join("");
  }

  const searchInput = document.getElementById("searchInput");
  if (document.activeElement !== searchInput) searchInput.value = state.searchTerm;
}

/* ---------------------------------------------------------
   10) RENDER: หน้ารายละเอียดสินค้า
   --------------------------------------------------------- */
let detailQty = 1;

function renderDetailPage(id) {
  const product = findProduct(id);
  const container = document.getElementById("detailContent");
  if (!product) {
    container.innerHTML = `<p class="empty-state"><i class="fa-solid fa-triangle-exclamation"></i> ไม่พบสินค้าที่คุณต้องการ</p>`;
    return;
  }

  state.currentDetailId = product.id;
  detailQty = 1;
  const cat = getCategory(product.category);

  container.innerHTML = `
    <div class="detail-cover">
      <img src="${product.image}" alt="ปกหนังสือ ${product.title}">
    </div>
    <div class="detail-info">
      <span class="detail-cat-badge ${cat.css}">${cat.label}</span>
      <h1 class="detail-title">${product.title}</h1>
      <span class="detail-price">${formatPrice(product.price)}</span>
      <span class="detail-status ${product.inStock ? "status-in" : "status-out"}">
        <i class="fa-solid ${product.inStock ? "fa-circle-check" : "fa-circle-xmark"}"></i>
        ${product.inStock ? "มีสินค้าพร้อมส่ง" : "สินค้าหมดชั่วคราว"}
      </span>
      <p class="detail-desc">${product.description}</p>

      <div class="qty-row">
        <span class="qty-label">จำนวน</span>
        <div class="qty-stepper">
          <button type="button" id="detailQtyMinus" aria-label="ลดจำนวน">−</button>
          <span id="detailQtyValue">1</span>
          <button type="button" id="detailQtyPlus" aria-label="เพิ่มจำนวน">+</button>
        </div>
      </div>

      <div class="detail-actions">
        <button class="btn btn-primary" id="detailAddToCartBtn" ${product.inStock ? "" : "disabled"}>
          <i class="fa-solid fa-cart-plus"></i> เพิ่มลงตะกร้า
        </button>
        <button class="btn btn-ghost" data-page="products"><i class="fa-solid fa-arrow-left"></i> กลับไปหน้ารายการสินค้า</button>
      </div>
    </div>
  `;

  document.getElementById("detailQtyMinus").addEventListener("click", () => {
    detailQty = Math.max(1, detailQty - 1);
    document.getElementById("detailQtyValue").textContent = detailQty;
  });

  document.getElementById("detailQtyPlus").addEventListener("click", () => {
    detailQty += 1;
    document.getElementById("detailQtyValue").textContent = detailQty;
  });

  document.getElementById("detailAddToCartBtn").addEventListener("click", (e) => {
    addToCart(product.id, detailQty);
    flashButton(e.currentTarget);
  });
}

/* ---------------------------------------------------------
   11) RENDER: หน้าตะกร้าสินค้า
   --------------------------------------------------------- */
function renderCartPage() {
  const lines = getCartDetailed();
  const itemsWrap = document.getElementById("cartItems");
  const emptyState = document.getElementById("cartEmptyState");
  const summaryTotal = document.getElementById("summaryTotal");
  const summaryItemCount = document.getElementById("summaryItemCount");
  const cartLayout = document.querySelector(".cart-layout");

  if (lines.length === 0) {
    cartLayout.style.display = "none";
    emptyState.hidden = false;
    summaryTotal.textContent = formatPrice(0);
    return;
  }

  cartLayout.style.display = "grid";
  emptyState.hidden = true;

  itemsWrap.innerHTML = lines
    .map((line) => {
      const cat = getCategory(line.product.category);
      return `
      <div class="cart-item">
        <img src="${line.product.image}" alt="ปกหนังสือ ${line.product.title}">
        <div class="cart-item-info">
          <h4>${line.product.title}</h4>
          <div class="item-cat">${cat.label} · ${formatPrice(line.product.price)} / เล่ม</div>
          <div class="item-line-total">${formatPrice(line.product.price * line.qty)}</div>
        </div>
        <div class="qty-stepper">
          <button type="button" data-cart-minus="${line.id}" aria-label="ลดจำนวน">−</button>
          <span>${line.qty}</span>
          <button type="button" data-cart-plus="${line.id}" aria-label="เพิ่มจำนวน">+</button>
        </div>
        <button class="remove-btn" data-cart-remove="${line.id}" aria-label="ลบสินค้า">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>`;
    })
    .join("");

  itemsWrap.querySelectorAll("[data-cart-minus]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const line = state.cart.find((l) => l.id === Number(btn.dataset.cartMinus));
      updateCartQty(btn.dataset.cartMinus, line.qty - 1);
    });
  });
  itemsWrap.querySelectorAll("[data-cart-plus]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const line = state.cart.find((l) => l.id === Number(btn.dataset.cartPlus));
      updateCartQty(btn.dataset.cartPlus, line.qty + 1);
    });
  });
  itemsWrap.querySelectorAll("[data-cart-remove]").forEach((btn) => {
    btn.addEventListener("click", () => removeFromCart(btn.dataset.cartRemove));
  });

  summaryItemCount.textContent = `${cartTotalItems()} รายการ`;
  summaryTotal.textContent = formatPrice(cartTotalPrice());
}

function renderCartCount() {
  document.getElementById("cartCount").textContent = cartTotalItems();
}

/* ---------------------------------------------------------
   12) RENDER: หน้าชำระเงิน (checkout)
   --------------------------------------------------------- */
function renderCheckoutPage() {
  const lines = getCartDetailed();
  const layout = document.getElementById("checkoutLayout");
  const emptyState = document.getElementById("checkoutEmptyState");
  const orderList = document.getElementById("checkoutOrderList");
  const checkoutTotal = document.getElementById("checkoutTotal");

  if (lines.length === 0) {
    layout.style.display = "none";
    emptyState.hidden = false;
    return;
  }

  layout.style.display = "grid";
  emptyState.hidden = true;

  orderList.innerHTML = lines
    .map(
      (line) => `
    <div class="checkout-order-row">
      <span class="oi-name">${line.product.title} <span class="oi-qty">× ${line.qty}</span></span>
      <span>${formatPrice(line.product.price * line.qty)}</span>
    </div>`
    )
    .join("");

  checkoutTotal.textContent = formatPrice(cartTotalPrice());
}

/* ตรวจสอบความถูกต้องของฟอร์มสั่งซื้อแบบง่าย */
function validateCheckoutForm(form) {
  const errors = {};
  const fullName = form.fullName.value.trim();
  const email = form.email.value.trim();
  const phone = form.phone.value.trim();
  const address = form.address.value.trim();
  const payment = form.payment.value;

  if (!fullName) errors.fullName = "กรุณากรอกชื่อ-นามสกุล";
  if (!email) {
    errors.email = "กรุณากรอกอีเมล";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "รูปแบบอีเมลไม่ถูกต้อง";
  }
  if (!phone) {
    errors.phone = "กรุณากรอกเบอร์โทรศัพท์";
  } else if (!/^[0-9-+()\s]{9,}$/.test(phone)) {
    errors.phone = "รูปแบบเบอร์โทรศัพท์ไม่ถูกต้อง";
  }
  if (!address) errors.address = "กรุณากรอกที่อยู่จัดส่ง";
  if (!payment) errors.payment = "กรุณาเลือกวิธีชำระเงิน";

  return errors;
}

function displayFormErrors(form, errors) {
  form.querySelectorAll(".form-row").forEach((row) => row.classList.remove("has-error"));
  form.querySelectorAll(".field-error").forEach((el) => (el.textContent = ""));

  Object.entries(errors).forEach(([field, message]) => {
    const errorEl = form.querySelector(`[data-error-for="${field}"]`);
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.closest(".form-row").classList.add("has-error");
    }
  });
}

function bindCheckoutForm() {
  const form = document.getElementById("checkoutForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const errors = validateCheckoutForm(form);
    displayFormErrors(form, errors);
    if (Object.keys(errors).length > 0) return;

    const customerName = form.fullName.value.trim();
    const orderTotal = formatPrice(cartTotalPrice());

    // จำลองการสั่งซื้อสำเร็จ: ล้างตะกร้าและแสดงข้อความยืนยัน
    document.getElementById("confirmModalText").textContent =
      `ขอบคุณคุณ${customerName}! คำสั่งซื้อยอดรวม ${orderTotal} ของคุณถูกบันทึกเรียบร้อยแล้ว (นี่คือการสั่งซื้อจำลอง)`;
    document.getElementById("confirmModal").hidden = false;

    clearCart();
    form.reset();
  });
}

function bindModal() {
  document.getElementById("modalCloseBtn").addEventListener("click", () => {
    document.getElementById("confirmModal").hidden = true;
    showPage("home");
  });
}

/* ---------------------------------------------------------
   13) SEARCH INPUT + CART/CHECKOUT BUTTONS
   --------------------------------------------------------- */
function bindSearch() {
  const input = document.getElementById("searchInput");
  input.addEventListener("input", () => {
    state.searchTerm = input.value;
    renderProductsPage();
  });
}

function bindHeaderSearchShortcut() {
  document.getElementById("navSearchBtn").addEventListener("click", () => {
    showPage("products");
    setTimeout(() => document.getElementById("searchInput").focus(), 50);
  });
}

function bindGoCheckoutButton() {
  document.getElementById("goCheckoutBtn").addEventListener("click", () => showPage("checkout"));
}

/* ---------------------------------------------------------
   14) MOBILE HAMBURGER MENU
   --------------------------------------------------------- */
function closeMobileNav() {
  document.getElementById("mainNav").classList.remove("open");
  document.getElementById("hamburgerBtn").setAttribute("aria-expanded", "false");
}

function bindHamburger() {
  const btn = document.getElementById("hamburgerBtn");
  const nav = document.getElementById("mainNav");
  btn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
  });
}

/* ---------------------------------------------------------
   15) INIT
   --------------------------------------------------------- */
function init() {
  renderCategoryStrip();
  renderFeaturedProducts();
  renderCartCount();

  bindNavigationClicks();
  bindSearch();
  bindHeaderSearchShortcut();
  bindGoCheckoutButton();
  bindCheckoutForm();
  bindModal();
  bindHamburger();

  showPage("home");
}

document.addEventListener("DOMContentLoaded", init);
