
/* =========================================
   CAR MARKET
   MAIN JAVASCRIPT
========================================= */

// 1. MOCKAPI CONFIGURATION

const API_BASE = "https://6b1b814211ecea21e8b71656.mockapi.io";

const CARS_URL = `${API_BASE}/cars`;
const CATEGORIES_URL = `${API_BASE}/categories`;


// 2. DEFAULT CATEGORIES

const defaultCategories = [
    {
        name: "Sedan",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500",
        description: "Kundalik foydalanish uchun sedanlar"
    },
    {
        name: "SUV",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=500",
        description: "Keng va qulay SUV avtomobillar"
    },
    {
        name: "Sport",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500",
        description: "Sport avtomobillar"
    },
    {
        name: "Electric",
        image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=500",
        description: "Elektr avtomobillar"
    }
];


// 3. DEFAULT CARS

const defaultCars = [
    {
        name: "BMW M4 Competition",
        brand: "BMW",
        model: "M4 Competition",
        price: 95000,
        year: 2023,
        mileage: 12000,
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1000",
        fuel: "Benzin",
        transmission: "Avtomat",
        color: "Qora",
        category: "Sport",
        description: "BMW M4 Competition — kuchli dvigatel, sport xarakteri va zamonaviy texnologiyalarni birlashtirgan premium avtomobil."
    },
    {
        name: "Mercedes-Benz E-Class",
        brand: "Mercedes-Benz",
        model: "E 300",
        price: 68000,
        year: 2022,
        mileage: 18000,
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1000",
        fuel: "Benzin",
        transmission: "Avtomat",
        color: "Oq",
        category: "Sedan",
        description: "Mercedes-Benz E-Class qulay salon, xavfsizlik tizimlari va nafis dizayni bilan ajralib turadi."
    },
    {
        name: "Porsche 911 Carrera",
        brand: "Porsche",
        model: "911 Carrera",
        price: 135000,
        year: 2024,
        mileage: 5000,
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1000",
        fuel: "Benzin",
        transmission: "Avtomat",
        color: "Kulrang",
        category: "Sport",
        description: "Porsche 911 Carrera — yuqori unumdorlik va haydash zavqini taklif qiluvchi sport avtomobili."
    },
    {
        name: "Tesla Model 3",
        brand: "Tesla",
        model: "Model 3",
        price: 42000,
        year: 2023,
        mileage: 9000,
        image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1000",
        fuel: "Elektr",
        transmission: "Avtomat",
        color: "Oq",
        category: "Electric",
        description: "Tesla Model 3 zamonaviy elektr platformasi, tejamkorligi va texnologik saloni bilan mashhur."
    },
    {
        name: "Toyota Land Cruiser",
        brand: "Toyota",
        model: "Land Cruiser 300",
        price: 112000,
        year: 2023,
        mileage: 15000,
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1000",
        fuel: "Benzin",
        transmission: "Avtomat",
        color: "Qora",
        category: "SUV",
        description: "Land Cruiser 300 qudrat, ishonchlilik va yo'ldan tashqarida yurish imkoniyatlarini birlashtiradi."
    },
    {
        name: "Audi A6",
        brand: "Audi",
        model: "A6 45 TFSI",
        price: 59000,
        year: 2022,
        mileage: 21000,
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1000",
        fuel: "Benzin",
        transmission: "Avtomat",
        color: "Ko'k",
        category: "Sedan",
        description: "Audi A6 texnologik boshqaruv, sokin salon va zamonaviy dizaynni taklif qiladi."
    }
];


// 4. GLOBAL VARIABLES

let cars = [];
let categories = [];
let activeCategory = "Barchasi";

const page = document.body.dataset.page;

const $ = (selector, root = document) =>
    root.querySelector(selector);


// 5. HELPER FUNCTIONS

const money = (number) => {
    return new Intl.NumberFormat("uz-UZ").format(Number(number) || 0) + " $";
};

const esc = (value) => {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
};

function getStorage(key) {
    try {
        return JSON.parse(localStorage.getItem(key) || "[]");
    } catch {
        return [];
    }
}

function getFavs() {
    return getStorage("carMarketFavorites");
}

function setFavs(data) {
    localStorage.setItem("carMarketFavorites", JSON.stringify(data));
}

function getCart() {
    return getStorage("carMarketCart");
}

function setCart(data) {
    localStorage.setItem("carMarketCart", JSON.stringify(data));
}


// 6. TOAST MESSAGE

function toast(message) {
    const el = $("#toast");

    if (!el) return;

    el.textContent = message;
    el.classList.add("show");

    setTimeout(() => {
        el.classList.remove("show");
    }, 2300);
}


// 7. MOCKAPI REQUEST

async function request(url, method = "GET", data = null) {
    const options = {
        method,
        headers: {
            "Content-Type": "application/json"
        }
    };

    if (data !== null) {
        options.body = JSON.stringify(data);
    }

    const response = await fetch(url, options);

    if (!response.ok) {
        throw new Error(`API xatosi: ${response.status}`);
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
}


// 8. INITIALIZE WEBSITE

async function initialize() {
    renderHeader();
    renderFooter();

    try {
        const results = await Promise.all([
            request(CATEGORIES_URL),
            request(CARS_URL)
        ]);

        categories = results[0];
        cars = results[1];

        // Default categories
        if (categories.length === 0) {
            for (const category of defaultCategories) {
                await request(CATEGORIES_URL, "POST", category);
            }

            categories = await request(CATEGORIES_URL);
        }

        // Default cars
        if (cars.length === 0) {
            for (const car of defaultCars) {
                await request(CARS_URL, "POST", car);
            }

            cars = await request(CARS_URL);
        }

        renderHeader();
        renderFooter();
        renderPage();

    } catch (error) {
        console.error("CAR MARKET ERROR:", error);

        $("#app").innerHTML = `
            <section class="container section">
                <div class="empty-state">
                    <h2 class="text-xl text-white font-bold mb-2">
                        Ma'lumotlarni yuklab bo'lmadi
                    </h2>

                    <p>${esc(error.message)}</p>

                    <p class="mt-2 text-sm">
                        MockAPI URL va cars, categories endpointlarini tekshiring.
                    </p>

                    <button onclick="location.reload()" class="btn-primary mt-4">
                        Qayta urinish
                    </button>
                </div>
            </section>
        `;
    }
}


// 9. HEADER

function renderHeader() {
    const links = [
        ["index.html", "Bosh sahifa", "home"],
        ["cars.html", "Avtomobillar", "cars"],
        ["favorites.html", "Yoqtirganlar", "favorites"],
        ["cart.html", "Savatcha", "cart"],
        ["admin.html", "Admin", "admin"],
        ["contact.html", "Aloqa", "contact"]
    ];

    $("#site-header").innerHTML = `
        <header class="site-header">
            <div class="container h-[76px] flex items-center justify-between gap-4">

                <a href="index.html" class="flex items-center gap-3">
                    <span class="logo-mark">C</span>

                    <span class="font-extrabold tracking-wider text-lg">
                        CAR<span class="text-[#d6ff3f]">MARKET</span>
                    </span>
                </a>

                <nav class="desktop-nav flex items-center gap-7">
                    ${links.map(([href, label, key]) => `
                        <a
                            class="nav-link ${page === key ? "active" : ""}"
                            href="${href}"
                        >
                            ${label}
                        </a>
                    `).join("")}
                </nav>

                <div class="flex items-center gap-2">

                    <a href="favorites.html" class="btn-secondary !p-2.5">
                        ♡ <span id="fav-count">${getFavs().length}</span>
                    </a>

                    <a href="cart.html" class="btn-primary !p-2.5">
                        Savat <span id="cart-count">${getCart().length}</span>
                    </a>

                    <button
                        id="mobile-menu-btn"
                        class="btn-secondary !p-2.5 md:hidden"
                    >
                        ☰
                    </button>

                </div>
            </div>

            <div id="mobile-menu" class="hidden container pb-4 md:hidden">
                <div class="grid grid-cols-2 gap-3">
                    ${links.map(([href, label]) => `
                        <a class="nav-link py-2" href="${href}">
                            ${label}
                        </a>
                    `).join("")}
                </div>
            </div>
        </header>
    `;

    $("#mobile-menu-btn").addEventListener("click", () => {
        $("#mobile-menu").classList.toggle("hidden");
    });
}


// 10. FOOTER

function renderFooter() {
    $("#site-footer").innerHTML = `
        <footer class="footer mt-16">
            <div class="container py-9 flex flex-col md:flex-row justify-between gap-5">

                <div>
                    <a href="index.html" class="font-extrabold text-xl">
                        CAR<span class="text-[#d6ff3f]">MARKET</span>
                    </a>

                    <p class="muted text-sm mt-2">
                        Orzuingizdagi avtomobilni biz bilan toping.
                    </p>
                </div>

                <div class="muted text-sm">
                    © ${new Date().getFullYear()}
                    CAR MARKET. Barcha huquqlar himoyalangan.
                </div>

            </div>
        </footer>
    `;
}


// 11. UPDATE COUNTS

function updateCounts() {
    if ($("#fav-count")) {
        $("#fav-count").textContent = getFavs().length;
    }

    if ($("#cart-count")) {
        $("#cart-count").textContent = getCart().length;
    }
}


// 12. CAR CARD

function carCard(car) {
    const liked = getFavs().includes(String(car.id));

    return `
        <article class="car-card">

            <div class="relative">

                <a href="detail.html?id=${encodeURIComponent(car.id)}">
                    <img
                        class="car-image"
                        src="${esc(car.image)}"
                        alt="${esc(car.name)}"
                        onerror="this.src='https://placehold.co/800x500/17212b/d6ff3f?text=CAR+MARKET'"
                    >
                </a>

                <button
                    class="heart-btn absolute top-3 right-3 ${liked ? "liked" : ""}"
                    data-like="${esc(car.id)}"
                >
                    ${liked ? "♥" : "♡"}
                </button>

                <span class="pill absolute bottom-3 left-3 bg-black/70">
                    ${esc(car.category || "Avtomobil")}
                </span>

            </div>

            <div class="car-card-body">

                <a
                    href="detail.html?id=${encodeURIComponent(car.id)}"
                    class="font-extrabold text-lg hover:text-[#d6ff3f]"
                >
                    ${esc(car.name)}
                </a>

                <div class="car-meta mt-3">
                    <span>◷ ${esc(car.year)}</span>
                    <span>↗ ${esc(car.mileage)} km</span>
                    <span>⚙ ${esc(car.transmission)}</span>
                </div>

                <div class="flex items-center justify-between gap-2 mt-5">

                    <strong class="text-xl text-[#d6ff3f]">
                        ${money(car.price)}
                    </strong>

                    <button
                        class="btn-primary !px-3 !py-2 text-sm"
                        data-add="${esc(car.id)}"
                    >
                        + Savat
                    </button>

                </div>

            </div>
        </article>
    `;
}


// 13. CARD BUTTONS

function bindCardActions() {
    document.querySelectorAll("[data-like]").forEach(button => {
        button.addEventListener("click", () => {
            toggleLike(button.dataset.like);
        });
    });

    document.querySelectorAll("[data-add]").forEach(button => {
        button.addEventListener("click", () => {
            addToCart(button.dataset.add);
        });
    });
}


// 14. FAVORITES

function toggleLike(id) {
    let favorites = getFavs();

    const exists = favorites.includes(String(id));

    favorites = exists
        ? favorites.filter(item => item !== String(id))
        : [...favorites, String(id)];

    setFavs(favorites);

    updateCounts();

    if (page === "favorites") {
        renderFavorites();
    } else if (page === "home" || page === "cars") {
        renderPage();
    }

    toast(
        exists
            ? "Yoqtirganlardan olindi"
            : "Yoqtirganlarga qo'shildi"
    );
}


// 15. ADD TO CART

function addToCart(id) {
    const cart = getCart();

    const item = cart.find(
        item => String(item.id) === String(id)
    );

    if (item) {
        item.qty++;
    } else {
        cart.push({
            id: String(id),
            qty: 1
        });
    }

    setCart(cart);
    updateCounts();

    toast("Savatchaga qo'shildi");
}


// 16. HOME PAGE

function renderHome() {
    $("#app").innerHTML = `
        <section class="container pt-8">

            <div id="hero-carousel" class="hero" data-carousel="slide">

                <div class="relative min-h-[470px] md:min-h-[510px] overflow-hidden">

                    <div class="absolute inset-0" data-carousel-item="active">
                        <img
                            class="w-full h-full object-cover opacity-30"
                            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1400"
                            alt="Porsche sport avtomobili"
                        >
                    </div>

                    <div class="absolute inset-0 hidden" data-carousel-item>
                        <img
                            class="w-full h-full object-cover opacity-30"
                            src="https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1400"
                            alt="BMW avtomobili"
                        >
                    </div>

                    <div class="absolute inset-0 hidden" data-carousel-item>
                        <img
                            class="w-full h-full object-cover opacity-30"
                            src="https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1400"
                            alt="SUV avtomobili"
                        >
                    </div>

                    <div class="relative z-10 min-h-[470px] md:min-h-[510px] p-7 md:p-14 flex items-center">

                        <div class="hero-copy max-w-xl">

                            <span class="pill border-[#d6ff3f66] text-[#d6ff3f]">
                                PREMIUM AVTOMOBILLAR
                            </span>

                            <h1 class="text-4xl md:text-6xl font-extrabold leading-tight mt-5">
                                Hayotingizga mos
                                <span class="text-[#d6ff3f]">avtomobil</span>
                                toping.
                            </h1>

                            <p class="muted mt-5 leading-7">
                                Eng yaxshi avtomobillar, qulay tanlov va ishonchli ma'lumotlar — barchasi bir joyda.
                            </p>

                            <div class="flex flex-wrap gap-3 mt-7">
                                <a href="cars.html" class="btn-primary">
                                    Avtomobillarni ko'rish →
                                </a>

                                <a href="contact.html" class="btn-secondary">
                                    Biz bilan bog'lanish
                                </a>
                            </div>

                            <div class="flex gap-8 mt-9">

                                <div class="stat">
                                    <b class="text-2xl">${cars.length}+</b>
                                    <p class="muted text-xs">Avtomobillar</p>
                                </div>

                                <div class="stat">
                                    <b class="text-2xl">${categories.length}</b>
                                    <p class="muted text-xs">Kategoriyalar</p>
                                </div>

                                <div class="stat">
                                    <b class="text-2xl">24/7</b>
                                    <p class="muted text-xs">Xizmat</p>
                                </div>

                            </div>
                        </div>

                        <div class="absolute right-5 bottom-5 z-20 flex gap-2">

                            <button class="btn-secondary !p-2" data-carousel-prev>
                                ←
                            </button>

                            <button class="btn-secondary !p-2" data-carousel-next>
                                →
                            </button>

                        </div>

                    </div>
                </div>
            </div>
        </section>


        <!-- CATEGORIES AND CARS -->

        <section class="container section">

            <div class="flex items-end justify-between gap-4 mb-6">

                <div>
                    <p class="text-[#d6ff3f] font-bold text-sm">
                        TANLOVINGIZNI QILING
                    </p>

                    <h2 class="section-title mt-2">
                        Kategoriyalar
                    </h2>
                </div>

                <a href="cars.html" class="nav-link">
                    Barchasini ko'rish →
                </a>

            </div>

            <div class="flex gap-3 overflow-x-auto pb-2" id="home-tabs">

                <button class="category-tab active" data-category="Barchasi">
                    Barchasi
                </button>

                ${categories.map(category => `
                    <button
                        class="category-tab"
                        data-category="${esc(category.name)}"
                    >
                        ${esc(category.name)}
                    </button>
                `).join("")}

            </div>

            <div
                id="home-cars"
                class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6"
            >
                ${cars.slice(0, 6).map(carCard).join("")}
            </div>

        </section>
    `;

    // Category filter

    $("#home-tabs").querySelectorAll("button").forEach(button => {
        button.addEventListener("click", () => {

            activeCategory = button.dataset.category;

            $("#home-tabs").querySelectorAll("button").forEach(item => {
                item.classList.toggle("active", item === button);
            });

            const filteredCars = activeCategory === "Barchasi"
                ? cars.slice(0, 6)
                : cars.filter(car => car.category === activeCategory);

            $("#home-cars").innerHTML =
                filteredCars.map(carCard).join("") ||
                '<div class="empty-state col-span-full">Bu kategoriyada avtomobil topilmadi.</div>';

            bindCardActions();
        });
    });

    bindCardActions();
}


// 17. ALL CARS PAGE

function renderCars() {
    $("#app").innerHTML = `
        <section class="container section">

            <div class="mb-8">

                <p class="text-[#d6ff3f] text-sm font-bold">
                    KATALOG
                </p>

                <h1 class="section-title mt-2">
                    Barcha avtomobillar
                </h1>

                <p class="muted mt-2">
                    O'zingizga mos avtomobilni toping.
                </p>

            </div>

            <div class="card-surface p-4 grid md:grid-cols-[1fr_230px] gap-3 mb-7">

                <input
                    id="car-search"
                    class="field"
                    placeholder="Avtomobil nomi yoki brendini qidiring..."
                >

                <select id="car-filter" class="field">

                    <option value="Barchasi">
                        Barcha kategoriyalar
                    </option>

                    ${categories.map(category => `
                        <option value="${esc(category.name)}">
                            ${esc(category.name)}
                        </option>
                    `).join("")}

                </select>

            </div>

            <div
                id="cars-grid"
                class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
            ></div>

        </section>
    `;

    const draw = () => {
        const query = $("#car-search").value.toLowerCase();
        const category = $("#car-filter").value;

        const filtered = cars.filter(car => {

            const matchesCategory =
                category === "Barchasi" || car.category === category;

            const matchesSearch =
                `${car.name} ${car.brand} ${car.model}`
                    .toLowerCase()
                    .includes(query);

            return matchesCategory && matchesSearch;
        });

        $("#cars-grid").innerHTML =
            filtered.map(carCard).join("") ||
            '<div class="empty-state col-span-full">Mos avtomobil topilmadi.</div>';

        bindCardActions();
    };

    $("#car-search").addEventListener("input", draw);
    $("#car-filter").addEventListener("change", draw);

    draw();
}


// 18. FAVORITES PAGE

function renderFavorites() {
    const list = cars.filter(car =>
        getFavs().includes(String(car.id))
    );

    $("#app").innerHTML = `
        <section class="container section">

            <h1 class="section-title mb-2">
                Yoqtirgan avtomobillarim
            </h1>

            <p class="muted mb-7">
                Saqlab qo'ygan avtomobillaringiz.
            </p>

            <div
                id="favorites-grid"
                class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
                ${list.map(carCard).join("") ||
                '<div class="empty-state col-span-full">Hozircha yoqtirilgan avtomobil yo‘q. <a class="text-[#d6ff3f]" href="cars.html">Katalogga o‘tish →</a></div>'}
            </div>

        </section>
    `;

    bindCardActions();
}


// 19. CART PAGE

function renderCart() {
    const items = getCart()
        .map(item => ({
            ...item,
            car: cars.find(car => String(car.id) === String(item.id))
        }))
        .filter(item => item.car);

    const total = items.reduce(
        (sum, item) => sum + Number(item.car.price) * item.qty,
        0
    );

    $("#app").innerHTML = `
        <section class="container section">

            <h1 class="section-title mb-2">
                Savatcha
            </h1>

            <p class="muted mb-7">
                Tanlangan avtomobillaringiz ro'yxati.
            </p>

            <div class="grid lg:grid-cols-[1fr_320px] gap-6">

                <div class="space-y-3">

                    ${items.map(item => `
                        <div class="card-surface p-4 flex flex-col sm:flex-row gap-4 items-center">

                            <img
                                src="${esc(item.car.image)}"
                                class="w-full sm:w-36 h-28 object-cover rounded-xl"
                                alt="${esc(item.car.name)}"
                            >

                            <div class="flex-1">

                                <a
                                    href="detail.html?id=${encodeURIComponent(item.car.id)}"
                                    class="font-extrabold"
                                >
                                    ${esc(item.car.name)}
                                </a>

                                <p class="text-[#d6ff3f] font-bold mt-2">
                                    ${money(item.car.price)}
                                </p>

                                <p class="muted text-xs mt-1">
                                    Soni: ${item.qty}
                                </p>

                            </div>

                            <div class="flex gap-2">

                                <button class="btn-secondary" data-minus="${esc(item.id)}">
                                    −
                                </button>

                                <button class="btn-secondary" data-plus="${esc(item.id)}">
                                    +
                                </button>

                                <button class="btn-secondary text-red-300" data-remove="${esc(item.id)}">
                                    O'chirish
                                </button>

                            </div>

                        </div>
                    `).join("") ||
                    '<div class="empty-state">Savatcha hozircha bosh. <a class="text-[#d6ff3f]" href="cars.html">Avtomobil tanlash →</a></div>'}

                </div>

                <aside class="card-surface p-5 h-fit">

                    <h2 class="font-extrabold text-xl">
                        Buyurtma
                    </h2>

                    <div class="flex justify-between mt-5 muted">
                        <span>Jami avtomobil</span>
                        <span>${items.reduce((sum, item) => sum + item.qty, 0)} ta</span>
                    </div>

                    <div class="flex justify-between mt-3 text-lg font-extrabold">
                        <span>Umumiy</span>
                        <span class="text-[#d6ff3f]">${money(total)}</span>
                    </div>

                    <button id="clear-cart" class="btn-primary w-full mt-6">
                        Savatchani tozalash
                    </button>

                </aside>

            </div>
        </section>
    `;

    document.querySelectorAll("[data-plus]").forEach(button => {
        button.onclick = () => changeQty(button.dataset.plus, 1);
    });

    document.querySelectorAll("[data-minus]").forEach(button => {
        button.onclick = () => changeQty(button.dataset.minus, -1);
    });

    document.querySelectorAll("[data-remove]").forEach(button => {
        button.onclick = () => {
            setCart(
                getCart().filter(item => item.id !== button.dataset.remove)
            );

            updateCounts();
            renderCart();
        };
    });

    $("#clear-cart").onclick = () => {
        setCart([]);
        updateCounts();
        renderCart();
        toast("Savatcha tozalandi");
    };
}


// 20. CHANGE CART QUANTITY

function changeQty(id, delta) {
    let cart = getCart();

    const item = cart.find(
        item => String(item.id) === String(id)
    );

    if (item) {
        item.qty += delta;
    }

    cart = cart.filter(item => item.qty > 0);

    setCart(cart);
    updateCounts();
    renderCart();
}


// 21. CAR DETAIL PAGE

function renderDetail() {
    const id = new URLSearchParams(location.search).get("id");

    const car = cars.find(
        item => String(item.id) === String(id)
    );

    if (!car) {
        $("#app").innerHTML = `
            <section class="container section">
                <div class="empty-state">
                    Avtomobil topilmadi.
                    <a class="text-[#d6ff3f]" href="cars.html">
                        Katalogga qaytish
                    </a>
                </div>
            </section>
        `;

        return;
    }

    $("#app").innerHTML = `
        <section class="container section">

            <a href="cars.html" class="nav-link">
                ← Barcha avtomobillar
            </a>

            <div class="grid lg:grid-cols-2 gap-9 mt-6">

                <div>
                    <img
                        class="detail-image"
                        src="${esc(car.image)}"
                        alt="${esc(car.name)}"
                        onerror="this.src='https://placehold.co/900x600/17212b/d6ff3f?text=CAR+MARKET'"
                    >
                </div>

                <div>

                    <span class="pill">
                        ${esc(car.category)}
                    </span>

                    <h1 class="text-3xl md:text-4xl font-extrabold mt-4">
                        ${esc(car.name)}
                    </h1>

                    <p class="text-[#d6ff3f] text-3xl font-extrabold mt-5">
                        ${money(car.price)}
                    </p>

                    <p class="muted leading-7 mt-5">
                        ${esc(car.description)}
                    </p>

                    <div class="grid grid-cols-2 gap-3 mt-7">

                        ${[
                            ["Brend", car.brand],
                            ["Model", car.model],
                            ["Yili", car.year],
                            ["Yurgani", car.mileage + " km"],
                            ["Yoqilg'i", car.fuel],
                            ["Uzatma", car.transmission],
                            ["Rangi", car.color],
                            ["Kategoriya", car.category]
                        ].map(([key, value]) => `
                            <div class="card-surface p-3">
                                <p class="muted text-xs">${key}</p>
                                <b class="mt-1 block">${esc(value)}</b>
                            </div>
                        `).join("")}

                    </div>

                    <div class="flex flex-wrap gap-3 mt-7">

                        <button id="detail-add" class="btn-primary">
                            Savatchaga qo'shish
                        </button>

                        <button id="detail-like" class="btn-secondary">
                            ${getFavs().includes(String(car.id)) ? "♥ Yoqtirildi" : "♡ Yoqtirish"}
                        </button>

                    </div>

                </div>

            </div>
        </section>
    `;

    $("#detail-add").onclick = () => addToCart(car.id);

    $("#detail-like").onclick = () => {
        toggleLike(car.id);

        $("#detail-like").textContent =
            getFavs().includes(String(car.id))
                ? "♥ Yoqtirildi"
                : "♡ Yoqtirish";
    };
}


// 22. ADMIN PAGE

function renderAdmin() {
    $("#app").innerHTML = `
        <section class="container section">

            <div class="flex flex-wrap justify-between items-end gap-4 mb-7">

                <div>
                    <p class="text-[#d6ff3f] text-sm font-bold">
                        BOSHQARUV
                    </p>

                    <h1 class="section-title mt-2">
                        Admin panel
                    </h1>

                    <p class="muted mt-2">
                        Avtomobillar va kategoriyalarni boshqaring.
                    </p>
                </div>

                <span class="pill">
                    MockAPI • 2 endpoint
                </span>

            </div>

            <div class="flex flex-wrap gap-2 mb-6">

                <button class="category-tab active" data-admin-tab="cars">
                    Avtomobillar (${cars.length})
                </button>

                <button class="category-tab" data-admin-tab="categories">
                    Kategoriyalar (${categories.length})
                </button>

            </div>

            <div id="admin-content"></div>

        </section>
    `;

    document.querySelectorAll("[data-admin-tab]").forEach(button => {
        button.onclick = () => {

            document.querySelectorAll("[data-admin-tab]").forEach(item => {
                item.classList.toggle("active", item === button);
            });

            renderAdminTab(button.dataset.adminTab);
        };
    });

    renderAdminTab("cars");
}


// 23. ADMIN TABS

function renderAdminTab(type) {
    const host = $("#admin-content");

    if (type === "cars") {
        renderAdminCars(host);
    } else {
        renderAdminCategories(host);
    }
}


// 24. ADMIN CARS CRUD

function renderAdminCars(host) {
    host.innerHTML = `
        <div class="card-surface p-5 mb-6">

            <h2 id="car-form-title" class="font-extrabold text-xl mb-4">
                Yangi avtomobil qo'shish
            </h2>

            <form id="car-form" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">

                <input type="hidden" name="id">

                <input class="field" name="name" placeholder="Avtomobil nomi *" required>
                <input class="field" name="brand" placeholder="Brend *" required>
                <input class="field" name="model" placeholder="Model">

                <input class="field" name="price" type="number" min="0" placeholder="Narxi ($) *" required>
                <input class="field" name="year" type="number" placeholder="Yili">
                <input class="field" name="mileage" type="number" placeholder="Yurgani (km)">

                <input class="field" name="image" placeholder="Rasm URL manzili">
                <input class="field" name="fuel" placeholder="Yoqilg'i turi">
                <input class="field" name="transmission" placeholder="Uzatma turi">

                <input class="field" name="color" placeholder="Rangi">

                <select class="field" name="category">
                    ${categories.map(category => `
                        <option value="${esc(category.name)}">
                            ${esc(category.name)}
                        </option>
                    `).join("")}
                </select>

                <textarea
                    class="field sm:col-span-2 lg:col-span-3"
                    name="description"
                    placeholder="To'liq tavsif"
                    rows="3"
                ></textarea>

                <div class="flex gap-2">
                    <button class="btn-primary" type="submit">
                        Saqlash
                    </button>

                    <button class="btn-secondary" type="reset" id="car-cancel">
                        Tozalash
                    </button>
                </div>

            </form>
        </div>

        <h3 class="font-extrabold text-xl mb-3">
            Mavjud avtomobillar
        </h3>

        <div class="admin-table-wrap">

            <table class="admin-table">

                <thead>
                    <tr>
                        <th>Avtomobil</th>
                        <th>Narxi</th>
                        <th>Kategoriya</th>
                        <th>Amallar</th>
                    </tr>
                </thead>

                <tbody>
                    ${cars.map(car => `
                        <tr>
                            <td>${esc(car.name)}</td>
                            <td>${money(car.price)}</td>
                            <td>${esc(car.category)}</td>

                            <td>
                                <button class="text-[#d6ff3f] mr-3" data-edit-car="${esc(car.id)}">
                                    Tahrirlash
                                </button>

                                <button class="text-red-400" data-delete-car="${esc(car.id)}">
                                    O'chirish
                                </button>
                            </td>
                        </tr>
                    `).join("")}
                </tbody>

            </table>

        </div>
    `;

    const form = $("#car-form");

    // CREATE AND UPDATE

    form.onsubmit = async event => {
        event.preventDefault();

        const formData = new FormData(form);
        const obj = Object.fromEntries(formData.entries());

        const id = obj.id;

        delete obj.id;

        obj.price = Number(obj.price);
        obj.year = Number(obj.year) || new Date().getFullYear();
        obj.mileage = Number(obj.mileage) || 0;

        try {
            if (id) {
                await request(`${CARS_URL}/${id}`, "PUT", obj);
            } else {
                await request(CARS_URL, "POST", obj);
            }

            cars = await request(CARS_URL);

            toast(id ? "Avtomobil yangilandi" : "Avtomobil qo'shildi");

            renderAdminCars($("#admin-content"));

        } catch (error) {
            toast(error.message);
        }
    };

    // RESET FORM

    $("#car-cancel").onclick = () => {
        $("#car-form-title").textContent = "Yangi avtomobil qo'shish";
    };

    form.onreset = () => {
        setTimeout(() => {
            $("#car-form-title").textContent = "Yangi avtomobil qo'shish";
        }, 0);
    };

    // EDIT CAR

    document.querySelectorAll("[data-edit-car]").forEach(button => {
        button.onclick = () => {
            const car = cars.find(
                item => String(item.id) === button.dataset.editCar
            );

            if (!car) return;

            Object.entries(car).forEach(([key, value]) => {
                if (form.elements[key]) {
                    form.elements[key].value = value;
                }
            });

            form.elements.id.value = car.id;

            $("#car-form-title").textContent = "Avtomobilni tahrirlash";

            form.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        };
    });

    // DELETE CAR

    document.querySelectorAll("[data-delete-car]").forEach(button => {
        button.onclick = async () => {
            if (!confirm("Avtomobil o'chirilsinmi?")) return;

            try {
                const id = button.dataset.deleteCar;

                await request(`${CARS_URL}/${id}`, "DELETE");

                cars = await request(CARS_URL);

                setFavs(getFavs().filter(item => item !== id));
                setCart(getCart().filter(item => item.id !== id));

                updateCounts();

                toast("Avtomobil o'chirildi");

                renderAdminCars($("#admin-content"));

            } catch (error) {
                toast(error.message);
            }
        };
    });
}


// 25. ADMIN CATEGORIES CRUD

function renderAdminCategories(host) {
    host.innerHTML = `
        <div class="card-surface p-5 mb-6">

            <h2 class="font-extrabold text-xl mb-4">
                Kategoriya qo'shish / tahrirlash
            </h2>

            <form id="category-form" class="grid md:grid-cols-3 gap-3">

                <input type="hidden" name="id">

                <input class="field" name="name" placeholder="Kategoriya nomi *" required>

                <input class="field" name="image" placeholder="Rasm URL">

                <input class="field" name="description" placeholder="Tavsif">

                <div>
                    <button class="btn-primary" type="submit">
                        Saqlash
                    </button>

                    <button class="btn-secondary ml-2" type="reset">
                        Tozalash
                    </button>
                </div>

            </form>

        </div>

        <div class="admin-table-wrap">

            <table class="admin-table">

                <thead>
                    <tr>
                        <th>Nomi</th>
                        <th>Tavsif</th>
                        <th>Amallar</th>
                    </tr>
                </thead>

                <tbody>
                    ${categories.map(category => `
                        <tr>
                            <td>${esc(category.name)}</td>
                            <td>${esc(category.description)}</td>

                            <td>
                                <button class="text-[#d6ff3f] mr-3" data-edit-cat="${esc(category.id)}">
                                    Tahrirlash
                                </button>

                                <button class="text-red-400" data-delete-cat="${esc(category.id)}">
                                    O'chirish
                                </button>
                            </td>
                        </tr>
                    `).join("")}
                </tbody>

            </table>

        </div>
    `;

    const form = $("#category-form");

    // CREATE AND UPDATE CATEGORY

    form.onsubmit = async event => {
        event.preventDefault();

        const obj = Object.fromEntries(
            new FormData(form).entries()
        );

        const id = obj.id;

        delete obj.id;

        try {
            if (id) {
                await request(`${CATEGORIES_URL}/${id}`, "PUT", obj);
            } else {
                await request(CATEGORIES_URL, "POST", obj);
            }

            categories = await request(CATEGORIES_URL);

            toast(id ? "Kategoriya yangilandi" : "Kategoriya qo'shildi");

            renderAdminCategories($("#admin-content"));

        } catch (error) {
            toast(error.message);
        }
    };

    // EDIT CATEGORY

    document.querySelectorAll("[data-edit-cat]").forEach(button => {
        button.onclick = () => {
            const category = categories.find(
                item => String(item.id) === button.dataset.editCat
            );

            if (!category) return;

            Object.entries(category).forEach(([key, value]) => {
                if (form.elements[key]) {
                    form.elements[key].value = value;
                }
            });

            form.elements.id.value = category.id;

            form.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        };
    });

    // DELETE CATEGORY

    document.querySelectorAll("[data-delete-cat]").forEach(button => {
        button.onclick = async () => {
            const category = categories.find(
                item => String(item.id) === button.dataset.deleteCat
            );

            if (!category) return;

            const hasCars = cars.some(
                car => car.category === category.name
            );

            if (hasCars) {
                toast("Avval shu kategoriyadagi avtomobillarni boshqa kategoriyaga o'tkazing");
                return;
            }

            if (!confirm("Kategoriya o'chirilsinmi?")) return;

            try {
                await request(
                    `${CATEGORIES_URL}/${category.id}`,
                    "DELETE"
                );

                categories = await request(CATEGORIES_URL);

                toast("Kategoriya o'chirildi");

                renderAdminCategories($("#admin-content"));

            } catch (error) {
                toast(error.message);
            }
        };
    });
}


// 26. CONTACT PAGE

function renderContact() {
    $("#app").innerHTML = `
        <section class="container section max-w-3xl">

            <p class="text-[#d6ff3f] font-bold text-sm">
                ALOQA
            </p>

            <h1 class="section-title mt-2">
                Biz bilan bog'laning
            </h1>

            <p class="muted mt-3 mb-7">
                Savollaringiz yoki takliflaringiz bo'lsa, quyidagi shaklni to'ldiring.
            </p>

            <form id="contact-form" class="card-surface p-6 grid gap-4">

                <div>
                    <label class="text-sm font-bold block mb-2">
                        Ismingiz
                    </label>

                    <input
                        class="field"
                        required
                        name="name"
                        placeholder="Ismingizni kiriting"
                    >
                </div>

                <div>
                    <label class="text-sm font-bold block mb-2">
                        Email
                    </label>

                    <input
                        class="field"
                        type="email"
                        required
                        name="email"
                        placeholder="example@gmail.com"
                    >
                </div>

                <div>
                    <label class="text-sm font-bold block mb-2">
                        Xabar
                    </label>

                    <textarea
                        class="field"
                        name="message"
                        rows="5"
                        required
                        placeholder="Xabaringiz..."
                    ></textarea>
                </div>

                <button class="btn-primary justify-self-start" type="submit">
                    Xabarni yuborish
                </button>

                <p class="muted text-xs">
                    Demo forma: yuborish bosilganda tasdiq xabari chiqadi.
                </p>

            </form>

        </section>
    `;

    $("#contact-form").onsubmit = event => {
        event.preventDefault();

        toast("Xabaringiz qabul qilindi. Rahmat!");

        event.target.reset();
    };
}


// 27. PAGE ROUTER

function renderPage() {
    updateCounts();

    const pages = {
        home: renderHome,
        cars: renderCars,
        detail: renderDetail,
        favorites: renderFavorites,
        cart: renderCart,
        admin: renderAdmin,
        contact: renderContact
    };

    const currentPage = pages[page] || renderHome;

    currentPage();
}


// 28. START WEBSITE

initialize();
