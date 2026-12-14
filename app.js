document.addEventListener("DOMContentLoaded", () => {
  const CFG = window.KAMALAI_CONFIG || {
    storeName: "Kamalai Medical",
    phoneDisplay: "+91 83083 36602",
    whatsappNumber: "918308336602",
    upiId: "8308336602@ybl",
    upiPayeeName: "Kamalai Medical",
    address: "In front of Panachi Taki, R K Colony Rd, Tilekar Nagar, Yewale Wadi, Katraj, Pune, Maharashtra 411048",
    deliveryZone: "Tilekar Nagar, Kondhwa Budruk & nearby areas",
    openHour: 11,
    closeHour: 23,
    freeDeliveryThreshold: 149,
    standardDeliveryFee: 20
  };

  const CART_KEY = "kamalai_medical_cart_v2";
  const CUSTOM_ITEMS_KEY = "kamalai_medical_custom_items_v1";
  const CUSTOMER_KEY = "kamalai_medical_checkout_v2";
  const USER_KEY = "kamalai_medical_user_v1";
  const ORDERS_KEY = "kamalai_medical_orders_v1";

  const products = Array.isArray(window.KAMALAI_PRODUCTS) ? window.KAMALAI_PRODUCTS : [];
  let activeCategory = "All";
  let searchQuery = "";
  let activeQuickViewId = null;
  let lastRenderedQrKey = "";

  let cart = loadJson(CART_KEY, {});
  let customItems = loadJson(CUSTOM_ITEMS_KEY, {});
  let userAccount = loadJson(USER_KEY, null);
  let orderHistory = loadJson(ORDERS_KEY, []);
  if (!Array.isArray(orderHistory)) orderHistory = [];

  let checkoutDraft = loadJson(CUSTOMER_KEY, {
    orderType: "Home Delivery",
    name: "",
    phone: "",
    address: "",
    landmark: "",
    paymentMethod: "UPI on Delivery",
    utr: ""
  });

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed !== null && typeof parsed === "object" ? parsed : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore storage quota errors
    }
  }

  function formatINR(val) {
    return `₹${val}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getItemById(id) {
    return products.find((p) => p.id === id) || customItems[id] || null;
  }

  // ------------------------------------------------------------------------
  // 1. Live Open / Closed Store Status Badge (11:00 AM - 11:00 PM)
  // ------------------------------------------------------------------------
  function updateStoreStatusBadge() {
    const badge = document.getElementById("store-status-badge");
    const textEl = document.getElementById("store-status-text");
    if (!badge || !textEl) return;

    const now = new Date();
    const hour = now.getHours();
    const isOpen = hour >= CFG.openHour && hour < CFG.closeHour;

    badge.classList.toggle("is-closed", !isOpen);
    textEl.textContent = isOpen
      ? "Open Now • Closes 11:00 PM"
      : "Closed • Opens 11:00 AM";
  }

  // ------------------------------------------------------------------------
  // 2. Storefront Grid, Search, Category Pills & CSS Packshot Fallback
  // ------------------------------------------------------------------------
  const productsGrid = document.getElementById("products-grid");
  const searchInput = document.getElementById("product-search");
  const clearSearchBtn = document.getElementById("clear-search");
  const resetSearchBtn = document.getElementById("reset-search-btn");
  const searchStatus = document.getElementById("search-status");
  const emptySearchBox = document.getElementById("empty-search");
  const pillButtons = Array.from(document.querySelectorAll(".pill-btn"));

  const CATEGORY_THEMES = {
    "Fever/Pain/Cold": "theme-fever",
    "Acidity/Stomach": "theme-acidity",
    "Vitamins/Supplements": "theme-vitamins",
    "Diabetes/BP/Devices": "theme-devices",
    "First Aid": "theme-firstaid",
    "Skin/Baby/Personal Care": "theme-skin"
  };

  function getCategoryTheme(category) {
    return CATEGORY_THEMES[category] || "theme-fever";
  }

  function buildQtyActionHtml(product) {
    const qty = cart[product.id] || 0;
    if (qty > 0) {
      return `
        <div class="qty-stepper" data-product-id="${escapeHtml(product.id)}">
          <button type="button" class="stepper-btn js-dec-qty" data-id="${escapeHtml(product.id)}" aria-label="Decrease quantity of ${escapeHtml(product.name)}">&minus;</button>
          <span class="stepper-qty" aria-live="polite">${qty}</span>
          <button type="button" class="stepper-btn js-inc-qty" data-id="${escapeHtml(product.id)}" aria-label="Increase quantity of ${escapeHtml(product.name)}">+</button>
        </div>
      `;
    }
    return `
      <button type="button" class="add-to-cart-btn js-add-cart" data-id="${escapeHtml(product.id)}">
        Add to Cart
      </button>
    `;
  }

  function getFilteredProducts() {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      const catOk = activeCategory === "All" || item.category === activeCategory;
      const searchOk =
        q === "" ||
        item.name.toLowerCase().includes(q) ||
        (item.brand && item.brand.toLowerCase().includes(q)) ||
        item.packSize.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }

  function attachProductImageFallbacks() {
    if (!productsGrid) return;
    productsGrid.querySelectorAll("img.product-img").forEach((img) => {
      const showLoaded = () => img.classList.add("is-loaded");
      const showFallback = () => {
        img.classList.remove("is-loaded");
        img.hidden = true;
      };
      img.addEventListener("load", showLoaded, { once: true });
      img.addEventListener("error", showFallback, { once: true });
      if (img.complete) {
        if (img.naturalWidth > 0) showLoaded();
        else showFallback();
      }
    });
  }

  function renderProducts() {
    if (!productsGrid) return;
    const filtered = getFilteredProducts();

    if (clearSearchBtn) clearSearchBtn.hidden = searchQuery.trim().length === 0;
    if (emptySearchBox) emptySearchBox.hidden = filtered.length > 0;

    if (searchStatus) {
      const catLabel = activeCategory === "All" ? "all categories" : activeCategory;
      searchStatus.textContent =
        searchQuery.trim() === ""
          ? `Showing ${filtered.length} product${filtered.length === 1 ? "" : "s"} in ${catLabel}`
          : `Showing ${filtered.length} result${filtered.length === 1 ? "" : "s"} for "${searchQuery.trim()}" in ${catLabel}`;
    }

    productsGrid.innerHTML = filtered
      .map((item) => {
        const discountPct =
          item.mrp > item.price ? Math.round(((item.mrp - item.price) / item.mrp) * 100) : 0;
        const rxBadge = item.rxRequired
          ? `<span class="rx-badge is-rx">Rx Required</span>`
          : `<span class="rx-badge is-otc">OTC</span>`;

        return `
          <article class="product-card" data-id="${escapeHtml(item.id)}" tabindex="0" aria-label="${escapeHtml(item.name)} — Click for quick view">
            <div class="product-visual ${getCategoryTheme(item.category)}">
              ${rxBadge}
              <img
                src="${escapeHtml(item.image)}"
                alt="${escapeHtml(item.name)}"
                class="product-img"
                loading="lazy"
              />
              <div class="packshot-fallback">
                <span class="packshot-accent-bar" aria-hidden="true"></span>
                <span class="packshot-brand">${escapeHtml(item.brand)}</span>
                <strong class="packshot-title">${escapeHtml(item.name)}</strong>
                <span class="packshot-pack">${escapeHtml(item.packSize)}</span>
                <span class="packshot-cat">${escapeHtml(item.category)}</span>
              </div>
            </div>
            <div class="product-info">
              <span class="product-brand-line">${escapeHtml(item.brand)}</span>
              <h3 class="product-name">${escapeHtml(item.name)}</h3>
              <p class="product-pack">${escapeHtml(item.packSize)}</p>
              <div class="product-pricing">
                <span class="product-price">${formatINR(item.price)}</span>
                ${item.mrp > item.price ? `<span class="product-mrp">${formatINR(item.mrp)}</span>` : ""}
                ${discountPct > 0 ? `<span class="product-discount">${discountPct}% OFF</span>` : ""}
              </div>
              ${buildQtyActionHtml(item)}
            </div>
          </article>
        `;
      })
      .join("");

    attachProductImageFallbacks();
  }

  pillButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.category || "All";
      pillButtons.forEach((b) => {
        const isAct = b === btn;
        b.classList.toggle("is-active", isAct);
        b.setAttribute("aria-selected", String(isAct));
      });
      renderProducts();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderProducts();
    });
  }

  function resetFilters() {
    searchQuery = "";
    activeCategory = "All";
    if (searchInput) searchInput.value = "";
    pillButtons.forEach((b) => {
      const isAll = b.dataset.category === "All";
      b.classList.toggle("is-active", isAll);
      b.setAttribute("aria-selected", String(isAll));
    });
    renderProducts();
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      searchQuery = "";
      if (searchInput) {
        searchInput.value = "";
        searchInput.focus();
      }
      renderProducts();
    });
  }
  if (resetSearchBtn) resetSearchBtn.addEventListener("click", resetFilters);

  if (productsGrid) {
    productsGrid.addEventListener("click", (e) => {
      const addBtn = e.target.closest(".js-add-cart");
      const incBtn = e.target.closest(".js-inc-qty");
      const decBtn = e.target.closest(".js-dec-qty");

      if (addBtn) return updateCartItem(addBtn.dataset.id, 1);
      if (incBtn) return updateCartItem(incBtn.dataset.id, 1);
      if (decBtn) return updateCartItem(decBtn.dataset.id, -1);

      const card = e.target.closest(".product-card");
      if (card && card.dataset.id) openQuickView(card.dataset.id);
    });

    productsGrid.addEventListener("keydown", (e) => {
      if ((e.key !== "Enter" && e.key !== " ") || e.target.closest("button")) return;
      const card = e.target.closest(".product-card");
      if (card && card.dataset.id) {
        e.preventDefault();
        openQuickView(card.dataset.id);
      }
    });
  }

  // ------------------------------------------------------------------------
  // 3. Manual Unlisted Medicine Bar ("Can't find your medicine?")
  // ------------------------------------------------------------------------
  const manualForm = document.getElementById("manual-medicine-form");
  const manualMedName = document.getElementById("manual-med-name");
  const manualMedPack = document.getElementById("manual-med-pack");
  const manualFeedback = document.getElementById("manual-bar-feedback");

  if (manualForm) {
    manualForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = manualMedName ? manualMedName.value.trim() : "";
      const pack = manualMedPack ? manualMedPack.value.trim() : "";

      if (!name) {
        if (manualFeedback) {
          manualFeedback.textContent = "Please enter the medicine name to add it to your cart.";
          manualFeedback.style.color = "#be123c";
          manualFeedback.hidden = false;
        }
        if (manualMedName) manualMedName.focus();
        return;
      }

      const id = `custom-${Date.now()}`;
      customItems[id] = {
        id,
        name,
        brand: "Custom Request",
        packSize: pack || "1 Pack / Strip",
        category: "Unlisted Medicine",
        price: 0,
        mrp: 0,
        isCustom: true,
        rxRequired: true
      };
      saveJson(CUSTOM_ITEMS_KEY, customItems);

      cart[id] = 1;
      saveJson(CART_KEY, cart);
      renderCart();

      if (manualMedName) manualMedName.value = "";
      if (manualMedPack) manualMedPack.value = "";
      if (manualFeedback) {
        manualFeedback.textContent = `Added "${name}" to your cart! Price will be confirmed on WhatsApp.`;
        manualFeedback.style.color = "#059669";
        manualFeedback.hidden = false;
      }
    });
  }

  // ------------------------------------------------------------------------
  // 4. Quick View Modal
  // ------------------------------------------------------------------------
  const qvBackdrop = document.getElementById("quick-view-backdrop");
  const qvModal = document.getElementById("quick-view-modal");
  const qvCloseBtn = document.getElementById("qv-close-btn");
  const qvMediaBox = document.getElementById("qv-media-box");
  const qvImage = document.getElementById("qv-image");
  const qvPackshotFallback = document.getElementById("qv-packshot-fallback");
  const qvFbBrand = document.getElementById("qv-fb-brand");
  const qvFbName = document.getElementById("qv-fb-name");
  const qvFbPack = document.getElementById("qv-fb-pack");
  const qvFbCat = document.getElementById("qv-fb-cat");
  const qvRxBadge = document.getElementById("qv-rx-badge");
  const qvCategory = document.getElementById("qv-category");
  const qvTitle = document.getElementById("qv-title");
  const qvBrandPack = document.getElementById("qv-brand-pack");
  const qvDescription = document.getElementById("qv-description");
  const qvPrice = document.getElementById("qv-price");
  const qvMrp = document.getElementById("qv-mrp");
  const qvDiscount = document.getElementById("qv-discount");
  const qvActionSlot = document.getElementById("qv-action-slot");
  const qvRxNote = document.getElementById("qv-rx-note");

  function renderQuickViewAction() {
    if (!activeQuickViewId || !qvActionSlot) return;
    const product = getItemById(activeQuickViewId);
    if (!product) return;
    qvActionSlot.innerHTML = buildQtyActionHtml(product);
  }

  function openQuickView(productId) {
    const product = products.find((p) => p.id === productId);
    if (!product || !qvModal || !qvBackdrop) return;

    activeQuickViewId = product.id;

    if (qvMediaBox) {
      qvMediaBox.className = `qv-media ${getCategoryTheme(product.category)}`;
    }

    if (qvImage && qvPackshotFallback) {
      qvImage.hidden = false;
      qvImage.classList.remove("is-loaded");
      if (qvFbBrand) qvFbBrand.textContent = product.brand;
      if (qvFbName) qvFbName.textContent = product.name;
      if (qvFbPack) qvFbPack.textContent = product.packSize;
      if (qvFbCat) qvFbCat.textContent = product.category;

      qvImage.onload = () => {
        qvImage.classList.add("is-loaded");
      };
      qvImage.onerror = () => {
        qvImage.classList.remove("is-loaded");
        qvImage.hidden = true;
      };
      qvImage.src = product.image;
      qvImage.alt = product.name;
    }

    if (qvRxBadge) {
      qvRxBadge.textContent = product.rxRequired ? "Rx Required" : "OTC";
      qvRxBadge.className = `rx-badge ${product.rxRequired ? "is-rx" : "is-otc"}`;
    }
    if (qvRxNote) qvRxNote.hidden = !product.rxRequired;
    if (qvCategory) qvCategory.textContent = product.category;
    if (qvTitle) qvTitle.textContent = product.name;
    if (qvBrandPack) qvBrandPack.textContent = `${product.brand} • ${product.packSize}`;
    if (qvDescription) qvDescription.textContent = product.description;

    const discountPct =
      product.mrp > product.price ? Math.round(((product.mrp - product.price) / product.mrp) * 100) : 0;
    if (qvPrice) qvPrice.textContent = formatINR(product.price);
    if (qvMrp) {
      qvMrp.textContent = formatINR(product.mrp);
      qvMrp.hidden = !(product.mrp > product.price);
    }
    if (qvDiscount) {
      qvDiscount.textContent = `${discountPct}% OFF`;
      qvDiscount.hidden = discountPct <= 0;
    }

    renderQuickViewAction();
    qvBackdrop.hidden = false;
    qvModal.hidden = false;
    document.body.classList.add("modal-open");
    if (qvCloseBtn) qvCloseBtn.focus();
  }

  function closeQuickView() {
    if (!qvModal || !qvBackdrop) return;
    qvModal.hidden = true;
    qvBackdrop.hidden = true;
    activeQuickViewId = null;
    document.body.classList.remove("modal-open");
  }

  if (qvCloseBtn) qvCloseBtn.addEventListener("click", closeQuickView);
  if (qvBackdrop) qvBackdrop.addEventListener("click", closeQuickView);
  if (qvActionSlot) {
    qvActionSlot.addEventListener("click", (e) => {
      const addBtn = e.target.closest(".js-add-cart");
      const incBtn = e.target.closest(".js-inc-qty");
      const decBtn = e.target.closest(".js-dec-qty");
      if (addBtn) updateCartItem(addBtn.dataset.id, 1);
      else if (incBtn) updateCartItem(incBtn.dataset.id, 1);
      else if (decBtn) updateCartItem(decBtn.dataset.id, -1);
    });
  }

  // ------------------------------------------------------------------------
  // 5. Customer Login Modal & My Account Drawer (localStorage)
  // ------------------------------------------------------------------------
  const accountTriggerBtn = document.getElementById("account-trigger-btn");
  const accountBtnLabel = document.getElementById("account-btn-label");
  const loginBackdrop = document.getElementById("login-backdrop");
  const loginModal = document.getElementById("login-modal");
  const loginCloseBtn = document.getElementById("login-close-btn");
  const loginForm = document.getElementById("login-form");
  const loginNameInput = document.getElementById("login-name");
  const loginPhoneInput = document.getElementById("login-phone");
  const loginAddressInput = document.getElementById("login-address");
  const loginLandmarkInput = document.getElementById("login-landmark");
  const loginError = document.getElementById("login-error");

  const accountBackdrop = document.getElementById("account-backdrop");
  const accountDrawer = document.getElementById("account-drawer");
  const accountCloseBtn = document.getElementById("account-close-btn");
  const accountUserMeta = document.getElementById("account-user-meta");
  const savedAddressesList = document.getElementById("saved-addresses-list");
  const addAddressForm = document.getElementById("add-address-form");
  const newAddressInput = document.getElementById("new-address-input");
  const newLandmarkInput = document.getElementById("new-landmark-input");
  const orderHistoryList = document.getElementById("order-history-list");
  const orderHistoryEmpty = document.getElementById("order-history-empty");
  const logoutBtn = document.getElementById("logout-btn");

  function openLoginModal() {
    if (!loginModal || !loginBackdrop) return;
    if (loginError) loginError.hidden = true;
    loginBackdrop.hidden = false;
    loginModal.hidden = false;
    document.body.classList.add("modal-open");
    if (loginNameInput) loginNameInput.focus();
  }

  function closeLoginModal() {
    if (!loginModal || !loginBackdrop) return;
    loginModal.hidden = true;
    loginBackdrop.hidden = true;
    document.body.classList.remove("modal-open");
  }

  function openAccountDrawer() {
    if (!accountDrawer || !accountBackdrop) return;
    renderAccountDrawer();
    accountBackdrop.hidden = false;
    accountDrawer.classList.add("is-open");
    accountDrawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
  }

  function closeAccountDrawer() {
    if (!accountDrawer || !accountBackdrop) return;
    accountDrawer.classList.remove("is-open");
    accountDrawer.setAttribute("aria-hidden", "true");
    accountBackdrop.hidden = true;
    document.body.classList.remove("drawer-open");
  }

  function syncAccountHeader() {
    if (!accountBtnLabel) return;
    if (userAccount && userAccount.name) {
      const firstName = userAccount.name.trim().split(/\s+/)[0];
      accountBtnLabel.textContent = `Hello, ${firstName}`;
    } else {
      accountBtnLabel.textContent = "Hello, Log in";
    }
  }

  function applyUserToCheckout(user) {
    if (!user) return;
    const defaultAddr =
      (Array.isArray(user.addresses) && user.addresses[user.defaultAddressIdx || 0]) || null;
    checkoutDraft.name = user.name || checkoutDraft.name;
    checkoutDraft.phone = user.phone || checkoutDraft.phone;
    if (defaultAddr) {
      checkoutDraft.address = defaultAddr.address;
      checkoutDraft.landmark = defaultAddr.landmark || "";
    }
    saveJson(CUSTOMER_KEY, checkoutDraft);
    hydrateCheckoutForm();
    syncCheckoutButtonUrl();
  }

  function renderAccountDrawer() {
    if (!userAccount) return;
    if (accountUserMeta) {
      accountUserMeta.textContent = `${userAccount.name} • ${userAccount.phone}`;
    }

    if (savedAddressesList) {
      const addrs = Array.isArray(userAccount.addresses) ? userAccount.addresses : [];
      const defaultIdx = userAccount.defaultAddressIdx || 0;
      savedAddressesList.innerHTML = addrs
        .map((a, idx) => {
          const isDef = idx === defaultIdx;
          return `
            <li class="saved-address-card ${isDef ? "is-default" : ""}">
              <strong>${isDef ? "Default Delivery Address" : `Saved Address #${idx + 1}`}</strong>
              <div>${escapeHtml(a.address)}${a.landmark ? ` (${escapeHtml(a.landmark)})` : ""}</div>
              <div class="saved-address-actions">
                ${
                  isDef
                    ? `<span class="delivery-status-tag is-free">Active Default</span>`
                    : `<button type="button" class="btn btn-outline btn-sm js-set-default-addr" data-idx="${idx}">Use This Address</button>`
                }
              </div>
            </li>
          `;
        })
        .join("");
    }

    if (orderHistoryList && orderHistoryEmpty) {
      orderHistoryEmpty.hidden = orderHistory.length > 0;
      orderHistoryList.innerHTML = orderHistory
        .map((ord) => {
          const itemsSummary = ord.items
            .map((it) => `${escapeHtml(it.name)} × ${it.qty}`)
            .join(", ");
          return `
            <li class="order-history-card">
              <div class="order-history-head">
                <span>${escapeHtml(ord.orderId)}</span>
                <span>${escapeHtml(ord.dateLabel)}</span>
              </div>
              <div class="order-history-items">${itemsSummary}</div>
              <div class="order-history-foot">
                <span><strong>${formatINR(ord.totalPayable)}</strong> • ${escapeHtml(ord.paymentMethod)}</span>
                <button type="button" class="btn btn-primary btn-sm js-reorder-btn" data-order-id="${escapeHtml(ord.orderId)}">
                  1-Click Reorder
                </button>
              </div>
            </li>
          `;
        })
        .join("");
    }
  }

  if (accountTriggerBtn) {
    accountTriggerBtn.addEventListener("click", () => {
      if (userAccount && userAccount.name) openAccountDrawer();
      else openLoginModal();
    });
  }

  if (loginCloseBtn) loginCloseBtn.addEventListener("click", closeLoginModal);
  if (loginBackdrop) loginBackdrop.addEventListener("click", closeLoginModal);
  if (accountCloseBtn) accountCloseBtn.addEventListener("click", closeAccountDrawer);
  if (accountBackdrop) accountBackdrop.addEventListener("click", closeAccountDrawer);

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (loginError) loginError.hidden = true;

      const name = loginNameInput ? loginNameInput.value.trim() : "";
      const phone = loginPhoneInput ? loginPhoneInput.value.trim() : "";
      const address = loginAddressInput ? loginAddressInput.value.trim() : "";
      const landmark = loginLandmarkInput ? loginLandmarkInput.value.trim() : "";

      if (!name || !phone || !address) {
        if (loginError) {
          loginError.textContent = "Please enter your Name, Mobile Number, and Default Delivery Address.";
          loginError.hidden = false;
        }
        return;
      }

      userAccount = {
        name,
        phone,
        defaultAddressIdx: 0,
        addresses: [{ address, landmark }]
      };
      saveJson(USER_KEY, userAccount);
      syncAccountHeader();
      applyUserToCheckout(userAccount);
      closeLoginModal();
      openAccountDrawer();
    });
  }

  if (addAddressForm) {
    addAddressForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!userAccount) return;
      const addr = newAddressInput ? newAddressInput.value.trim() : "";
      const lm = newLandmarkInput ? newLandmarkInput.value.trim() : "";
      if (!addr) return;

      if (!Array.isArray(userAccount.addresses)) userAccount.addresses = [];
      userAccount.addresses.push({ address: addr, landmark: lm });
      userAccount.defaultAddressIdx = userAccount.addresses.length - 1;
      saveJson(USER_KEY, userAccount);
      applyUserToCheckout(userAccount);
      if (newAddressInput) newAddressInput.value = "";
      if (newLandmarkInput) newLandmarkInput.value = "";
      renderAccountDrawer();
    });
  }

  if (savedAddressesList) {
    savedAddressesList.addEventListener("click", (e) => {
      const btn = e.target.closest(".js-set-default-addr");
      if (!btn || !userAccount) return;
      userAccount.defaultAddressIdx = Number(btn.dataset.idx) || 0;
      saveJson(USER_KEY, userAccount);
      applyUserToCheckout(userAccount);
      renderAccountDrawer();
    });
  }

  if (orderHistoryList) {
    orderHistoryList.addEventListener("click", (e) => {
      const btn = e.target.closest(".js-reorder-btn");
      if (!btn) return;
      const ord = orderHistory.find((o) => o.orderId === btn.dataset.orderId);
      if (!ord) return;

      ord.items.forEach((it) => {
        if (it.isCustom && !customItems[it.id]) {
          customItems[it.id] = {
            id: it.id,
            name: it.name,
            brand: "Custom Request",
            packSize: it.packSize || "1 Pack",
            price: 0,
            mrp: 0,
            isCustom: true,
            rxRequired: true
          };
          saveJson(CUSTOM_ITEMS_KEY, customItems);
        }
        if (getItemById(it.id)) {
          cart[it.id] = (cart[it.id] || 0) + it.qty;
        }
      });

      saveJson(CART_KEY, cart);
      renderProducts();
      renderCart();
      closeAccountDrawer();
      openCart();
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      userAccount = null;
      localStorage.removeItem(USER_KEY);
      syncAccountHeader();
      closeAccountDrawer();
    });
  }

  // ------------------------------------------------------------------------
  // 6. Cart Drawer, ₹149 Free Delivery Bar, Direct UPI QR & WhatsApp Checkout
  // ------------------------------------------------------------------------
  const cartToggleBtn = document.getElementById("cart-toggle-btn");
  const cartDrawer = document.getElementById("cart-drawer");
  const cartBackdrop = document.getElementById("cart-backdrop");
  const cartCloseBtn = document.getElementById("cart-close-btn");
  const cartBrowseBtn = document.getElementById("cart-browse-btn");
  const cartBadge = document.getElementById("cart-badge");
  const cartDrawerCount = document.getElementById("cart-drawer-count");
  const cartItemsList = document.getElementById("cart-items-list");
  const cartEmpty = document.getElementById("cart-empty");
  const cartCheckoutSection = document.getElementById("cart-checkout-section");
  const cartDrawerFooter = document.getElementById("cart-drawer-footer");
  const cartSubtotalEl = document.getElementById("cart-subtotal");
  const cartDeliveryStatusEl = document.getElementById("cart-delivery-status");
  const cartTotalPayableEl = document.getElementById("cart-total-payable");
  const deliveryProgressBox = document.getElementById("delivery-progress-box");
  const deliveryProgressText = document.getElementById("delivery-progress-text");
  const deliveryProgressBar = document.getElementById("delivery-progress-bar");
  const deliveryProgressFill = document.getElementById("delivery-progress-fill");
  const whatsappCheckoutBtn = document.getElementById("whatsapp-checkout-btn");
  const cartCheckoutError = document.getElementById("cart-checkout-error");

  const orderTypeInputs = Array.from(document.querySelectorAll('input[name="order-type"]'));
  const paymentMethodInputs = Array.from(document.querySelectorAll('input[name="payment-method"]'));
  const checkoutNameInput = document.getElementById("checkout-name");
  const checkoutPhoneInput = document.getElementById("checkout-phone");
  const checkoutAddressGroup = document.getElementById("checkout-address-group");
  const checkoutAddressInput = document.getElementById("checkout-address");
  const checkoutLandmarkInput = document.getElementById("checkout-landmark");
  const upiPaymentPanel = document.getElementById("upi-payment-panel");
  const upiQrCodeEl = document.getElementById("upi-qr-code");
  const upiPayableAmountEl = document.getElementById("upi-payable-amount");
  const payViaUpiAppLink = document.getElementById("pay-via-upi-app");
  const checkoutUtrInput = document.getElementById("checkout-utr");

  function getSelectedRadio(inputs, fallback) {
    const match = inputs.find((r) => r.checked);
    return match ? match.value : fallback;
  }

  function hydrateCheckoutForm() {
    if (checkoutNameInput) checkoutNameInput.value = checkoutDraft.name || "";
    if (checkoutPhoneInput) checkoutPhoneInput.value = checkoutDraft.phone || "";
    if (checkoutAddressInput) checkoutAddressInput.value = checkoutDraft.address || "";
    if (checkoutLandmarkInput) checkoutLandmarkInput.value = checkoutDraft.landmark || "";
    if (checkoutUtrInput) checkoutUtrInput.value = checkoutDraft.utr || "";

    orderTypeInputs.forEach((r) => {
      r.checked = r.value === (checkoutDraft.orderType || "Home Delivery");
    });
    paymentMethodInputs.forEach((r) => {
      r.checked = r.value === (checkoutDraft.paymentMethod || "UPI on Delivery");
    });
    syncAddressVisibility();
  }

  function persistCheckoutDraft() {
    checkoutDraft = {
      orderType: getSelectedRadio(orderTypeInputs, "Home Delivery"),
      name: checkoutNameInput ? checkoutNameInput.value.trim() : "",
      phone: checkoutPhoneInput ? checkoutPhoneInput.value.trim() : "",
      address: checkoutAddressInput ? checkoutAddressInput.value.trim() : "",
      landmark: checkoutLandmarkInput ? checkoutLandmarkInput.value.trim() : "",
      paymentMethod: getSelectedRadio(paymentMethodInputs, "UPI on Delivery"),
      utr: checkoutUtrInput ? checkoutUtrInput.value.trim() : ""
    };
    saveJson(CUSTOMER_KEY, checkoutDraft);
  }

  function syncAddressVisibility() {
    const orderType = getSelectedRadio(orderTypeInputs, "Home Delivery");
    const isDelivery = orderType === "Home Delivery";
    if (checkoutAddressGroup) checkoutAddressGroup.hidden = !isDelivery;
    if (checkoutAddressInput) checkoutAddressInput.required = isDelivery;
  }

  function openCart() {
    if (!cartDrawer || !cartBackdrop) return;
    cartBackdrop.hidden = false;
    cartDrawer.classList.add("is-open");
    cartDrawer.setAttribute("aria-hidden", "false");
    if (cartToggleBtn) cartToggleBtn.setAttribute("aria-expanded", "true");
    document.body.classList.add("drawer-open");
  }

  function closeCart() {
    if (!cartDrawer || !cartBackdrop) return;
    cartDrawer.classList.remove("is-open");
    cartDrawer.setAttribute("aria-hidden", "true");
    cartBackdrop.hidden = true;
    if (cartToggleBtn) cartToggleBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("drawer-open");
  }

  if (cartToggleBtn) cartToggleBtn.addEventListener("click", openCart);
  if (cartCloseBtn) cartCloseBtn.addEventListener("click", closeCart);
  if (cartBackdrop) cartBackdrop.addEventListener("click", closeCart);
  if (cartBrowseBtn) {
    cartBrowseBtn.addEventListener("click", () => {
      closeCart();
      const shopEl = document.getElementById("shop");
      if (shopEl) shopEl.scrollIntoView({ behavior: "smooth" });
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (qvModal && !qvModal.hidden) closeQuickView();
    else if (loginModal && !loginModal.hidden) closeLoginModal();
    else if (accountDrawer && accountDrawer.classList.contains("is-open")) closeAccountDrawer();
    else if (cartDrawer && cartDrawer.classList.contains("is-open")) closeCart();
  });

  function updateCartItem(productId, delta) {
    if (!productId) return;
    const item = getItemById(productId);
    if (!item) return;

    const nextQty = (cart[productId] || 0) + delta;
    if (nextQty <= 0) {
      delete cart[productId];
      if (customItems[productId]) {
        delete customItems[productId];
        saveJson(CUSTOM_ITEMS_KEY, customItems);
      }
    } else {
      cart[productId] = nextQty;
    }

    saveJson(CART_KEY, cart);
    renderProducts();
    renderQuickViewAction();
    renderCart();
  }

  function removeCartItem(productId) {
    if (!productId) return;
    delete cart[productId];
    if (customItems[productId]) {
      delete customItems[productId];
      saveJson(CUSTOM_ITEMS_KEY, customItems);
    }
    saveJson(CART_KEY, cart);
    renderProducts();
    renderQuickViewAction();
    renderCart();
  }

  function getCartEntries() {
    const entries = Object.keys(cart)
      .map((id) => {
        const product = getItemById(id);
        return product && cart[id] > 0 ? { product, qty: cart[id] } : null;
      })
      .filter(Boolean);

    if (entries.length !== Object.keys(cart).length) {
      const cleaned = {};
      entries.forEach(({ product, qty }) => {
        cleaned[product.id] = qty;
      });
      cart = cleaned;
      saveJson(CART_KEY, cart);
    }
    return entries;
  }

  function computeCartTotals(entries) {
    const orderType = getSelectedRadio(orderTypeInputs, "Home Delivery");
    const subtotal = entries.reduce(
      (sum, entry) => sum + (entry.product.isCustom ? 0 : entry.product.price * entry.qty),
      0
    );
    const hasCustomItems = entries.some((entry) => entry.product.isCustom);
    const deliveryFee =
      entries.length === 0 || orderType === "Store Pickup" || subtotal >= CFG.freeDeliveryThreshold
        ? 0
        : CFG.standardDeliveryFee;
    const totalPayable = subtotal + deliveryFee;
    return { orderType, subtotal, deliveryFee, totalPayable, hasCustomItems };
  }

  function updateDirectUpiPanel(totalPayable, hasCustomItems) {
    const paymentMethod = getSelectedRadio(paymentMethodInputs, "UPI on Delivery");
    const showUpi = paymentMethod === "Pay Online via UPI";

    if (upiPaymentPanel) upiPaymentPanel.hidden = !showUpi;
    if (!showUpi) return;

    const upiAmountPart = totalPayable > 0 ? `&am=${totalPayable}` : "";
    const upiUri = `upi://pay?pa=${encodeURIComponent(CFG.upiId)}&pn=${encodeURIComponent(CFG.upiPayeeName)}${upiAmountPart}&cu=INR`;

    if (upiPayableAmountEl) {
      upiPayableAmountEl.textContent =
        totalPayable > 0
          ? `${formatINR(totalPayable)}${hasCustomItems ? " (+ custom items)" : ""}`
          : "Confirm on WhatsApp";
    }
    if (payViaUpiAppLink) {
      payViaUpiAppLink.href = upiUri;
    }

    if (upiQrCodeEl && lastRenderedQrKey !== upiUri) {
      upiQrCodeEl.innerHTML = "";
      if (typeof window.QRCode === "function") {
        new window.QRCode(upiQrCodeEl, {
          text: upiUri,
          width: 110,
          height: 110,
          colorDark: "#09524e",
          colorLight: "#ffffff",
          correctLevel: window.QRCode.CorrectLevel.M
        });
        lastRenderedQrKey = upiUri;
      }
    }
  }

  function buildWhatsAppOrderUrl(entries, totals, orderId) {
    const name = checkoutNameInput ? checkoutNameInput.value.trim() : "";
    const phone = checkoutPhoneInput ? checkoutPhoneInput.value.trim() : "";
    const address = checkoutAddressInput ? checkoutAddressInput.value.trim() : "";
    const landmark = checkoutLandmarkInput ? checkoutLandmarkInput.value.trim() : "";
    const paymentMethod = getSelectedRadio(paymentMethodInputs, "UPI on Delivery");
    const utr = checkoutUtrInput ? checkoutUtrInput.value.trim() : "";

    const lines = [
      `Hello ${CFG.storeName}, New Order (${orderId}):`,
      "",
      `Customer Name: ${name || "Customer"}`,
      `Phone: ${phone || "N/A"}`,
      `Order Type: ${totals.orderType}`
    ];

    if (totals.orderType === "Home Delivery") {
      lines.push(`Delivery Address: ${address}`);
      if (landmark) lines.push(`Landmark: ${landmark}`);
    } else {
      lines.push(`Pickup Store: ${CFG.address}`);
    }

    lines.push(`Payment Mode: ${paymentMethod}`);
    if (paymentMethod === "Pay Online via UPI") {
      lines.push(`UPI ID: ${CFG.upiId}${utr ? ` | UTR: ${utr}` : " (Payment screenshot/UTR to follow)"}`);
    }

    lines.push("");
    lines.push("Order Items:");
    entries.forEach(({ product, qty }, idx) => {
      const rxTag = product.rxRequired ? " [Rx]" : "";
      const priceLabel = product.isCustom
        ? "Price to confirm"
        : `₹${product.price * qty}`;
      lines.push(`${idx + 1}. ${product.name}${rxTag} (${product.packSize}) x ${qty} = ${priceLabel}`);
    });

    lines.push("");
    lines.push(`Item Subtotal: ₹${totals.subtotal}${totals.hasCustomItems ? " (+ custom items)" : ""}`);
    lines.push(
      totals.orderType === "Store Pickup"
        ? "Delivery: Store Pickup (₹0)"
        : totals.deliveryFee === 0
          ? "Delivery: FREE Delivery (Order above ₹149)"
          : `Delivery: ₹${totals.deliveryFee} (Standard delivery below ₹149)`
    );
    lines.push(`Total Payable: ₹${totals.totalPayable}${totals.hasCustomItems ? " (+ custom items)" : ""}`);

    return `https://wa.me/${CFG.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  function syncCheckoutButtonUrl(previewOrderId = "KM-ORDER") {
    const entries = getCartEntries();
    const totals = computeCartTotals(entries);

    if (cartSubtotalEl) cartSubtotalEl.textContent = formatINR(totals.subtotal);
    if (cartDeliveryStatusEl) {
      if (totals.orderType === "Store Pickup") {
        cartDeliveryStatusEl.textContent = "FREE (Store Pickup)";
        cartDeliveryStatusEl.classList.add("is-free");
      } else if (totals.deliveryFee === 0) {
        cartDeliveryStatusEl.textContent = "FREE";
        cartDeliveryStatusEl.classList.add("is-free");
      } else {
        cartDeliveryStatusEl.textContent = formatINR(totals.deliveryFee);
        cartDeliveryStatusEl.classList.remove("is-free");
      }
    }
    if (cartTotalPayableEl) {
      cartTotalPayableEl.textContent = `${formatINR(totals.totalPayable)}${totals.hasCustomItems ? "+" : ""}`;
    }

    updateDirectUpiPanel(totals.totalPayable, totals.hasCustomItems);

    if (whatsappCheckoutBtn) {
      whatsappCheckoutBtn.href =
        entries.length === 0
          ? `https://wa.me/${CFG.whatsappNumber}`
          : buildWhatsAppOrderUrl(entries, totals, previewOrderId);
    }
  }

  function validateCheckoutForm() {
    if (cartCheckoutError) cartCheckoutError.hidden = true;

    const orderType = getSelectedRadio(orderTypeInputs, "Home Delivery");
    const paymentMethod = getSelectedRadio(paymentMethodInputs, "UPI on Delivery");
    const name = checkoutNameInput ? checkoutNameInput.value.trim() : "";
    const phone = checkoutPhoneInput ? checkoutPhoneInput.value.trim() : "";
    const address = checkoutAddressInput ? checkoutAddressInput.value.trim() : "";
    const utr = checkoutUtrInput ? checkoutUtrInput.value.trim() : "";

    if (!name) {
      if (cartCheckoutError) {
        cartCheckoutError.textContent = "Please enter your Customer Name.";
        cartCheckoutError.hidden = false;
      }
      if (checkoutNameInput) checkoutNameInput.focus();
      return false;
    }

    if (!phone) {
      if (cartCheckoutError) {
        cartCheckoutError.textContent = "Please enter your Phone Number.";
        cartCheckoutError.hidden = false;
      }
      if (checkoutPhoneInput) checkoutPhoneInput.focus();
      return false;
    }

    if (orderType === "Home Delivery" && !address) {
      if (cartCheckoutError) {
        cartCheckoutError.textContent = "Please enter your Delivery Address for Home Delivery.";
        cartCheckoutError.hidden = false;
      }
      if (checkoutAddressInput) checkoutAddressInput.focus();
      return false;
    }

    if (paymentMethod === "Pay Online via UPI" && utr && !/^\d{12}$/.test(utr)) {
      if (cartCheckoutError) {
        cartCheckoutError.textContent = "If entering a UPI UTR, please enter all 12 digits (or leave blank).";
        cartCheckoutError.hidden = false;
      }
      if (checkoutUtrInput) checkoutUtrInput.focus();
      return false;
    }

    return true;
  }

  function handleCheckoutChange() {
    if (cartCheckoutError) cartCheckoutError.hidden = true;
    syncAddressVisibility();
    persistCheckoutDraft();
    syncCheckoutButtonUrl();
  }

  orderTypeInputs.forEach((r) => r.addEventListener("change", handleCheckoutChange));
  paymentMethodInputs.forEach((r) => r.addEventListener("change", handleCheckoutChange));
  [checkoutNameInput, checkoutPhoneInput, checkoutAddressInput, checkoutLandmarkInput, checkoutUtrInput].forEach(
    (el) => {
      if (el) el.addEventListener("input", handleCheckoutChange);
    }
  );

  if (whatsappCheckoutBtn) {
    whatsappCheckoutBtn.addEventListener("click", (e) => {
      const entries = getCartEntries();
      if (entries.length === 0 || !validateCheckoutForm()) {
        e.preventDefault();
        return;
      }

      persistCheckoutDraft();
      const orderId = `KM-${Math.floor(100000 + Math.random() * 900000)}`;
      const totals = computeCartTotals(entries);
      const waUrl = buildWhatsAppOrderUrl(entries, totals, orderId);
      whatsappCheckoutBtn.href = waUrl;

      // Save order to Order History in localStorage
      const paymentMethod = getSelectedRadio(paymentMethodInputs, "UPI on Delivery");
      orderHistory.unshift({
        orderId,
        dateLabel: new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          hour: "2-digit",
          minute: "2-digit"
        }),
        orderType: totals.orderType,
        paymentMethod,
        totalPayable: totals.totalPayable,
        items: entries.map(({ product, qty }) => ({
          id: product.id,
          name: product.name,
          packSize: product.packSize,
          price: product.price,
          isCustom: Boolean(product.isCustom),
          qty
        }))
      });
      if (orderHistory.length > 20) orderHistory = orderHistory.slice(0, 20);
      saveJson(ORDERS_KEY, orderHistory);
    });
  }

  function renderCart() {
    const entries = getCartEntries();
    const totalCount = entries.reduce((sum, e) => sum + e.qty, 0);
    const totals = computeCartTotals(entries);

    if (cartBadge) cartBadge.textContent = String(totalCount);
    if (cartDrawerCount) cartDrawerCount.textContent = String(totalCount);

    const remaining = Math.max(0, CFG.freeDeliveryThreshold - totals.subtotal);
    const pct = Math.min(100, Math.round((totals.subtotal / CFG.freeDeliveryThreshold) * 100));
    const unlocked = totals.subtotal >= CFG.freeDeliveryThreshold;

    if (deliveryProgressBox) deliveryProgressBox.classList.toggle("is-unlocked", unlocked);
    if (deliveryProgressFill) deliveryProgressFill.style.width = `${pct}%`;
    if (deliveryProgressBar) {
      deliveryProgressBar.setAttribute("aria-valuenow", String(Math.min(totals.subtotal, CFG.freeDeliveryThreshold)));
    }
    if (deliveryProgressText) {
      deliveryProgressText.textContent = unlocked
        ? "You unlocked FREE local delivery!"
        : `Add ₹${remaining} more for FREE delivery! (Standard: ₹${CFG.standardDeliveryFee})`;
    }

    const isEmpty = entries.length === 0;
    if (cartEmpty) cartEmpty.hidden = !isEmpty;
    if (cartCheckoutSection) cartCheckoutSection.hidden = isEmpty;
    if (cartDrawerFooter) cartDrawerFooter.hidden = isEmpty;

    if (cartItemsList) {
      cartItemsList.innerHTML = entries
        .map(({ product, qty }) => {
          const lineLabel = product.isCustom
            ? "Confirm on WhatsApp"
            : formatINR(product.price * qty);
          const unitLabel = product.isCustom
            ? "Unlisted / Rx Request"
            : `${formatINR(product.price)} each`;

          return `
            <li class="cart-item" data-id="${escapeHtml(product.id)}">
              <div class="cart-item-top">
                <div>
                  <div class="cart-item-name">${escapeHtml(product.name)}</div>
                  <div class="cart-item-pack">${escapeHtml(product.packSize)} &bull; ${unitLabel}</div>
                </div>
                <button type="button" class="cart-remove-btn js-cart-remove" data-id="${escapeHtml(product.id)}" aria-label="Remove ${escapeHtml(product.name)}">
                  Remove
                </button>
              </div>
              <div class="cart-item-bottom">
                <div class="cart-item-qty">
                  <button type="button" class="cart-qty-btn js-cart-dec" data-id="${escapeHtml(product.id)}" aria-label="Decrease quantity">&minus;</button>
                  <span class="cart-qty-val">${qty}</span>
                  <button type="button" class="cart-qty-btn js-cart-inc" data-id="${escapeHtml(product.id)}" aria-label="Increase quantity">+</button>
                </div>
                <span class="cart-item-total">${lineLabel}</span>
              </div>
            </li>
          `;
        })
        .join("");
    }

    syncCheckoutButtonUrl();
  }

  if (cartItemsList) {
    cartItemsList.addEventListener("click", (e) => {
      const incBtn = e.target.closest(".js-cart-inc");
      const decBtn = e.target.closest(".js-cart-dec");
      const removeBtn = e.target.closest(".js-cart-remove");

      if (incBtn) updateCartItem(incBtn.dataset.id, 1);
      else if (decBtn) updateCartItem(decBtn.dataset.id, -1);
      else if (removeBtn) removeCartItem(removeBtn.dataset.id);
    });
  }

  // ------------------------------------------------------------------------
  // 7. Prescription Inquiry Form (Direct WhatsApp Flow)
  // ------------------------------------------------------------------------
  const inquiryForm = document.getElementById("inquiry-form");
  const formError = document.getElementById("form-error");
  const formSuccess = document.getElementById("form-success");
  const formSuccessDetails = document.getElementById("form-success-details");
  const whatsappFollowupLink = document.getElementById("whatsapp-followup-link");
  const newInquiryBtn = document.getElementById("new-inquiry-btn");

  if (inquiryForm) {
    inquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (formError) formError.hidden = true;

      const name = document.getElementById("customer-name").value.trim();
      const phone = document.getElementById("customer-phone").value.trim();
      const notes = document.getElementById("medicine-notes").value.trim();

      if (!name || !phone || !notes) {
        if (formError) {
          formError.textContent = "Please fill in your Name, Phone/WhatsApp number, and Medicine list or notes.";
          formError.hidden = false;
        }
        return;
      }

      const rxMessage = [
        `Hello ${CFG.storeName}, I have a Prescription (Rx) Inquiry:`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Medicines / Notes: ${notes}`,
        "",
        "(I am attaching my doctor's prescription photo in this WhatsApp chat.)"
      ].join("\n");

      const waUrl = `https://wa.me/${CFG.whatsappNumber}?text=${encodeURIComponent(rxMessage)}`;

      if (formSuccessDetails) {
        formSuccessDetails.textContent = `Hi ${name}, your message is formatted for WhatsApp (${CFG.phoneDisplay}). Please attach your doctor's prescription photo directly in the WhatsApp chat.`;
      }
      if (whatsappFollowupLink) whatsappFollowupLink.href = waUrl;

      inquiryForm.hidden = true;
      if (formSuccess) formSuccess.hidden = false;

      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  if (newInquiryBtn && inquiryForm && formSuccess) {
    newInquiryBtn.addEventListener("click", () => {
      formSuccess.hidden = true;
      inquiryForm.hidden = false;
    });
  }

  // ------------------------------------------------------------------------
  // 8. Initialize
  // ------------------------------------------------------------------------
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  updateStoreStatusBadge();
  setInterval(updateStoreStatusBadge, 60000);
  syncAccountHeader();
  hydrateCheckoutForm();
  renderProducts();
  renderCart();
});
