// ========== DATA DEMO ==========

const categoryModalItems = [
  { img: "cat-sieu-re.png", name: "SIÊU RẺ" },
  { img: "cat-gift.png", name: "Mua Là Có Quà" },
  { img: "cat-mua-chung.png", name: "Mua Chung Giá Hời" },
  { img: "cat-hang-moi-ve.png", name: "Hàng Mới Về" },
  { img: "cat-sens-choice.png", name: "Sen's Choice" },
  { img: "cat-doc-quyen.png", name: "Độc Quyền" },
  { img: "cat-cp-gia-tot.png", name: "CP Giá Tốt" },
  { img: "cat-xa-ton.png", name: "Xả Tồn" },
  { img: "cat-drink.png", name: "Đồ Uống" },
  { img: "cat-lcfoods.png", name: "LC Foods" },
  { img: "cat-giat-xa.png", name: "Giặt Xả" },
  { img: "cat-gao-bot-kho.png", name: "Gạo - Bột - Đồ khô" },
  { img: "cat-che-bien-san.png", name: "Chế biến sẵn" },
  { img: "cat-my-pham-tpcn.png", name: "Mỹ phẩm - TPCN" },
  { img: "cat-ocop.png", name: "Đặc sản vùng miền" },
];

const flashProducts = [
  { id: 1, name: "Úc bò lát mỏng 500g", price: 169900, oldPrice: 325000, sale: "-48%", img: "flash-1.jpg" },
  { id: 2, name: "Xúc xích tiệt trùng 10 gói", price: 345000, oldPrice: 380000, sale: "-9%", img: "flash-2.jpg" },
  { id: 3, name: "Cánh gà tươi 500g", price: 45500, oldPrice: 55000, sale: "-17%", img: "flash-3.jpg" },
  { id: 4, name: "Cá basa phi lê 500g", price: 39000, oldPrice: 45000, sale: "-13%", img: "flash-4.jpg" },
  { id: 5, name: "Thịt ba chỉ heo 500g", price: 62000, oldPrice: 78000, sale: "-21%", img: "flash-5.jpg" },
  { id: 6,  name: "Flash sản phẩm 6",  price: 10000, oldPrice: 12000, sale: "-17%", img: "flash-6.jpg" },
  { id: 7,  name: "Flash sản phẩm 7",  price: 11000, oldPrice: 13000, sale: "-15%", img: "flash-7.jpg" },
  { id: 8,  name: "Flash sản phẩm 8",  price: 12000, oldPrice: 15000, sale: "-20%", img: "flash-8.jpg" },
  { id: 9,  name: "Flash sản phẩm 9",  price: 13000, oldPrice: 16000, sale: "-19%", img: "flash-9.jpg" },
  { id: 10, name: "Flash sản phẩm 10", price: 14000, oldPrice: 17000, sale: "-18%", img: "flash-10.jpg" },
  { id: 11, name: "Flash sản phẩm 11", price: 15000, oldPrice: 18000, sale: "-17%", img: "flash-11.jpg" },
  { id: 12, name: "Flash sản phẩm 12", price: 16000, oldPrice: 19000, sale: "-16%", img: "flash-12.jpg" },
  { id: 13, name: "Flash sản phẩm 13", price: 17000, oldPrice: 20000, sale: "-15%", img: "flash-13.jpg" },
  { id: 14, name: "Flash sản phẩm 14", price: 18000, oldPrice: 21000, sale: "-14%", img: "flash-14.jpg" },
  { id: 15, name: "Flash sản phẩm 15", price: 19000, oldPrice: 22000, sale: "-14%", img: "flash-15.jpg" },
  { id: 16, name: "Flash sản phẩm 16", price: 20000, oldPrice: 23000, sale: "-13%", img: "flash-16.jpg" },
  { id: 17, name: "Flash sản phẩm 17", price: 21000, oldPrice: 24000, sale: "-13%", img: "flash-17.jpg" },
  { id: 18, name: "Flash sản phẩm 18", price: 22000, oldPrice: 25000, sale: "-12%", img: "flash-18.jpg" },
  { id: 19, name: "Flash sản phẩm 19", price: 23000, oldPrice: 26000, sale: "-12%", img: "flash-19.jpg" },
  { id: 20, name: "Flash sản phẩm 20", price: 24000, oldPrice: 27000, sale: "-11%", img: "flash-20.jpg" },
];

const dealProducts = [
  { id: 101, name: "Combo rau củ 5 món", price: 99000,  oldPrice: 135000, sale: "-27%", img: "deal-1.jpg" },
  { id: 102, name: "Gạo ST25 thượng hạng 5kg", price: 165000, oldPrice: 189000, sale: "-13%", img: "deal-2.jpg" },
  { id: 103, name: "Sữa tươi nguyên kem thùng", price: 289000, oldPrice: 325000, sale: "-11%", img: "deal-3.jpg" },
  { id: 104, name: "Nước giặt cao cấp 3.6kg", price: 99000,  oldPrice: 149000, sale: "-34%", img: "deal-4.jpg" },
  { id: 105, name: "Deal sản phẩm 5",  price: 50000,  oldPrice: 65000,  sale: "-23%", img: "deal-5.jpg" },
  { id: 106, name: "Deal sản phẩm 6",  price: 51000,  oldPrice: 66000,  sale: "-23%", img: "deal-6.jpg" },
  { id: 107, name: "Deal sản phẩm 7",  price: 52000,  oldPrice: 67000,  sale: "-22%", img: "deal-7.jpg" },
  { id: 108, name: "Deal sản phẩm 8",  price: 53000,  oldPrice: 68000,  sale: "-22%", img: "deal-8.jpg" },
  { id: 109, name: "Deal sản phẩm 9",  price: 54000,  oldPrice: 69000,  sale: "-22%", img: "deal-9.jpg" },
  { id: 110, name: "Deal sản phẩm 10", price: 55000,  oldPrice: 70000,  sale: "-21%", img: "deal-10.jpg" },
  { id: 111, name: "Deal sản phẩm 11", price: 56000,  oldPrice: 71000,  sale: "-21%", img: "deal-11.jpg" },
  { id: 112, name: "Deal sản phẩm 12", price: 57000,  oldPrice: 72000,  sale: "-21%", img: "deal-12.jpg" },
  { id: 113, name: "Deal sản phẩm 13", price: 58000,  oldPrice: 73000,  sale: "-21%", img: "deal-13.jpg" },
  { id: 114, name: "Deal sản phẩm 14", price: 59000,  oldPrice: 74000,  sale: "-20%", img: "deal-14.jpg" },
  { id: 115, name: "Deal sản phẩm 15", price: 60000,  oldPrice: 75000,  sale: "-20%", img: "deal-15.jpg" },
  { id: 116, name: "Deal sản phẩm 16", price: 61000,  oldPrice: 76000,  sale: "-20%", img: "deal-16.jpg" },
  { id: 117, name: "Deal sản phẩm 17", price: 62000,  oldPrice: 77000,  sale: "-19%", img: "deal-17.jpg" },
  { id: 118, name: "Deal sản phẩm 18", price: 63000,  oldPrice: 78000,  sale: "-19%", img: "deal-18.jpg" },
  { id: 119, name: "Deal sản phẩm 19", price: 64000,  oldPrice: 79000,  sale: "-19%", img: "deal-19.jpg" },
];

const suggestProducts = [
  {
    id: 201,
    name: "Cá lăng tươi hồ Thác Bà cắt khúc khay 300gr (+20gr)",
    tag: "Sắp cháy hàng",
    desc: "Mua chung giá tốt hơn mỗi khay",
    price: 69900,
    oldPrice: 80000,
    sold: "Đã bán 1.859",
    img: "suggest-1.jpg",
  },
  {
    id: 202,
    name: "[ĐẶC SẢN] Củ niễng bó 400-500gr",
    tag: "Bán chạy",
    desc: "Đặc sản Nam Định, tươi giòn mỗi ngày",
    price: 26900,
    oldPrice: 28400,
    sold: "Đã bán 4.835",
    img: "suggest-2.jpg",
  },
  {
    id: 203,
    name: "Ức gà phi lê 500g",
    tag: "Giảm sốc",
    desc: "Thịt mềm, ít mỡ, giàu protein",
    price: 46000,
    oldPrice: 52000,
    sold: "Đã bán 2.310",
    img: "suggest-3.jpg",
  },
  {
    id: 204,
    name: "Trái cây mix 1kg",
    tag: "Tươi mỗi ngày",
    desc: "Combo cam, táo, lê, nho tiện lợi",
    price: 89000,
    oldPrice: 115000,
    sold: "Đã bán 1.025",
    img: "suggest-4.jpg",
  },
  // thêm demo
  { id: 205, name: "Gợi ý sản phẩm 5",  tag: "Đề xuất", desc: "Mô tả ngắn", price: 10000, oldPrice: 12000, sold: "Đã bán 100", img: "suggest-5.jpg" },
  { id: 206, name: "Gợi ý sản phẩm 6",  tag: "Đề xuất", desc: "Mô tả ngắn", price: 11000, oldPrice: 13000, sold: "Đã bán 101", img: "suggest-6.jpg" },
  { id: 207, name: "Gợi ý sản phẩm 7",  tag: "Đề xuất", desc: "Mô tả ngắn", price: 12000, oldPrice: 14000, sold: "Đã bán 102", img: "suggest-7.jpg" },
  { id: 208, name: "Gợi ý sản phẩm 8",  tag: "Đề xuất", desc: "Mô tả ngắn", price: 13000, oldPrice: 15000, sold: "Đã bán 103", img: "suggest-8.jpg" },
  { id: 209, name: "Gợi ý sản phẩm 9",  tag: "Đề xuất", desc: "Mô tả ngắn", price: 14000, oldPrice: 16000, sold: "Đã bán 104", img: "suggest-9.jpg" },
  { id: 210, name: "Gợi ý sản phẩm 10", tag: "Đề xuất", desc: "Mô tả ngắn", price: 15000, oldPrice: 17000, sold: "Đã bán 105", img: "suggest-10.jpg" },
  { id: 211, name: "Gợi ý sản phẩm 11", tag: "Đề xuất", desc: "Mô tả ngắn", price: 16000, oldPrice: 18000, sold: "Đã bán 106", img: "suggest-11.jpg" },
  { id: 212, name: "Gợi ý sản phẩm 12", tag: "Đề xuất", desc: "Mô tả ngắn", price: 17000, oldPrice: 19000, sold: "Đã bán 107", img: "suggest-12.jpg" },
  { id: 213, name: "Gợi ý sản phẩm 13", tag: "Đề xuất", desc: "Mô tả ngắn", price: 18000, oldPrice: 20000, sold: "Đã bán 108", img: "suggest-13.jpg" },
  { id: 214, name: "Gợi ý sản phẩm 14", tag: "Đề xuất", desc: "Mô tả ngắn", price: 19000, oldPrice: 21000, sold: "Đã bán 109", img: "suggest-14.jpg" },
  { id: 215, name: "Gợi ý sản phẩm 15", tag: "Đề xuất", desc: "Mô tả ngắn", price: 20000, oldPrice: 22000, sold: "Đã bán 110", img: "suggest-15.jpg" },
  { id: 216, name: "Gợi ý sản phẩm 16", tag: "Đề xuất", desc: "Mô tả ngắn", price: 21000, oldPrice: 23000, sold: "Đã bán 111", img: "suggest-16.jpg" },
  { id: 217, name: "Gợi ý sản phẩm 17", tag: "Đề xuất", desc: "Mô tả ngắn", price: 22000, oldPrice: 24000, sold: "Đã bán 112", img: "suggest-17.jpg" },
  { id: 218, name: "Gợi ý sản phẩm 18", tag: "Đề xuất", desc: "Mô tả ngắn", price: 23000, oldPrice: 25000, sold: "Đã bán 113", img: "suggest-18.jpg" },
  { id: 219, name: "Gợi ý sản phẩm 19", tag: "Đề xuất", desc: "Mô tả ngắn", price: 24000, oldPrice: 26000, sold: "Đã bán 114", img: "suggest-19.jpg" },
];

// Gom lookup nhanh
const allProducts = {};
[...flashProducts, ...dealProducts, ...suggestProducts].forEach(p => {
  allProducts[p.id] = p;
});

// ========== UTIL ==========

function formatPrice(v) {
  return v.toLocaleString("vi-VN") + "đ";
}

function adjustMainOffset() {
  const header = document.querySelector(".sf-header");
  const main = document.querySelector(".sf-main");
  if (!header || !main) return;
  main.style.paddingTop = header.offsetHeight + "px";
}

// ========== RENDER LIST ==========

function renderFlash() {
  const wrap = document.getElementById("sf-flash-list");
  if (!wrap) return;
  wrap.innerHTML = flashProducts.map(p => `
    <div class="sf-card" data-id="${p.id}" data-name="${p.name.toLowerCase()}">
      <div class="sf-card-img-wrap">
        <img src="${p.img}" alt="${p.name}">
      </div>
      <div class="sf-card-name">${p.name}</div>
      <div class="sf-card-price">${formatPrice(p.price)}</div>
      <div>
        <span class="sf-card-old">${formatPrice(p.oldPrice)}</span>
        <span class="sf-card-sale">${p.sale}</span>
      </div>
      <div class="qty-control only-plus" data-id="${p.id}">
        <div class="qty-btn minus">-</div>
        <div class="qty-value">0</div>
      </div>
    </div>
  `).join("");
}

function renderDeal() {
  const wrap = document.getElementById("sf-deal-list");
  if (!wrap) return;
  wrap.innerHTML = dealProducts.map(p => `
    <div class="sf-card" data-id="${p.id}" data-name="${p.name.toLowerCase()}">
      <div class="sf-card-img-wrap">
        <img src="${p.img}" alt="${p.name}">
      </div>
      <div class="sf-card-name">${p.name}</div>
      <div class="sf-card-price">${formatPrice(p.price)}</div>
      <div>
        <span class="sf-card-old">${formatPrice(p.oldPrice)}</span>
        <span class="sf-card-sale">${p.sale}</span>
      </div>
      <div class="qty-control only-plus" data-id="${p.id}">
        <div class="qty-btn minus">-</div>
        <div class="qty-value">0</div>
        <div class="qty-btn plus">+</div>
      </div>
    </div>
  `).join("");
}

function renderSuggest() {
  const wrap = document.getElementById("sf-suggest-list");
  if (!wrap) return;
  wrap.innerHTML = suggestProducts.map(p => `
    <div class="sf-suggest-item" data-id="${p.id}" data-name="${p.name.toLowerCase()}">
      <div class="sf-suggest-img-wrap">
        <img src="${p.img}" alt="${p.name}">
      </div>
      <div class="sf-suggest-info">
        <div class="sf-suggest-name">${p.name}</div>
        <div class="sf-suggest-tag">${p.tag}</div>
        <div class="sf-suggest-desc">${p.desc}</div>
        <div class="d-flex align-items-center gap-2 mt-1">
          <div class="sf-suggest-price">${formatPrice(p.price)}</div>
          <div class="sf-card-old">${formatPrice(p.oldPrice)}</div>
        </div>
        <div class="text-muted" style="font-size:9px;">${p.sold}</div>
      </div>
      <div>
        <div class="qty-control only-plus" data-id="${p.id}">
          <div class="qty-btn minus">-</div>
          <div class="qty-value">0</div>
          <div class="qty-btn plus">+</div>
        </div>
      </div>
    </div>
  `).join("");
}

// ========== CART LOGIC ==========

const cart = {}; // { id: { id, name, price, qty } }

function updateCartUI() {
  let totalQty = 0;
  let totalPrice = 0;

  Object.values(cart).forEach(item => {
    totalQty += item.qty;
    totalPrice += item.qty * item.price;
  });

  const badge = document.getElementById("cart-badge");
  const bottomOrderCount = document.getElementById("bottom-order-count");
  const bottomOrderTotal = document.getElementById("bottom-order-total");

  if (badge) badge.textContent = totalQty;
  if (bottomOrderCount) bottomOrderCount.textContent = totalQty;
  if (bottomOrderTotal) {
    bottomOrderTotal.textContent = totalQty ? formatPrice(totalPrice) : "0đ";
  }
}

function changeQty(id, delta) {
  const p = allProducts[id];
  if (!p) return;

  const current = cart[id]?.qty || 0;
  let next = current + delta;
  if (next < 0) next = 0;

  if (next === 0) {
    delete cart[id];
  } else {
    cart[id] = {
      id: p.id,
      name: p.name,
      price: p.price,
      qty: next
    };
  }

  // Cập nhật tất cả control có cùng data-id
  document.querySelectorAll(`.qty-control[data-id="${id}"]`).forEach(ctrl => {
    const valEl = ctrl.querySelector(".qty-value");
    if (!valEl) return;

    if (next > 0) {
      ctrl.classList.remove("only-plus");
      valEl.textContent = String(next);
    } else {
      ctrl.classList.add("only-plus");
      valEl.textContent = "0";
    }
  });

  updateCartUI();

  // Nếu modal đang mở thì render lại
  const cartModal = document.getElementById("sf-cart-modal");
  if (cartModal && cartModal.classList.contains("show")) {
    renderCartModal();
  }
}

function renderCartModal() {
  const body = document.getElementById("sf-cart-modal-body");
  const checkoutBtn = document.getElementById("sf-cart-modal-checkout-btn");
  if (!body || !checkoutBtn) return;

  const items = Object.values(cart);

  if (!items.length) {
    body.innerHTML = `
      <div class="sf-cart-empty">
        Giỏ hàng của anh/chị đang trống.<br>
        Hãy chọn thêm sản phẩm ngon - rẻ tại Sendo Farm nhé!
      </div>
    `;
    checkoutBtn.querySelector("span:first-child").textContent = "Đặt mua (0)";
    checkoutBtn.querySelector(".sf-cart-checkout-total").textContent = "0đ";
    checkoutBtn.classList.add("disabled");
    return;
  }

  let totalQty = 0;
  let totalPrice = 0;

  body.innerHTML = items.map(item => {
    const p = allProducts[item.id];
    const img = p?.img || "placeholder.jpg";
    totalQty += item.qty;
    totalPrice += item.qty * item.price;

    return `
      <div class="sf-cart-row" data-id="${item.id}">
        <div class="sf-cart-img">
          <img src="${img}" alt="${item.name}">
        </div>
        <div class="sf-cart-info">
          <div class="sf-cart-name">${item.name}</div>
          <div class="sf-cart-prices">
            <div class="sf-cart-price">${formatPrice(item.price)}</div>
          </div>
          <div class="sf-cart-qty">
            <div class="qty-btn minus">-</div>
            <div class="qty-value">${item.qty}</div>
            <div class="qty-btn plus">+</div>
            <button class="sf-cart-delete" aria-label="Xóa sản phẩm">
              <i class="fa-regular fa-trash-can"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  checkoutBtn.querySelector("span:first-child").textContent = `Đặt mua (${totalQty})`;
  checkoutBtn.querySelector(".sf-cart-checkout-total").textContent = formatPrice(totalPrice);
  checkoutBtn.classList.remove("disabled");
}

function openCartModal() {
  const modal = document.getElementById("sf-cart-modal");
  if (!modal) return;
  renderCartModal();
  modal.classList.add("show");
  document.body.classList.add("sf-modal-open");
}

function closeCartModal() {
  const modal = document.getElementById("sf-cart-modal");
  if (!modal) return;
  modal.classList.remove("show");
  document.body.classList.remove("sf-modal-open");
}

// ========== CATEGORY MODAL ==========

function renderCategoryModal() {
  const body = document.getElementById("sf-category-modal-body");
  if (!body) return;
  body.innerHTML = categoryModalItems.map(c => `
    <div class="sf-cat-modal-item">
      <div class="sf-cat-modal-img">
        <img src="${c.img}" alt="${c.name}">
      </div>
      <div class="sf-cat-modal-name">${c.name}</div>
    </div>
  `).join("");
}

function openCategoryModal() {
  const modal = document.getElementById("sf-category-modal");
  if (!modal) return;
  modal.classList.add("show");
  document.body.classList.add("sf-modal-open");
}

function closeCategoryModal() {
  const modal = document.getElementById("sf-category-modal");
  if (!modal) return;
  modal.classList.remove("show");
  document.body.classList.remove("sf-modal-open");
}

// ========== COUNTDOWN FLASH SALE ==========

function startCountdown() {
  const el = document.getElementById("flash-countdown");
  if (!el) return;

  const endTime = Date.now() + 6 * 60 * 60 * 1000; // 6h demo

  function tick() {
    const diff = endTime - Date.now();
    if (diff <= 0) {
      el.textContent = "00:00:00";
      return;
    }
    const totalSec = Math.floor(diff / 1000);
    const h = String(Math.floor(totalSec / 3600)).padStart(2, "0");
    const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
    const s = String(totalSec % 60).padStart(2, "0");
    el.textContent = `${h}:${m}:${s}`;
    requestAnimationFrame(tick);
  }

  tick();
}

// ========== BANNER SLIDER ==========

function initBannerSlider() {
  const slider = document.getElementById("sf-banner-slider");
  if (!slider) return;

  const items = slider.querySelectorAll(".sf-banner-item");
  const dots = slider.querySelectorAll(".sf-banner-dot");
  if (!items.length) return;

  let current = 0;

  function showBanner(index) {
    items.forEach((item, i) => item.classList.toggle("active", i === index));
    dots.forEach((dot, i) => dot.classList.toggle("active", i === index));
    current = index;
  }

  setInterval(() => {
    const next = (current + 1) % items.length;
    showBanner(next);
  }, 3000);

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => showBanner(i));
  });
}

// ========== SEARCH REALTIME ==========

function filterProducts(keyword) {
  const kw = keyword.trim().toLowerCase();
  const flashCards = document.querySelectorAll("#sf-flash-list .sf-card");
  const dealCards = document.querySelectorAll("#sf-deal-list .sf-card");
  const suggestItems = document.querySelectorAll("#sf-suggest-list .sf-suggest-item");

  [...flashCards, ...dealCards, ...suggestItems].forEach(el => {
    const name = (el.dataset.name || "").toLowerCase();
    el.style.display = !kw || name.includes(kw) ? "" : "none";
  });
}

function initSearch() {
  const input = document.querySelector(".sf-search-input");
  if (!input) return;

  input.addEventListener("input", () => {
    filterProducts(input.value);
  });
}

// ========== BOTTOM NAV & MODAL EVENTS ==========

function initBottomNavAndModals() {
  const bottomItems = document.querySelectorAll(".sf-bottom-item");
  bottomItems.forEach(item => {
    item.addEventListener("click", () => {
      bottomItems.forEach(i => i.classList.remove("active"));
      item.classList.add("active");

      const tab = item.dataset.tab;
      if (tab === "category") {
        openCategoryModal();
      } else if (tab === "cart") {
        openCartModal();
      }
    });
  });

  const bottomOrder = document.querySelector(".sf-bottom-order");
  if (bottomOrder) {
    bottomOrder.addEventListener("click", () => {
      if (!Object.keys(cart).length) {
        alert("Giỏ hàng đang trống, hãy chọn sản phẩm trước nhé!");
        return;
      }
      openCartModal();
    });
  }

  // Đóng category modal
  const catCloseTop = document.getElementById("sf-cat-close");
  const catCloseBottom = document.getElementById("sf-cat-close-bottom");
  if (catCloseTop) catCloseTop.addEventListener("click", closeCategoryModal);
  if (catCloseBottom) catCloseBottom.addEventListener("click", closeCategoryModal);

  const categoryModal = document.getElementById("sf-category-modal");
  if (categoryModal) {
    categoryModal.addEventListener("click", (e) => {
      if (e.target.id === "sf-category-modal") {
        closeCategoryModal();
      }
    });
  }

  // Đóng cart modal khi click overlay
  const cartModal = document.getElementById("sf-cart-modal");
  if (cartModal) {
    cartModal.addEventListener("click", (e) => {
      if (e.target.id === "sf-cart-modal") {
        closeCartModal();
      }
    });
  }

  // Nút đóng cart modal
  document.querySelectorAll('[data-close="cart"], .sf-cart-close').forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeCartModal();
    });
  });

  // Checkout demo
  const checkoutBtn = document.getElementById("sf-cart-modal-checkout-btn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", (e) => {
      e.preventDefault();
      if (!Object.keys(cart).length) return;
      alert("Đây là bản demo. Tại đây sẽ chuyển sang trang thanh toán.");
    });
  }

  // ESC đóng modal
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCategoryModal();
      closeCartModal();
    }
  });
}

// ========== GLOBAL EVENT: +/- & DELETE ==========

document.addEventListener("click", (e) => {
  const plus = e.target.closest(".qty-btn.plus");
  const minus = e.target.closest(".qty-btn.minus");
  const del = e.target.closest(".sf-cart-delete");

  if (plus) {
    const ctrl = plus.closest(".qty-control");
    if (!ctrl) return;
    const id = parseInt(ctrl.dataset.id, 10);
    if (!isNaN(id)) changeQty(id, 1);
  }

  if (minus) {
    const ctrl = minus.closest(".qty-control");
    if (!ctrl) return;
    const id = parseInt(ctrl.dataset.id, 10);
    if (!isNaN(id)) changeQty(id, -1);
  }

  if (del) {
    const row = del.closest("[data-id]");
    if (!row) return;
    const id = parseInt(row.dataset.id, 10);
    if (!isNaN(id)) changeQty(id, -9999);
  }
});

// ========== INIT ==========

window.addEventListener("load", () => {
  adjustMainOffset();
  renderFlash();
  renderDeal();
  renderSuggest();
  updateCartUI();
  startCountdown();
  initBannerSlider();
  renderCategoryModal();
  initSearch();
  initBottomNavAndModals();
});

window.addEventListener("resize", adjustMainOffset);