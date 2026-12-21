// =====================================
// VOLTIX — DEMO ELECTRONICS STORE
// Product catalog, filters, cart, modal
// =====================================

const PRODUCTS = [
    {
        id: "samsung-qled-65",
        name: "Samsung 65-inch QLED 4K Smart TV",
        brand: "Samsung",
        category: "TVs",
        price: 899.99,
        oldPrice: 1099.99,
        badge: "Best seller",
        rating: 4.8,
        reviews: 214,
        img: "https://images.pexels.com/photos/39338468/pexels-photo-39338468.jpeg?auto=compress&cs=tinysrgb&w=1000",
        alt: "Samsung QLED TV on a wall above a sideboard with two wooden speakers",
        imgPos: "100% 50%",
        desc: "A bright, colorful 65-inch QLED screen with a 120Hz refresh rate, made for movies, sports, and next-gen consoles.",
        features: [
            "65-inch QLED 4K display",
            "120Hz refresh rate",
            "Quantum HDR",
            "Built-in smart apps",
            "Three HDMI ports"
        ]
    },
    {
        id: "lg-uhd-55",
        name: "LG 55-inch 4K Smart TV",
        brand: "LG",
        category: "TVs",
        price: 529.99,
        oldPrice: 599.99,
        badge: "",
        rating: 4.6,
        reviews: 168,
        img: "https://images.pexels.com/photos/5755711/pexels-photo-5755711.jpeg?auto=compress&cs=tinysrgb&w=1000",
        alt: "Flat-screen TV in a bright modern living room above a wooden cabinet",
        desc: "A slim 55-inch 4K TV with vivid color and built-in streaming apps for everyday watching.",
        features: [
            "55-inch 4K UHD display",
            "HDR10 Pro",
            "Built-in streaming apps",
            "Two HDMI ports",
            "Slim wall-friendly design"
        ]
    },
    {
        id: "playstation-5",
        name: "Sony PlayStation 5 Console",
        brand: "Sony",
        category: "Gaming",
        price: 499.99,
        oldPrice: null,
        badge: "New",
        rating: 4.9,
        reviews: 302,
        img: "https://images.pexels.com/photos/32967534/pexels-photo-32967534.jpeg?auto=compress&cs=tinysrgb&w=1000",
        alt: "White PlayStation 5 console with a DualSense controller on a wooden table",
        imgPos: "50% 62%",
        desc: "The PlayStation 5 console with a 1TB SSD, 4K gaming up to 120 fps, and one DualSense wireless controller.",
        features: [
            "1TB SSD storage",
            "4K gaming up to 120 fps",
            "DualSense wireless controller included",
            "Ray tracing support",
            "Wi-Fi 6"
        ]
    },
    {
        id: "fantech-w7",
        name: "Fantech W7 RGB Gaming Headset",
        brand: "Fantech",
        category: "Gaming",
        price: 59.99,
        oldPrice: 79.99,
        badge: "Deal",
        tone: "deal",
        rating: 4.5,
        reviews: 87,
        img: "https://images.pexels.com/photos/16168353/pexels-photo-16168353.jpeg?auto=compress&cs=tinysrgb&w=1000",
        alt: "Black Fantech gaming headset with RGB lighting on a dark table",
        desc: "A comfy over-ear gaming headset with virtual 7.1 surround sound, a noise-cancelling mic, and RGB lighting.",
        features: [
            "Virtual 7.1 surround sound",
            "Noise-cancelling microphone",
            "RGB lighting",
            "Soft memory-foam earcups",
            "Works with PC and consoles"
        ]
    },
    {
        id: "sony-wh1000xm4",
        name: "Sony WH-1000XM4 Wireless Headphones",
        brand: "Sony",
        category: "Audio",
        price: 279.99,
        oldPrice: 349.99,
        badge: "Deal of the week",
        tone: "deal",
        rating: 4.8,
        reviews: 231,
        img: "https://images.pexels.com/photos/14541034/pexels-photo-14541034.jpeg?auto=compress&cs=tinysrgb&w=1000",
        alt: "Black Sony wireless headphones lit by blue and purple light on a dark background",
        desc: "Quiet the world with industry-leading noise cancelling, 30-hour battery life, and premium comfort.",
        features: [
            "Industry-leading noise cancelling",
            "Up to 30-hour battery",
            "Quick charge: 10 minutes for 5 hours",
            "Touch controls",
            "Multipoint Bluetooth pairing"
        ]
    },
    {
        id: "hk-onyx-8",
        name: "Harman Kardon Onyx Studio 8 Speaker",
        brand: "Harman Kardon",
        category: "Audio",
        price: 199.99,
        oldPrice: 249.99,
        badge: "Deal",
        tone: "deal",
        rating: 4.7,
        reviews: 119,
        img: "https://images.pexels.com/photos/20802444/pexels-photo-20802444.jpeg?auto=compress&cs=tinysrgb&w=1000",
        alt: "Harman Kardon Onyx Studio 8 speaker against a bold orange background",
        desc: "A bold, room-filling wireless speaker with a sleek aluminum handle and up to 8 hours of playtime.",
        features: [
            "50W total output",
            "Up to 8-hour battery",
            "Bluetooth 5.2",
            "Built-in speakerphone",
            "Aluminum carry handle"
        ]
    },
    {
        id: "macbook-air-m2",
        name: "Apple MacBook Air 13.6-inch (M2)",
        brand: "Apple",
        category: "Computers",
        price: 899.99,
        oldPrice: 999.99,
        badge: "Popular",
        rating: 4.8,
        reviews: 176,
        img: "https://images.pexels.com/photos/25839642/pexels-photo-25839642.jpeg?auto=compress&cs=tinysrgb&w=1000",
        alt: "Silver MacBook laptop closed against a black background",
        desc: "Thin, light, and fast. The M2 MacBook Air is built for work, study, and everything in between.",
        features: [
            "Apple M2 chip",
            "8GB unified memory",
            "256GB SSD storage",
            "13.6-inch Liquid Retina display",
            "Up to 18 hours of battery"
        ]
    },
    {
        id: "dell-u2723qe",
        name: "Dell UltraSharp 27-inch 4K USB-C Monitor",
        brand: "Dell",
        category: "Computers",
        price: 499.99,
        oldPrice: 619.99,
        badge: "",
        rating: 4.6,
        reviews: 98,
        img: "https://images.pexels.com/photos/14127564/pexels-photo-14127564.jpeg?auto=compress&cs=tinysrgb&w=1000",
        alt: "Desk with a large monitor, laptop, keyboard, and blue ambient light",
        desc: "A color-accurate 27-inch 4K monitor that connects and charges your laptop with one USB-C cable.",
        features: [
            "27-inch 4K IPS Black panel",
            "USB-C with 90W charging",
            "HDR support",
            "Height and tilt adjustable stand",
            "Four USB ports"
        ]
    },
    {
        id: "iphone-14-pro",
        name: "Apple iPhone 14 Pro (256GB)",
        brand: "Apple",
        category: "Mobile",
        price: 899.99,
        oldPrice: 999.99,
        badge: "Save $100",
        tone: "deal",
        rating: 4.7,
        reviews: 204,
        img: "https://images.pexels.com/photos/30353222/pexels-photo-30353222.jpeg?auto=compress&cs=tinysrgb&w=1000",
        alt: "Black iPhone standing on a dark background showing its back and triple camera",
        desc: "A powerful phone with a 48MP main camera, an always-on display, and the fast A16 Bionic chip.",
        features: [
            "6.1-inch Super Retina XDR display",
            "48MP main camera",
            "A16 Bionic chip",
            "256GB storage",
            "5G support"
        ]
    },
    {
        id: "apple-watch-se",
        name: "Apple Watch SE (2nd Gen)",
        brand: "Apple",
        category: "Mobile",
        price: 229.99,
        oldPrice: 249.99,
        badge: "",
        rating: 4.5,
        reviews: 132,
        img: "https://images.pexels.com/photos/12955888/pexels-photo-12955888.jpeg?auto=compress&cs=tinysrgb&w=1000",
        alt: "White Apple Watch with a white sport band on a dark gray surface",
        desc: "The essential Apple Watch for fitness, calls, and notifications, with heart-rate tracking and crash detection.",
        features: [
            "Heart-rate monitoring",
            "Sleep tracking",
            "Crash detection",
            "Water resistant to 50m",
            "Up to 18 hours of battery"
        ]
    }
];

const FREE_SHIPPING_AT = 75;
const SHIPPING_FEE = 9.99;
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
        const haystack = [p.name, p.brand, p.category, p.desc].join(" ").toLowerCase();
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
                    '<span class="product-brand">' + p.brand + "</span>" +
                    '<span class="product-cat">' + p.category + "</span>" +
                "</div>" +
                '<h3 class="product-name">' +
                    '<button type="button" data-open="' + p.id + '">' + p.name + "</button>" +
                "</h3>" +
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
        "Showing " + list.length + (list.length === 1 ? " product" : " products");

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
    const shipping = subtotal >= FREE_SHIPPING_AT ? 0 : SHIPPING_FEE;

    cartSubtotalEl.textContent = formatMoney(subtotal);
    cartShippingEl.textContent = shipping === 0 ? "Free" : formatMoney(shipping);
    cartTotalEl.textContent = formatMoney(subtotal + shipping);

    if (subtotal >= FREE_SHIPPING_AT) {
        cartShipNoteEl.textContent = "You unlocked free shipping.";
    } else {
        cartShipNoteEl.textContent =
            "Add " + formatMoney(FREE_SHIPPING_AT - subtotal) + " more for free shipping.";
    }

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

    modalCategory.textContent = p.brand + " · " + p.category;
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
