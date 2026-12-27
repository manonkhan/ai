// ==========================================
// MANON AI STORE CONFIGURATION
// ==========================================
const STORE_CONFIG = {
  ownerName: "Manon Khan",
  businessName: "SpineCreatives",
  // WhatsApp number in international format (Bangladesh +880 + 1741955718)
  whatsappNumber: "8801741955718",
  serviceFeeRate: 0.09, // 9% flat service & conversion fee
  currencies: {
    USD: { symbol: "$", rate: 1, decimals: 2, label: "USD" },
    BDT: { symbol: "৳", rate: 122, decimals: 0, label: "BDT" },
    INR: { symbol: "₹", rate: 86, decimals: 0, label: "INR" },
    PKR: { symbol: "Rs ", rate: 279, decimals: 0, label: "PKR" },
    EUR: { symbol: "€", rate: 0.93, decimals: 2, label: "EUR" },
    GBP: { symbol: "£", rate: 0.79, decimals: 2, label: "GBP" },
    AED: { symbol: "AED ", rate: 3.67, decimals: 2, label: "AED" }
  }
};

// State
let activeCategory = "All";
let searchQuery = "";
let activeCurrency = "BDT";
let selectedProduct = null;
let rateStatusLabel = "Live";

// DOM Elements
const productGrid = document.getElementById("productGrid");
const categoryPills = document.getElementById("categoryPills");
const searchInput = document.getElementById("searchInput");
const currencySelect = document.getElementById("currencySelect");
const rateInfo = document.getElementById("rateInfo");
const refreshRateBtn = document.getElementById("refreshRateBtn");
const rateLiveDot = document.getElementById("rateLiveDot");
const resultsCount = document.getElementById("resultsCount");
const activeCurrencyLabel = document.getElementById("activeCurrencyLabel");
const emptyState = document.getElementById("emptyState");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");

// Modal Elements
const orderModal = document.getElementById("orderModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const orderForm = document.getElementById("orderForm");
const modalProductIcon = document.getElementById("modalProductIcon");
const modalProductCategory = document.getElementById("modalProductCategory");
const modalTitle = document.getElementById("modalTitle");
const modalProductBilling = document.getElementById("modalProductBilling");
const breakdownBase = document.getElementById("breakdownBase");
const breakdownFee = document.getElementById("breakdownFee");
const breakdownCurrency = document.getElementById("breakdownCurrency");
const breakdownTotal = document.getElementById("breakdownTotal");
const breakdownUsdNote = document.getElementById("breakdownUsdNote");

// Helpers
function formatMoney(amount, currencyCode) {
  const cfg = STORE_CONFIG.currencies[currencyCode];
  const rounded = cfg.decimals === 0 ? Math.round(amount) : amount.toFixed(cfg.decimals);
  return `${cfg.symbol}${Number(rounded).toLocaleString("en-US", {
    minimumFractionDigits: cfg.decimals,
    maximumFractionDigits: cfg.decimals
  })}`;
}

function calculatePricing(baseUsd) {
  const feeUsd = baseUsd * STORE_CONFIG.serviceFeeRate;
  const totalUsd = baseUsd + feeUsd;
  const rate = STORE_CONFIG.currencies[activeCurrency].rate;
  const totalLocal = totalUsd * rate;
  return { baseUsd, feeUsd, totalUsd, totalLocal };
}

function getIconUrl(domain) {
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`;
}

function renderIconMarkup(p) {
  return `
    <img
      src="${getIconUrl(p.domain)}"
      alt="${p.name} official icon"
      loading="lazy"
      onerror="this.parentElement.classList.add('fallback-active'); this.parentElement.style.background='${p.color}';"
    />
    <span class="icon-fallback">${p.iconText}</span>
  `;
}

function buildWhatsAppUrl(message) {
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

// Render Categories
function renderCategories() {
  const categories = ["All", ...new Set(window.AI_PRODUCTS.map((p) => p.category))];
  categoryPills.innerHTML = categories
    .map((cat) => {
      const count =
        cat === "All"
          ? window.AI_PRODUCTS.length
          : window.AI_PRODUCTS.filter((p) => p.category === cat).length;
      const isActive = cat === activeCategory ? "active" : "";
      return `<button class="pill ${isActive}" data-category="${cat}">${cat} (${count})</button>`;
    })
    .join("");
}

// Render Products
function renderProducts() {
  const q = searchQuery.trim().toLowerCase();
  const filtered = window.AI_PRODUCTS.filter((p) => {
    const matchCategory = activeCategory === "All" || p.category === activeCategory;
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return matchCategory && matchSearch;
  });

  resultsCount.textContent = `Showing ${filtered.length} of ${window.AI_PRODUCTS.length} AI products`;
  activeCurrencyLabel.textContent = activeCurrency;

  const cfg = STORE_CONFIG.currencies[activeCurrency];
  rateInfo.textContent =
    activeCurrency === "USD"
      ? "100% Official USD • +9% fee"
      : `1 USD = ${cfg.rate.toFixed(2)} ${activeCurrency} • ${rateStatusLabel} • +9% fee`;

  if (filtered.length === 0) {
    productGrid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  productGrid.innerHTML = filtered
    .map((p) => {
      const { totalUsd, totalLocal } = calculatePricing(p.usd);
      const formattedTotal = formatMoney(totalLocal, activeCurrency);
      const badgeHtml = p.popular
        ? `<span class="badge popular">Popular</span>`
        : `<span class="badge">${p.billing}</span>`;

      return `
        <article class="product-card">
          <div>
            <div class="card-top">
              <div class="product-icon">${renderIconMarkup(p)}</div>
              ${badgeHtml}
            </div>
            <div class="card-body">
              <div class="card-category">${p.category} • 100% Official</div>
              <h3>${p.name}</h3>
              <p class="card-desc">${p.desc}</p>
            </div>
          </div>

          <div class="card-footer">
            <div class="price-block">
              <span class="price-main">${formattedTotal}</span>
              <span class="price-sub">$${p.usd.toFixed(2)} + 9% ($${totalUsd.toFixed(2)})</span>
            </div>
            <button class="buy-btn" data-id="${p.id}">Buy Now</button>
          </div>
        </article>
      `;
    })
    .join("");
}

// Modal Open / Close
function openOrderModal(productId) {
  const product = window.AI_PRODUCTS.find((p) => p.id === Number(productId));
  if (!product) return;

  selectedProduct = product;
  const { baseUsd, feeUsd, totalUsd, totalLocal } = calculatePricing(product.usd);

  modalProductIcon.className = "product-icon modal-icon";
  modalProductIcon.style.background = "";
  modalProductIcon.innerHTML = renderIconMarkup(product);
  modalProductCategory.textContent = `${product.category} • 100% Official`;
  modalTitle.textContent = product.name;
  modalProductBilling.textContent = `${product.billing} Official Subscription`;

  breakdownBase.textContent = `$${baseUsd.toFixed(2)}`;
  breakdownFee.textContent = `+$${feeUsd.toFixed(2)}`;
  breakdownCurrency.textContent = activeCurrency;
  breakdownTotal.textContent = formatMoney(totalLocal, activeCurrency);
  breakdownUsdNote.textContent = `Total in USD: $${totalUsd.toFixed(2)}`;

  orderModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeOrderModal() {
  orderModal.classList.add("hidden");
  document.body.style.overflow = "";
  selectedProduct = null;
}

// Event Listeners
categoryPills.addEventListener("click", (e) => {
  const btn = e.target.closest(".pill");
  if (!btn) return;
  activeCategory = btn.dataset.category;
  renderCategories();
  renderProducts();
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

currencySelect.addEventListener("change", (e) => {
  activeCurrency = e.target.value;
  renderProducts();
  if (selectedProduct) {
    openOrderModal(selectedProduct.id);
  }
});

resetFiltersBtn.addEventListener("click", () => {
  activeCategory = "All";
  searchQuery = "";
  searchInput.value = "";
  renderCategories();
  renderProducts();
});

productGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".buy-btn");
  if (!btn) return;
  openOrderModal(btn.dataset.id);
});

closeModalBtn.addEventListener("click", closeOrderModal);

orderModal.addEventListener("click", (e) => {
  if (e.target === orderModal) closeOrderModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !orderModal.classList.contains("hidden")) {
    closeOrderModal();
  }
});

orderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!selectedProduct) return;

  const customerName = document.getElementById("customerName").value.trim();
  const customerEmail = document.getElementById("customerEmail").value.trim();
  const planType = document.getElementById("planType").value;
  const paymentMethod = document.getElementById("paymentMethod").value;
  const orderNotes = document.getElementById("orderNotes").value.trim();

  const { baseUsd, feeUsd, totalUsd, totalLocal } = calculatePricing(selectedProduct.usd);
  const formattedTotal = formatMoney(totalLocal, activeCurrency);

  const lines = [
    `Hello ${STORE_CONFIG.ownerName}! I want to order an AI subscription:`,
    ``,
    `*Product:* ${selectedProduct.name} (100% Official - ${selectedProduct.billing})`,
    `*Official Price:* $${baseUsd.toFixed(2)}`,
    `*Service Fee (9%):* +$${feeUsd.toFixed(2)} ($${totalUsd.toFixed(2)} USD)`,
    `*Total (${activeCurrency}):* ${formattedTotal}`,
    ``,
    `*Name:* ${customerName}`,
    `*Activation Email:* ${customerEmail}`,
    `*Account Type:* ${planType}`,
    `*Payment Method:* ${paymentMethod}`
  ];

  if (orderNotes) {
    lines.push(`*Notes:* ${orderNotes}`);
  }

  lines.push(``, `Please share payment details to activate. Thanks!`);

  const url = buildWhatsAppUrl(lines.join("\n"));
  window.open(url, "_blank", "noopener,noreferrer");
  closeOrderModal();
});

// Header & Footer direct WhatsApp support buttons
function openGeneralWhatsApp(e) {
  e.preventDefault();
  const url = buildWhatsAppUrl(
    `Hello ${STORE_CONFIG.ownerName}! I have a question about ordering an AI subscription from ${STORE_CONFIG.businessName}.`
  );
  window.open(url, "_blank", "noopener,noreferrer");
}

document.getElementById("headerWhatsappBtn").addEventListener("click", openGeneralWhatsApp);
document.getElementById("footerWhatsappLink").addEventListener("click", openGeneralWhatsApp);

// Real-Time Dollar Rate Updating Meter
async function fetchLiveUsdRates(isManual = false) {
  if (isManual && refreshRateBtn) {
    refreshRateBtn.classList.add("spinning");
  }
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD");
    if (!res.ok) throw new Error("Rate fetch failed");
    const data = await res.json();
    if (data && data.rates) {
      ["BDT", "INR", "PKR", "EUR", "GBP", "AED"].forEach((code) => {
        if (typeof data.rates[code] === "number") {
          STORE_CONFIG.currencies[code].rate = data.rates[code];
        }
      });
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      rateStatusLabel = `Live (${hh}:${mm})`;
      if (rateLiveDot) rateLiveDot.style.background = "var(--whatsapp)";
      renderProducts();
      if (selectedProduct) openOrderModal(selectedProduct.id);
    }
  } catch (err) {
    rateStatusLabel = "Standard";
    renderProducts();
  } finally {
    if (refreshRateBtn) {
      setTimeout(() => refreshRateBtn.classList.remove("spinning"), 400);
    }
  }
}

if (refreshRateBtn) {
  refreshRateBtn.addEventListener("click", () => fetchLiveUsdRates(true));
}

// Initial Render + Live Rate Sync (every 60s)
renderCategories();
renderProducts();
fetchLiveUsdRates(false);
setInterval(() => fetchLiveUsdRates(false), 60000);
