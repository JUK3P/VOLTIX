// =====================================
// VOLTIX — PREBUILT GAMING PC CATALOG
// Real builds from Newegg, Amazon, and Walmart
// Prices, stock, and photos checked December 21, 2026
// =====================================

const PRICE_CHECKED = "December 21, 2026";
const PRICE_CHECKED_SHORT = "Dec 21, 2026";

const PRODUCTS = [
    {
        id: "abs-cyclone-aqua",
        name: "ABS Cyclone Aqua",
        gpuShort: "RTX 5060",
        gpu: "GeForce RTX 5060 8GB GDDR7",
        category: "1080p",
        price: 1249.99,
        wasPrice: 1599.99,
        retailer: "Newegg",
        seller: "Newegg",
        specLine: "Core i5-14400F · RTX 5060 · 32GB",
        desc: "A clean 1080p build with 32GB of memory and a 1TB NVMe drive. Newegg lists it at $1,599.99 before this sale.",
        features: [
            "Intel Core i5-14400F",
            "ASUS Dual GeForce RTX 5060 8GB GDDR7",
            "32GB Kingston Fury Beast DDR4-3200",
            "1TB PCIe 4.0 NVMe SSD",
            "ABS AC 95-B air cooler · 650W 80+ Gold PSU · Windows 11 Home"
        ],
        img: "https://c1.neweggimages.com/productimage/nb1280/83-362-066-02.jpg",
        alt: "Black ABS Cyclone Aqua gaming PC tower with a glass side panel and blue and purple RGB fans",
        url: "https://www.newegg.com/abs-cyclone-aqua-gaming-desktop-pc-geforce-rtx-5060-intel-core-i5-14400f-32gb-ddr4-1tb-nvme-ssd-c1a45n56r5/p/N82E16883362066"
    },
    {
        id: "azure-3-ultra7",
        name: "Skytech Gaming Azure 3 (Ultra 7 270K Plus)",
        gpuShort: "RTX 5060 Ti",
        gpu: "GeForce RTX 5060 Ti 8GB GDDR7",
        category: "1440p",
        price: 1999.99,
        wasPrice: null,
        retailer: "Walmart",
        seller: "Walmart.com",
        specLine: "Core Ultra 7 270K Plus · RTX 5060 Ti · 32GB",
        desc: "A strong 1440p pick with a fast Intel CPU, a 360mm liquid cooler, 32GB of DDR5, and a 1TB Gen4 drive. Sold and shipped by Walmart.com.",
        features: [
            "Intel Core Ultra 7 270K Plus (up to 5.4GHz)",
            "GeForce RTX 5060 Ti 8GB GDDR7",
            "32GB DDR5-6000",
            "1TB Gen4 NVMe SSD",
            "360mm ARGB AIO cooler · 850W 80+ Gold ATX 3 PSU · Windows 11"
        ],
        img: "images/products/azure-3-ultra7.jpg",
        alt: "White Skytech Azure 3 gaming PC tower with a glass side panel, liquid cooler, and multicolor RGB fans",
        url: "https://www.walmart.com/ip/Skytech-Gaming-Azure-3-Gaming-PC-Intel-Ultra-7-270K-PLUS-5-4GHz-NVIDIA-RTX-5060-Ti-8GB-VRAM-1TB-Gen4-NVMe-SSD-32GB-DDR5-RAM-6000-850W-GOLD-ATX-3-PSU/20221119536"
    },
    {
        id: "skytech-crystal",
        name: "Skytech Crystal Gaming PC",
        gpuShort: "RTX 5060",
        gpu: "GeForce RTX 5060 8GB GDDR7",
        category: "1080p",
        price: 1499.99,
        wasPrice: null,
        retailer: "Amazon",
        seller: null,
        specLine: "Ryzen 7 5700 · RTX 5060 · 32GB",
        desc: "A high-frame-rate 1080p build with 32GB of RAM and a 1TB M.2 drive. Amazon says it usually ships in 2 to 3 days.",
        features: [
            "AMD Ryzen 7 5700",
            "GeForce RTX 5060 8GB GDDR7",
            "32GB DDR4-3200",
            "1TB NVMe M.2 SSD",
            "650W 80+ Gold PSU · Windows 11"
        ],
        img: "images/products/skytech-crystal.jpg",
        alt: "Black Skytech Crystal gaming PC tower with glass panels and rainbow RGB fans",
        url: "https://www.amazon.com/dp/B0G2RDTD1Y"
    },
    {
        id: "quartz-i1460",
        name: "Thermaltake LCGS Quartz i1460",
        gpuShort: "RTX 5060",
        gpu: "GeForce RTX 5060 8GB",
        category: "1080p",
        price: 1249.99,
        wasPrice: null,
        retailer: "Walmart",
        seller: "Newegg Inc.",
        specLine: "Core i5-14400F · RTX 5060 · 16GB",
        desc: "A white 1080p tower with 16GB of RGB DDR4 and a 1TB NVMe drive. Sold by Newegg Inc. and fulfilled by Walmart.",
        features: [
            "Intel Core i5-14400F",
            "GeForce RTX 5060 8GB",
            "16GB DDR4-3600 RGB ToughRam",
            "1TB NVMe M.2 SSD",
            "Wi-Fi · Windows 11"
        ],
        img: "images/products/quartz-i1460.jpg",
        alt: "White Thermaltake LCGS Quartz i1460 gaming tower with a glass side panel and RGB fans",
        url: "https://www.walmart.com/ip/Thermaltake-LCGS-Quartz-i1460-Gaming-Desktop-Intel-Core-i5-14400F-ToughRam-DDR4-3600Mhz-16GB-RGB-Memory-NVIDIA-GeForce-RTX-5060-1TB-NVMe-M-2-WiFi-Win/17788553321"
    },
    {
        id: "thermaltake-5750s",
        name: "Thermaltake LCGS NE 5750S-V170S",
        gpuShort: "RTX 3050",
        gpu: "GeForce RTX 3050 6GB GDDR6",
        category: "1080p",
        price: 919.99,
        wasPrice: 999.99,
        retailer: "Newegg",
        seller: "Newegg",
        specLine: "Ryzen 7 5700 · RTX 3050 · 16GB",
        desc: "A budget 1080p tower in a white case with a 1TB drive and Wi-Fi. Sold and shipped by Newegg.",
        features: [
            "AMD Ryzen 7 5700",
            "GeForce RTX 3050 6GB GDDR6",
            "16GB DDR4-3200",
            "1TB NVMe SSD",
            "ARGB tower air cooler · 650W PSU · Wi-Fi · Windows 11"
        ],
        img: "https://c1.neweggimages.com/productimage/nb1280/83-100-175-04.png",
        alt: "White Thermaltake LCGS NE 5750S gaming tower with a glass side panel and RGB fans",
        url: "https://www.newegg.com/p/N82E16883100175"
    },
    {
        id: "kotin-value",
        name: "KOTIN Value Gaming PC",
        gpuShort: "RTX 3050",
        gpu: "GeForce RTX 3050 6GB",
        category: "1080p",
        price: 899.99,
        wasPrice: null,
        retailer: "Amazon",
        seller: null,
        specLine: "Ryzen 5 5500 · RTX 3050 · 16GB",
        desc: "A budget-friendly 1080p starter with 1TB of storage. Check the Amazon listing for the exact configuration.",
        features: [
            "AMD Ryzen 5 5500",
            "GeForce RTX 3050 6GB",
            "16GB DDR4",
            "1TB SSD",
            "650W 80+ Gold PSU · Windows 11 Home"
        ],
        img: "images/products/kotin-value.jpg",
        alt: "Black KOTIN Value gaming PC tower with a mesh front and blue and purple RGB fans",
        url: "https://www.amazon.com/dp/B0HP587Q4L"
    },
    {
        id: "thermaltake-i1470",
        name: "Thermaltake LCGS NE i1470-V170S R4",
        gpuShort: "RTX 5070",
        gpu: "GeForce RTX 5070 12GB GDDR7",
        category: "1440p",
        price: 1769.99,
        wasPrice: 1999.99,
        retailer: "Newegg",
        seller: "Newegg",
        specLine: "Core i5-14400F · RTX 5070 · 32GB",
        desc: "A 1440p build in a white case with 12GB of video memory and an 850W Gold power supply. Newegg lists $1,999.99 before this sale.",
        features: [
            "Intel Core i5-14400F",
            "GeForce RTX 5070 12GB GDDR7",
            "32GB DDR4-3200",
            "1TB NVMe SSD",
            "ARGB tower air cooler · 850W 80+ Gold ATX 3.0 PSU · Windows 11 Home"
        ],
        img: "https://c1.neweggimages.com/productimage/nb1280/83-100-156-01.jpg",
        alt: "White Thermaltake LCGS NE i1470 gaming tower with a glass side panel and pink and white RGB fans",
        url: "https://www.newegg.com/thermaltake-gaming-desktop-pc-geforce-rtx-5070-intel-core-i5-14400f-32gb-ddr4-1tb-nvme-ssd/p/N82E16883100156"
    },
    {
        id: "cyberpowerpc-gxi",
        name: "CyberPowerPC Gamer Xtreme",
        gpuShort: "RTX 5070",
        gpu: "GeForce RTX 5070 12GB",
        category: "1440p",
        price: 2149.99,
        wasPrice: null,
        retailer: "Amazon",
        seller: null,
        specLine: "Ryzen 9 9900X · RTX 5070 · 32GB",
        desc: "A gaming-first 1440p build with 12 cores and the RTX 5070. Amazon shows a typical price of $2,353.97 for this build.",
        features: [
            "AMD Ryzen 9 9900X",
            "GeForce RTX 5070 12GB",
            "32GB DDR5",
            "1TB PCIe 4.0 SSD",
            "Windows 11 Home"
        ],
        img: "images/products/cyberpowerpc-gxi.jpg",
        alt: "Black CyberPowerPC Gamer Xtreme tower with RGB fans, shown with a keyboard and mouse",
        url: "https://www.amazon.com/dp/B0DXVFWSS7"
    },
    {
        id: "archangel-5",
        name: "Skytech Gaming Archangel 5",
        gpuShort: "RTX 5070",
        gpu: "GeForce RTX 5070 12GB GDDR7",
        category: "1440p",
        price: 2299.99,
        wasPrice: null,
        retailer: "Walmart",
        seller: "Walmart.com",
        specLine: "Core Ultra 7 270K Plus · RTX 5070 · 32GB",
        desc: "A strong 1440p tower in a white case with a 360mm liquid cooler, 32GB of fast DDR5, and a 1TB Gen4 drive. Sold and shipped by Walmart.com.",
        features: [
            "Intel Core Ultra 7 270K Plus (up to 5.4GHz)",
            "GeForce RTX 5070 12GB GDDR7",
            "32GB DDR5-6000",
            "1TB Gen4 NVMe SSD",
            "360mm ARGB AIO cooler · 750W 80+ Gold PSU · Windows 11"
        ],
        img: "images/products/archangel-5.jpg",
        alt: "White Skytech Archangel 5 gaming PC tower with a glass side panel, liquid cooler, and RGB fans",
        url: "https://www.walmart.com/ip/Skytech-Gaming-Archangel-5-Gaming-PC-Intel-Ultra-7-270K-PLUS-5-4GHz-NVIDIA-RTX-5070-12GB-VRAM-1TB-Gen4-NVMe-SSD-32GB-DDR5-RAM-6000-750W-GOLD-PSU-360/20231808976"
    },
    {
        id: "kotin-x3d",
        name: "KOTIN X3D Ultimate Gaming PC",
        gpuShort: "RTX 5070",
        gpu: "GeForce RTX 5070 12GB",
        category: "1440p",
        price: 2499.99,
        wasPrice: null,
        retailer: "Amazon",
        seller: null,
        specLine: "Ryzen 7 9800X3D · RTX 5070 · 32GB",
        desc: "Built around the 9800X3D, one of the fastest gaming CPUs. A high-frame-rate 1440p pick with an 11.3-inch smart display and a 360mm liquid cooler.",
        features: [
            "AMD Ryzen 7 9800X3D",
            "GeForce RTX 5070 12GB",
            "32GB DDR5",
            "1TB NVMe SSD",
            "11.3-inch smart display · 360mm liquid cooler · 850W 80+ Gold PSU · Windows 11"
        ],
        img: "images/products/kotin-x3d.jpg",
        alt: "Black KOTIN X3D Ultimate gaming tower with a glass side panel, RGB fans, and an LCD screen with temperature readings",
        url: "https://www.amazon.com/dp/B0H55PPW4K"
    },
    {
        id: "skytech-azure-r7",
        name: "Skytech Gaming Azure 3 (Ryzen 7 7700)",
        gpuShort: "RTX 5060",
        gpu: "GeForce RTX 5060 8GB",
        category: "1080p",
        price: 1779.99,
        wasPrice: null,
        retailer: "Walmart",
        seller: "Skytech",
        specLine: "Ryzen 7 7700 · RTX 5060 · 32GB",
        desc: "A black Ryzen 7 tower with 32GB of DDR5 and a 1TB Gen4 drive. Sold by Skytech on Walmart.",
        features: [
            "AMD Ryzen 7 7700",
            "GeForce RTX 5060 8GB",
            "32GB DDR5-6000",
            "1TB Gen4 NVMe SSD",
            "650W 80+ Gold PSU · Wi-Fi · Windows 11"
        ],
        img: "images/products/skytech-azure-r7.jpg",
        alt: "Black Skytech Azure 3 gaming tower with a glass side panel and blue and purple RGB fans",
        url: "https://www.walmart.com/ip/Skytech-Azure-Gaming-PC-Desktop-AMD-Ryzen-7-7700-NVIDIA-GeForce-RTX-5060-1TB-Gen4-NVMe-SSD-32GB-DDR5-RAM-Windows-11/17458305899"
    },
    {
        id: "stormcraft-phantom",
        name: "STORMCRAFT PHANTOM",
        gpuShort: "RTX 5080",
        gpu: "GeForce RTX 5080 16GB GDDR7",
        category: "4K",
        price: 3449.99,
        wasPrice: 3899.99,
        retailer: "Newegg",
        seller: "Newegg",
        specLine: "Core Ultra 7 265F · RTX 5080 · 32GB",
        desc: "The 4K pick in the lineup. The RTX 5080 and a 360mm liquid cooler handle 4K Ultra settings. Newegg lists $3,899.99 before this sale.",
        features: [
            "Intel Core Ultra 7 265F",
            "GeForce RTX 5080 16GB GDDR7",
            "32GB DDR5-6000",
            "2TB Gen4 NVMe SSD",
            "360mm AIO liquid cooler · 850W 80+ Gold PSU · Windows 11 Home"
        ],
        img: "https://c1.neweggimages.com/productimage/nb1280/83-420-035-01.jpg",
        alt: "Black STORMCRAFT PHANTOM gaming tower with a glass side panel, teal RGB fans, and an LCD screen",
        url: "https://www.newegg.com/stormcraft-gaming-desktop-pc-geforce-rtx-5080-intel-core-ultra-7-265f-32gb-ddr5-2tb-ssd-phantom/p/N82E16883420035"
    }
];

const CART_KEY = "voltix-cart-v1";

const productById = new Map(PRODUCTS.map(function (p) { return [p.id, p]; }));

const state = {
    category: "All",
    retailer: "All",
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
const retailerRowEl = $("retailer-row");
const searchInput = $("search-input");
const sortSelect = $("sort-select");
const clearFiltersBtn = $("clear-filters");

const cartDrawer = $("cart-drawer");
const drawerOverlay = $("drawer-overlay");
const cartItemsEl = $("cart-items");
const cartEmptyEl = $("cart-empty");
const cartFootEl = $("cart-foot");
const cartSubtotalEl = $("cart-subtotal");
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
const modalMeta = $("modal-meta");
const modalPrice = $("modal-price");
const modalOldPrice = $("modal-old-price");
const modalDesc = $("modal-desc");
const modalFeatures = $("modal-features");
const modalStoreLink = $("modal-store-link");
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

function formatSave(amount) {
    return "$" + amount.toLocaleString("en-US", {
        minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
        maximumFractionDigits: 2
    });
}

function storeLine(p) {
    if (p.retailer === "Newegg") return "Sold and shipped by Newegg";
    if (p.retailer === "Walmart") {
        return p.seller === "Walmart.com"
            ? "Sold by Walmart.com"
            : "Sold by " + p.seller + " on Walmart";
    }
    return "Listed on Amazon";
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
        const matchRetailer = state.retailer === "All" || p.retailer === state.retailer;
        const haystack = [p.name, p.gpu, p.specLine, p.category, p.retailer, p.seller || "", p.desc].join(" ").toLowerCase();
        const matchSearch = !query || haystack.indexOf(query) !== -1;
        return matchCategory && matchRetailer && matchSearch;
    });

    if (state.sort === "price-asc") {
        list.sort(function (a, b) { return a.price - b.price; });
    } else if (state.sort === "price-desc") {
        list.sort(function (a, b) { return b.price - a.price; });
    }

    return list;
}

function productCardHTML(p, index, featured) {
    const saveBadge = p.wasPrice
        ? '<span class="product-save">Save ' + formatSave(p.wasPrice - p.price) + "</span>"
        : "";
    const oldPrice = p.wasPrice ? "<s>" + formatMoney(p.wasPrice) + "</s>" : "";
    const number = String(index + 1).padStart(2, "0");
    const cardClass = "product-card" + (featured ? " is-featured" : "");
    const blurb = featured
        ? '<p class="product-blurb">' + p.desc + "</p>"
        : "";

    return (
        '<article class="' + cardClass + '" data-retailer="' + p.retailer + '">' +
            '<div class="product-media">' +
                '<span class="product-index" aria-hidden="true">' + number + "</span>" +
                '<button type="button" class="product-media-btn" data-open="' + p.id + '" aria-label="View details for ' + p.name + '">' +
                    '<img src="' + p.img + '" alt="' + p.alt + '" loading="lazy" decoding="async">' +
                "</button>" +
                '<div class="product-flags">' +
                    '<span class="product-badge is-store">' + p.retailer + "</span>" +
                    saveBadge +
                "</div>" +
            "</div>" +
            '<div class="product-info">' +
                '<div class="product-meta">' +
                    '<span class="product-cat">' + p.category + "</span>" +
                    '<span class="product-brand">' + p.gpuShort + "</span>" +
                "</div>" +
                '<h3 class="product-name">' +
                    '<button type="button" data-open="' + p.id + '">' + p.name + "</button>" +
                "</h3>" +
                '<p class="product-spec">' + p.specLine + "</p>" +
                blurb +
                '<p class="product-store">' + p.retailer + " · Price checked " + PRICE_CHECKED_SHORT + "</p>" +
                '<div class="product-foot">' +
                    '<p class="price">' + oldPrice + "<strong>" + formatMoney(p.price) + "</strong></p>" +
                    '<button type="button" class="add-btn" data-add="' + p.id + '" aria-label="Add ' + p.name + ' to cart"><span>Add to cart</span><span class="add-btn-icon" aria-hidden="true">+</span></button>' +
                "</div>" +
            "</div>" +
        "</article>"
    );
}

function getFeaturedIndexes(count) {
    // Pick featured cards so every row of the three-column grid stays full.
    if (count === 12) return [0, 5, 10];
    if (count > 1 && count % 3 === 2) return [0];
    if (count > 1 && count % 3 === 1) return [0, 2];
    return [];
}

function renderProducts() {
    const list = getVisibleProducts();
    const featuredIndexes = getFeaturedIndexes(list.length);

    gridEl.innerHTML = list.map(function (p, index) {
        return productCardHTML(p, index, featuredIndexes.indexOf(index) !== -1);
    }).join("");
    gridEl.classList.toggle("is-single", list.length === 1);
    resultsCountEl.textContent =
        "Showing " + list.length + (list.length === 1 ? " build" : " builds");

    const isEmpty = list.length === 0;
    emptyEl.hidden = !isEmpty;
    gridEl.hidden = isEmpty;
}

function updateFilterChips() {
    filterRowEl.querySelectorAll(".filter-chip").forEach(function (chip) {
        const active = chip.dataset.filter === state.category;
        chip.classList.toggle("is-active", active);
        chip.setAttribute("aria-pressed", String(active));
    });
    retailerRowEl.querySelectorAll(".filter-chip").forEach(function (chip) {
        const active = chip.dataset.retailer === state.retailer;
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
                    '<p class="cart-item-unit">' + p.retailer + " · Price checked " + PRICE_CHECKED_SHORT + "</p>" +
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
    cartTotalEl.textContent = formatMoney(subtotal);
    cartShipNoteEl.textContent =
        "Demo cart only. Prices were checked " + PRICE_CHECKED + " at the listed store. Tax and shipping are set by the store.";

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

    modalCategory.textContent = p.category + " build";
    modalTitle.textContent = p.name;
    modalMeta.textContent = storeLine(p) + " · Price checked " + PRICE_CHECKED;

    modalPrice.textContent = formatMoney(p.price);
    if (p.wasPrice) {
        modalOldPrice.textContent = formatMoney(p.wasPrice);
        modalOldPrice.hidden = false;
    } else {
        modalOldPrice.hidden = true;
    }

    modalDesc.textContent = p.desc;
    modalFeatures.innerHTML = p.features.map(function (feature) {
        return "<li>" + feature + "</li>";
    }).join("");

    modalStoreLink.href = p.url;
    modalStoreLink.textContent = "View at " + p.retailer + " ↗";
    modalStoreLink.setAttribute("aria-label", "View " + p.name + " on " + p.retailer + " (opens in a new tab)");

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
        state.retailer = "All";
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

retailerRowEl.addEventListener("click", function (event) {
    const chip = event.target.closest(".filter-chip");
    if (!chip) return;

    state.retailer = chip.dataset.retailer;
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
    state.retailer = "All";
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
        "This is a demo store. Checkout is not connected to a payment system, so no order was placed. To buy a PC, open its build details and click View at store.";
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
