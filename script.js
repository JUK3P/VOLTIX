// =====================================
// VOLTIX — PREBUILT GAMING PC STORE
// Catalog, filters, cart, modal
// =====================================

const PRODUCTS = [
    {
        id: "spark-5060",
        name: "VOLTIX Spark RTX 5060",
        gpuShort: "RTX 5060",
        gpu: "GeForce RTX 5060 8GB",
        category: "1080p",
        price: 749.99,
        oldPrice: 849.99,
        badge: "Starter pick",
        rating: 4.6,
        reviews: 156,
        img: "https://images.pexels.com/photos/6913135/pexels-photo-6913135.jpeg?auto=compress&cs=tinysrgb&w=1000",
        alt: "Black gaming PC tower with glowing blue and purple RGB fans behind a glass side panel",
        specLine: "Ryzen 5 7600 · RTX 5060 · 16GB",
        desc: "A tidy starter rig for 1080p esports and everyday games. The Spark pairs a fast six-core Ryzen CPU with the RTX 5060 for smooth, high-frame-rate play.",
        features: [
            "AMD Ryzen 5 7600 (6 cores)",
            "GeForce RTX 5060 8GB",
            "16GB DDR5 5600MHz",
            "512GB NVMe SSD",
            "3 RGB intake fans + glass side panel"
        ]
    },
    {
        id: "pulse-9060xt",
        name: "VOLTIX Pulse RX 9060 XT",
        gpuShort: "RX 9060 XT",
        gpu: "Radeon RX 9060 XT 16GB",
        category: "1080p",
        price: 999.99,
        oldPrice: 1099.99,
        badge: "Best value",
        rating: 4.7,
        reviews: 128,
        img: "https://images.pexels.com/photos/32973378/pexels-photo-32973378.jpeg?auto=compress&cs=tinysrgb&w=1000",
        alt: "Black gaming PC with a glass side panel showing RGB lighting and a Radeon graphics card",
        specLine: "Ryzen 5 9600X · RX 9060 XT · 32GB",
        desc: "Max out 1080p and step into 1440p with 16GB of video memory. A balanced build with plenty of memory for modern titles.",
        features: [
            "AMD Ryzen 5 9600X (6 cores)",
            "Radeon RX 9060 XT 16GB",
            "32GB DDR5 6000MHz",
            "1TB NVMe SSD",
            "Mesh front case with 4 RGB fans"
        ]
    },
    {
        id: "drift-5060",
        name: "VOLTIX Drift RTX 5060",
        gpuShort: "RTX 5060",
        gpu: "GeForce RTX 5060 8GB",
        category: "1080p",
        price: 849.99,
        oldPrice: null,
        badge: "Compact",
        rating: 4.5,
        reviews: 74,
        img: "https://images.pexels.com/photos/6913130/pexels-photo-6913130.jpeg?auto=compress&cs=tinysrgb&w=1000",
        alt: "Compact white-lit gaming PC tower with a glass panel and glowing RGB fans",
        imgPos: "50% 45%",
        specLine: "Ryzen 5 7500F · RTX 5060 · 16GB",
        desc: "A smaller tower for desks with less room. Same 1080p performance as the Spark in a compact, quiet chassis.",
        features: [
            "AMD Ryzen 5 7500F (6 cores)",
            "GeForce RTX 5060 8GB",
            "16GB DDR5 5600MHz",
            "1TB NVMe SSD",
            "Compact micro-ATX tower"
        ]
    },
    {
        id: "vector-5070",
        name: "VOLTIX Vector RTX 5070",
        gpuShort: "RTX 5070",
        gpu: "GeForce RTX 5070 12GB",
        category: "1440p",
        price: 1499.99,
        oldPrice: 1629.99,
        badge: "Most popular",
        rating: 4.8,
        reviews: 241,
        img: "https://images.pexels.com/photos/33644890/pexels-photo-33644890.jpeg?auto=compress&cs=tinysrgb&w=1000",
        alt: "Black gaming PC tower with a glass side panel and cool blue RGB lighting",
        specLine: "Ryzen 7 7800X3D · RTX 5070 · 32GB",
        desc: "The sweet spot for 1440p high-refresh gaming. The 7800X3D and RTX 5070 deliver high frames in demanding games with room to spare.",
        features: [
            "AMD Ryzen 7 7800X3D (8 cores)",
            "GeForce RTX 5070 12GB",
            "32GB DDR5 6000MHz",
            "1TB NVMe SSD",
            "360mm liquid cooler"
        ]
    },
    {
        id: "nova-9070xt",
        name: "VOLTIX Nova RX 9070 XT",
        gpuShort: "RX 9070 XT",
        gpu: "Radeon RX 9070 XT 16GB",
        category: "1440p",
        price: 1599.99,
        oldPrice: 1749.99,
        badge: "Deal of the week",
        tone: "deal",
        rating: 4.8,
        reviews: 187,
        img: "https://images.pexels.com/photos/33796979/pexels-photo-33796979.jpeg?auto=compress&cs=tinysrgb&w=1000",
        alt: "Black gaming PC with RGB lighting shining through a glass side panel",
        specLine: "Ryzen 7 7800X3D · RX 9070 XT · 32GB",
        desc: "Built for 1440p at high refresh rates and 4K on a big screen. The Nova pairs a 16GB Radeon GPU with 2TB of fast storage.",
        features: [
            "AMD Ryzen 7 7800X3D (8 cores)",
            "Radeon RX 9070 XT 16GB",
            "32GB DDR5 6000MHz",
            "2TB NVMe SSD",
            "360mm liquid cooler + 6 RGB fans"
        ]
    },
    {
        id: "striker-5070ti",
        name: "VOLTIX Striker RTX 5070 Ti",
        gpuShort: "RTX 5070 Ti",
        gpu: "GeForce RTX 5070 Ti 16GB",
        category: "1440p",
        price: 1799.99,
        oldPrice: null,
        badge: "",
        rating: 4.7,
        reviews: 113,
        img: "https://images.pexels.com/photos/29177041/pexels-photo-29177041.jpeg?auto=compress&cs=tinysrgb&w=1000",
        alt: "Gaming PC tower with a glass side panel showing a liquid cooler and white-blue lighting",
        specLine: "Core i5-14600KF · RTX 5070 Ti · 32GB",
        desc: "A gaming-first build with 16GB of video memory for max-settings 1440p, ray tracing, and high-frame-rate esports.",
        features: [
            "Intel Core i5-14600KF (14 cores)",
            "GeForce RTX 5070 Ti 16GB",
            "32GB DDR5 6000MHz",
            "1TB NVMe SSD",
            "High-airflow mid-tower case"
        ]
    },
    {
        id: "rift-5070",
        name: "VOLTIX Rift RTX 5070",
        gpuShort: "RTX 5070",
        gpu: "GeForce RTX 5070 12GB",
        category: "1440p",
        price: 1549.99,
        oldPrice: null,
        badge: "",
        rating: 4.6,
        reviews: 92,
        img: "https://images.pexels.com/photos/39466026/pexels-photo-39466026.jpeg?auto=compress&cs=tinysrgb&w=1000",
        alt: "Gaming PC interior lit by purple and blue RGB fans",
        specLine: "Ryzen 7 9700X · RTX 5070 · 32GB",
        desc: "Made for play and stream at once. Eight Zen 5 cores and the RTX 5070 handle gameplay, chat, and recording without breaking a sweat.",
        features: [
            "AMD Ryzen 7 9700X (8 cores)",
            "GeForce RTX 5070 12GB",
            "32GB DDR5 6000MHz",
            "2TB NVMe SSD",
            "240mm liquid cooler"
        ]
    },
    {
        id: "apex-5080",
        name: "VOLTIX Apex RTX 5080",
        gpuShort: "RTX 5080",
        gpu: "GeForce RTX 5080 16GB",
        category: "4K",
        price: 2499.99,
        oldPrice: 2699.99,
        badge: "New",
        rating: 4.9,
        reviews: 146,
        img: "https://images.pexels.com/photos/33798620/pexels-photo-33798620.jpeg?auto=compress&cs=tinysrgb&w=1000",
        alt: "GeForce RTX graphics card inside a gaming PC with white and blue RGB lighting",
        imgPos: "50% 45%",
        specLine: "Ryzen 7 9800X3D · RTX 5080 · 32GB",
        desc: "4K gaming with every setting turned up. The Apex combines the best gaming CPU with the RTX 5080 for smooth, detailed frames.",
        features: [
            "AMD Ryzen 7 9800X3D (8 cores)",
            "GeForce RTX 5080 16GB",
            "32GB DDR5 6400MHz",
            "2TB NVMe SSD",
            "360mm liquid cooler + 6 RGB fans"
        ]
    },
    {
        id: "titan-5090",
        name: "VOLTIX Titan RTX 5090",
        gpuShort: "RTX 5090",
        gpu: "GeForce RTX 5090 32GB",
        category: "4K",
        price: 3899.99,
        oldPrice: null,
        badge: "Flagship",
        rating: 4.9,
        reviews: 67,
        img: "https://images.pexels.com/photos/33384272/pexels-photo-33384272.jpeg?auto=compress&cs=tinysrgb&w=1000",
        alt: "GeForce RTX graphics card and liquid cooling inside a gaming PC with bright teal RGB fans",
        specLine: "Ryzen 9 9950X3D · RTX 5090 · 64GB",
        desc: "No compromises. The Titan is built for 4K Ultra, high-refresh 4K, and heavy creative work with the RTX 5090 and 16 Zen 5 cores.",
        features: [
            "AMD Ryzen 9 9950X3D (16 cores)",
            "GeForce RTX 5090 32GB",
            "64GB DDR5 6000MHz",
            "4TB NVMe SSD",
            "360mm liquid cooler in a full tower"
        ]
    },
    {
        id: "phantom-5080",
        name: "VOLTIX Phantom RTX 5080",
        gpuShort: "RTX 5080",
        gpu: "GeForce RTX 5080 16GB",
        category: "4K",
        price: 2799.99,
        oldPrice: null,
        badge: "",
        rating: 4.8,
        reviews: 58,
        img: "https://images.pexels.com/photos/33798617/pexels-photo-33798617.jpeg?auto=compress&cs=tinysrgb&w=1000",
        alt: "White and blue RGB liquid cooler inside a high-end gaming PC",
        imgPos: "50% 45%",
        specLine: "Core Ultra 9 285K · RTX 5080 · 64GB",
        desc: "A 4K gaming and creation workstation. The Phantom adds 64GB of memory and a 4TB drive for editing, 3D work, and streaming.",
        features: [
            "Intel Core Ultra 9 285K (24 cores)",
            "GeForce RTX 5080 16GB",
            "64GB DDR5 6400MHz",
            "4TB NVMe SSD",
            "360mm liquid cooler in a white case"
        ]
    }
];

const CART_KEY = "voltix-cart-v1";

const productById = new Map(PRODUCTS.map(function (p) { return [p.id, p]; }));

const state = {
    category: "All",
    search: "",
    sort: "featured",
    cart: new Map(),
    modalProduct: null,
    modalQty: 1
};

function $(id) {
    return document.getElementById(id);
}

const gridEl = $("product-grid");
const resultsCountEl = $("results-count");
const emptyEl = $("empty-state");
const filterRowEl = $("filter-row");
const searchInput = $("search-input");
const sortSelect = $("sort-select");
const clearFiltersBtn = $("clear-filters");

const cartDrawer = $("cart-drawer");
const drawerOverlay = $("drawer-overlay");
const cartItemsEl = $("cart-items");
const cartEmptyEl = $("cart-empty");
const cartFootEl = $("cart-foot");
const cartSubtotalEl = $("cart-subtotal");
const cartShippingEl = $("cart-shipping");
const cartTotalEl = $("cart-total");
const cartShipNoteEl = $("cart-ship-note");
const cartCountEl = $("cart-count");
const cartDrawerCountEl = $("cart-drawer-count");
const checkoutNoticeEl = $("checkout-notice");
const toastEl = $("toast");

const modalEl = $("product-modal");
const modalImg = $("modal-img");
const modalCategory = $("modal-category");
const modalTitle = $("modal-title");
const modalStars = $("modal-stars");
const modalPrice = $("modal-price");
const modalOldPrice = $("modal-old-price");
const modalDesc = $("modal-desc");
const modalFeatures = $("modal-features");
const modalQtyEl = $("modal-qty");

const mainNav = $("main-nav");
const menuToggle = $("menu-toggle");

let lastFocus = null;
let toastTimer = null;

// =====================================
// HELPERS
// =====================================

function formatMoney(value) {
    return "$" + value.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function scrollToId(id) {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start"
    });
}

// =====================================
// CART STORAGE
// =====================================

function loadCart() {
    try {
        const raw = localStorage.getItem(CART_KEY);
        if (!raw) return;
        const data = JSON.parse(raw);
        if (!Array.isArray(data)) return;
        data.forEach(function (item) {
            if (item && productById.has(item.id) && Number.isInteger(item.qty) && item.qty > 0) {
                state.cart.set(item.id, Math.min(item.qty, 99));
            }
        });
    } catch (error) {
        // Storage is not available; the cart still works for this visit.
    }
}

function saveCart() {
    try {
        const data = [];
        state.cart.forEach(function (qty, id) {
            data.push({ id: id, qty: qty });
        });
        localStorage.setItem(CART_KEY, JSON.stringify(data));
    } catch (error) {
        // Storage is not available; ignore.
    }
}

// =====================================
// PRODUCT CATALOG
// =====================================

function getVisibleProducts() {
    const query = state.search.trim().toLowerCase();

    const list = PRODUCTS.filter(function (p) {
        const matchCategory = state.category === "All" || p.category === state.category;
        const haystack = [p.name, p.gpu, p.specLine, p.category, p.desc].join(" ").toLowerCase();
        const matchSearch = !query || haystack.indexOf(query) !== -1;
        return matchCategory && matchSearch;
    });

    if (state.sort === "price-asc") {
        list.sort(function (a, b) { return a.price - b.price; });
    } else if (state.sort === "price-desc") {
        list.sort(function (a, b) { return b.price - a.price; });
    } else if (state.sort === "rating") {
        list.sort(function (a, b) { return b.rating - a.rating || b.reviews - a.reviews; });
    }

    return list;
}

function productCardHTML(p) {
    const badgeClass = p.tone === "deal" ? " is-deal" : "";
    const badge = p.badge ? '<span class="product-badge' + badgeClass + '">' + p.badge + "</span>" : "";
    const oldPrice = p.oldPrice ? "<s>" + formatMoney(p.oldPrice) + "</s>" : "";
    const pos = p.imgPos ? ' style="object-position:' + p.imgPos + '"' : "";

    return (
        '<article class="product-card">' +
            '<div class="product-media">' +
                '<button type="button" class="product-media-btn" data-open="' + p.id + '" aria-label="View details for ' + p.name + '">' +
                    '<img src="' + p.img + '" alt="' + p.alt + '" loading="lazy"' + pos + ">" +
                "</button>" +
                badge +
            "</div>" +
            '<div class="product-info">' +
                '<div class="product-meta">' +
                    '<span class="product-brand">' + p.gpuShort + "</span>" +
                    '<span class="product-cat">' + p.category + "</span>" +
                "</div>" +
                '<h3 class="product-name">' +
                    '<button type="button" data-open="' + p.id + '">' + p.name + "</button>" +
                "</h3>" +
                '<p class="product-spec">' + p.specLine + "</p>" +
                '<p class="product-rating"><span class="star" aria-hidden="true">★</span> ' +
                    p.rating.toFixed(1) + ' <span>(' + p.reviews + ")</span></p>" +
                '<div class="product-foot">' +
                    '<p class="price">' + oldPrice + "<strong>" + formatMoney(p.price) + "</strong></p>" +
                    '<button type="button" class="add-btn" data-add="' + p.id + '" aria-label="Add ' + p.name + ' to cart">Add to cart</button>' +
                "</div>" +
            "</div>" +
        "</article>"
    );
}

function renderProducts() {
    const list = getVisibleProducts();

    gridEl.innerHTML = list.map(productCardHTML).join("");
    resultsCountEl.textContent =
        "Showing " + list.length + (list.length === 1 ? " build" : " builds");

    const isEmpty = list.length === 0;
    emptyEl.hidden = !isEmpty;
    gridEl.hidden = isEmpty;
}

function updateFilterChips() {
    const chips = filterRowEl.querySelectorAll(".filter-chip");
    chips.forEach(function (chip) {
        const active = chip.dataset.filter === state.category;
        chip.classList.toggle("is-active", active);
        chip.setAttribute("aria-pressed", String(active));
    });
}

// =====================================
// CART
// =====================================

function cartCount() {
    let count = 0;
    state.cart.forEach(function (qty) { count += qty; });
    return count;
}

function cartSubtotal() {
    let subtotal = 0;
    state.cart.forEach(function (qty, id) {
        const product = productById.get(id);
        if (product) subtotal += product.price * qty;
    });
    return subtotal;
}

function updateCartUI() {
    const count = cartCount();

    cartCountEl.textContent = String(count);
    cartCountEl.classList.toggle("is-zero", count === 0);
    $("cart-open").setAttribute(
        "aria-label",
        count ? "Open cart, " + count + (count === 1 ? " item" : " items") : "Open cart"
    );
    cartDrawerCountEl.textContent = count ? "(" + count + ")" : "";

    if (state.cart.size === 0) {
        cartItemsEl.innerHTML = "";
        cartEmptyEl.hidden = false;
        cartFootEl.hidden = true;
        return;
    }

    cartEmptyEl.hidden = true;
    cartFootEl.hidden = false;

    const rows = [];
    state.cart.forEach(function (qty, id) {
        const p = productById.get(id);
        if (!p) return;

        rows.push(
            '<div class="cart-item">' +
                '<img src="' + p.img + '" alt="">' +
                '<div class="cart-item-info">' +
                    '<p class="cart-item-name">' + p.name + "</p>" +
                    '<p class="cart-item-unit">' + formatMoney(p.price) + " each</p>" +
                    '<div class="qty-control qty-small">' +
                        '<button type="button" data-cart-dec="' + p.id + '" aria-label="Decrease quantity for ' + p.name + '">−</button>' +
                        "<span>" + qty + "</span>" +
                        '<button type="button" data-cart-inc="' + p.id + '" aria-label="Increase quantity for ' + p.name + '">+</button>' +
                    "</div>" +
                "</div>" +
                '<div class="cart-item-end">' +
                    '<button type="button" class="cart-remove" data-cart-remove="' + p.id + '" aria-label="Remove ' + p.name + ' from cart">✕</button>' +
                    "<strong>" + formatMoney(p.price * qty) + "</strong>" +
                "</div>" +
            "</div>"
        );
    });
    cartItemsEl.innerHTML = rows.join("");

    const subtotal = cartSubtotal();

    cartSubtotalEl.textContent = formatMoney(subtotal);
    cartShippingEl.textContent = "Free";
    cartTotalEl.textContent = formatMoney(subtotal);
    cartShipNoteEl.textContent = "Free shipping is included on every build.";

    checkoutNoticeEl.hidden = true;
}

function addToCart(id, qty) {
    const product = productById.get(id);
    if (!product) return;

    const amount = qty || 1;
    const next = Math.min((state.cart.get(id) || 0) + amount, 99);

    state.cart.set(id, next);
    saveCart();
    updateCartUI();
    showToast(product.name + " added to cart");

    const cartBtn = $("cart-open");
    cartBtn.classList.remove("bump");
    void cartBtn.offsetWidth;
    cartBtn.classList.add("bump");
}

function changeCartQty(id, delta) {
    const current = state.cart.get(id) || 0;
    const next = current + delta;

    if (next <= 0) {
        state.cart.delete(id);
    } else {
        state.cart.set(id, Math.min(next, 99));
    }

    saveCart();
    updateCartUI();
}

function removeFromCart(id) {
    const product = productById.get(id);
    state.cart.delete(id);
    saveCart();
    updateCartUI();
    if (product) showToast(product.name + " removed from cart");
}

function showToast(message) {
    // The cart drawer covers the toast on phones, so skip it while the drawer is open.
    if (cartDrawer.classList.contains("open")) return;

    toastEl.textContent = message;
    toastEl.classList.add("show");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
        toastEl.classList.remove("show");
    }, 2200);
}

// =====================================
// OVERLAYS (CART + MODAL)
// =====================================

function syncScrollLock() {
    const locked = cartDrawer.classList.contains("open") || !modalEl.hidden;
    document.body.classList.toggle("no-scroll", locked);
}

function openDrawer() {
    lastFocus = document.activeElement;
    clearTimeout(toastTimer);
    toastEl.classList.remove("show");
    drawerOverlay.hidden = false;
    cartDrawer.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
    syncScrollLock();
    $("cart-close").focus();
}

function closeDrawer() {
    if (!cartDrawer.classList.contains("open")) return;

    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
    drawerOverlay.hidden = true;
    syncScrollLock();

    if (lastFocus && typeof lastFocus.focus === "function") {
        lastFocus.focus();
    }
}

function openProduct(id) {
    const p = productById.get(id);
    if (!p) return;

    state.modalProduct = p;
    state.modalQty = 1;

    modalImg.src = p.img;
    modalImg.alt = p.alt;
    modalImg.style.objectPosition = p.imgPos || "";

    modalCategory.textContent = "VOLTIX · " + p.category + " build";
    modalTitle.textContent = p.name;
    modalStars.textContent = "★ " + p.rating.toFixed(1) + " (" + p.reviews + " reviews)";

    modalPrice.textContent = formatMoney(p.price);
    if (p.oldPrice) {
        modalOldPrice.textContent = formatMoney(p.oldPrice);
        modalOldPrice.hidden = false;
    } else {
        modalOldPrice.hidden = true;
    }

    modalDesc.textContent = p.desc;
    modalFeatures.innerHTML = p.features.map(function (feature) {
        return "<li>" + feature + "</li>";
    }).join("");

    modalQtyEl.textContent = "1";
    $("modal-add").textContent = "Add to cart — " + formatMoney(p.price);

    lastFocus = document.activeElement;
    modalEl.hidden = false;
    syncScrollLock();
    $("modal-close").focus();
}

function closeModal() {
    if (modalEl.hidden) return;

    modalEl.hidden = true;
    state.modalProduct = null;
    syncScrollLock();

    if (lastFocus && typeof lastFocus.focus === "function") {
        lastFocus.focus();
    }
}

function updateModalQty(delta) {
    const next = Math.min(Math.max(state.modalQty + delta, 1), 10);
    state.modalQty = next;
    modalQtyEl.textContent = String(next);
}

// =====================================
// EVENTS
// =====================================

document.addEventListener("click", function (event) {
    const openTrigger = event.target.closest("[data-open]");
    if (openTrigger) {
        openProduct(openTrigger.dataset.open);
        return;
    }

    const addTrigger = event.target.closest("[data-add]");
    if (addTrigger) {
        addToCart(addTrigger.dataset.add, 1);
        return;
    }

    const categoryTrigger = event.target.closest("[data-category]");
    if (categoryTrigger) {
        state.category = categoryTrigger.dataset.category;
        state.search = "";
        searchInput.value = "";
        updateFilterChips();
        renderProducts();
        closeMobileNav();
        scrollToId("shop");
    }
});

filterRowEl.addEventListener("click", function (event) {
    const chip = event.target.closest(".filter-chip");
    if (!chip) return;

    state.category = chip.dataset.filter;
    updateFilterChips();
    renderProducts();
});

searchInput.addEventListener("input", function () {
    state.search = searchInput.value;
    renderProducts();
});

sortSelect.addEventListener("change", function () {
    state.sort = sortSelect.value;
    renderProducts();
});

clearFiltersBtn.addEventListener("click", function () {
    state.category = "All";
    state.search = "";
    state.sort = "featured";
    searchInput.value = "";
    sortSelect.value = "featured";
    updateFilterChips();
    renderProducts();
});

// Cart drawer controls
$("cart-open").addEventListener("click", openDrawer);
$("cart-close").addEventListener("click", closeDrawer);
drawerOverlay.addEventListener("click", closeDrawer);

$("cart-shop").addEventListener("click", function () {
    closeDrawer();
    scrollToId("shop");
});

cartItemsEl.addEventListener("click", function (event) {
    const decBtn = event.target.closest("[data-cart-dec]");
    if (decBtn) {
        changeCartQty(decBtn.dataset.cartDec, -1);
        return;
    }

    const incBtn = event.target.closest("[data-cart-inc]");
    if (incBtn) {
        changeCartQty(incBtn.dataset.cartInc, 1);
        return;
    }

    const removeBtn = event.target.closest("[data-cart-remove]");
    if (removeBtn) {
        removeFromCart(removeBtn.dataset.cartRemove);
    }
});

$("checkout-btn").addEventListener("click", function () {
    checkoutNoticeEl.textContent =
        "This is a demo store. Checkout is not connected to a payment system, so no order was placed.";
    checkoutNoticeEl.hidden = false;
    checkoutNoticeEl.focus();
});

// Modal controls
$("modal-close").addEventListener("click", closeModal);

modalEl.addEventListener("click", function (event) {
    if (event.target.hasAttribute("data-close-modal")) {
        closeModal();
    }
});

$("modal-qty-minus").addEventListener("click", function () {
    updateModalQty(-1);
});

$("modal-qty-plus").addEventListener("click", function () {
    updateModalQty(1);
});

$("modal-add").addEventListener("click", function () {
    if (!state.modalProduct) return;
    const id = state.modalProduct.id;
    const qty = state.modalQty;

    closeModal();
    addToCart(id, qty);
    openDrawer();
});

document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;

    if (!modalEl.hidden) {
        closeModal();
    } else if (cartDrawer.classList.contains("open")) {
        closeDrawer();
    }
});

// Mobile menu
function closeMobileNav() {
    if (!mainNav.classList.contains("open")) return;
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    menuToggle.textContent = "☰";
}

menuToggle.addEventListener("click", function () {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

mainNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMobileNav);
});

// =====================================
// START
// =====================================

loadCart();
updateFilterChips();
updateCartUI();
renderProducts();

console.log("VOLTIX demo store loaded.");
