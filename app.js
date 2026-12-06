// =============================================
// Proyecto: Catálogo de Autos y Motos con Fotos Reales
// Materia: Desarrollo de Frontend I
// =============================================

// ============ DATOS: AUTOS + MOTOS ============
const cars = [
    // ----- AUTOS -----
    {
        id: 1,
        name: "Toyota Corolla",
        brand: "Toyota",
        type: "auto",
        image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&q=80",
        year: 2024, price: 289900,
        fuel: "Gasolina", transmission: "Automática",
        power: "169 HP", seats: 5, color: "Rojo"
    },
    {
        id: 2,
        name: "Honda Civic",
        brand: "Honda",
        type: "auto",
        image: "https://images.unsplash.com/photo-1606611013016-969c19ba27bb?w=600&q=80",
        year: 2024, price: 349900,
        fuel: "Gasolina", transmission: "CVT",
        power: "180 HP", seats: 5, color: "Azul"
    },
    {
        id: 3,
        name: "Tesla Model 3",
        brand: "Tesla",
        type: "auto",
        image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&q=80",
        year: 2024, price: 849900,
        fuel: "Eléctrico", transmission: "Automática",
        power: "283 HP", seats: 5, color: "Blanco"
    },
    {
        id: 4,
        name: "Ford Mustang",
        brand: "Ford",
        type: "auto",
        image: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?w=600&q=80",
        year: 2023, price: 899900,
        fuel: "Gasolina", transmission: "Manual",
        power: "450 HP", seats: 4, color: "Negro"
    },
    {
        id: 5,
        name: "Mazda CX-5",
        brand: "Mazda",
        type: "auto",
        image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600&q=80",
        year: 2024, price: 549900,
        fuel: "Gasolina", transmission: "Automática",
        power: "187 HP", seats: 5, color: "Gris"
    },
    {
        id: 6,
        name: "Chevrolet Camaro",
        brand: "Chevrolet",
        type: "auto",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&q=80",
        year: 2023, price: 799900,
        fuel: "Gasolina", transmission: "Automática",
        power: "335 HP", seats: 4, color: "Amarillo"
    },
    {
        id: 7,
        name: "BMW Serie 3",
        brand: "BMW",
        type: "auto",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80",
        year: 2024, price: 949900,
        fuel: "Gasolina", transmission: "Automática",
        power: "255 HP", seats: 5, color: "Azul"
    },
    {
        id: 8,
        name: "Nissan GT-R",
        brand: "Nissan",
        type: "auto",
        image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&q=80",
        year: 2024, price: 2499900,
        fuel: "Gasolina", transmission: "Automática",
        power: "565 HP", seats: 4, color: "Blanco"
    },
    {
        id: 9,
        name: "Tesla Model Y",
        brand: "Tesla",
        type: "auto",
        image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&q=80",
        year: 2024, price: 1099900,
        fuel: "Eléctrico", transmission: "Automática",
        power: "384 HP", seats: 5, color: "Negro"
    },
    {
        id: 10,
        name: "Volkswagen Jetta",
        brand: "Volkswagen",
        type: "auto",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&q=80",
        year: 2023, price: 419900,
        fuel: "Gasolina", transmission: "Automática",
        power: "150 HP", seats: 5, color: "Gris"
    },
    {
        id: 11,
        name: "Audi A4",
        brand: "Audi",
        type: "auto",
        image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=600&q=80",
        year: 2024, price: 899900,
        fuel: "Gasolina", transmission: "Automática",
        power: "261 HP", seats: 5, color: "Blanco"
    },
    {
        id: 12,
        name: "Mercedes-Benz Clase C",
        brand: "Mercedes",
        type: "auto",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80",
        year: 2024, price: 969900,
        fuel: "Gasolina", transmission: "Automática",
        power: "255 HP", seats: 5, color: "Negro"
    },

    // ----- MOTOS -----
    {
        id: 13,
        name: "Yamaha MT-07",
        brand: "Yamaha",
        type: "moto",
        image: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?w=600&q=80",
        year: 2024, price: 189900,
        fuel: "Gasolina", transmission: "Manual",
        power: "73 HP", seats: 2, color: "Azul"
    },
    {
        id: 14,
        name: "Kawasaki Ninja",
        brand: "Kawasaki",
        type: "moto",
        image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&q=80",
        year: 2024, price: 249900,
        fuel: "Gasolina", transmission: "Manual",
        power: "120 HP", seats: 2, color: "Verde"
    },
    {
        id: 15,
        name: "Ducati Panigale",
        brand: "Ducati",
        type: "moto",
        image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&q=80",
        year: 2024, price: 899900,
        fuel: "Gasolina", transmission: "Automática",
        power: "214 HP", seats: 1, color: "Rojo"
    },
    {
        id: 16,
        name: "Royal Enfield Classic",
        brand: "Royal Enfield",
        type: "moto",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80",
        year: 2023, price: 129900,
        fuel: "Gasolina", transmission: "Manual",
        power: "27 HP", seats: 2, color: "Rojo"
    },
    {
        id: 17,
        name: "Honda CB650R",
        brand: "Honda",
        type: "moto",
        image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&q=80",
        year: 2024, price: 219900,
        fuel: "Gasolina", transmission: "Manual",
        power: "94 HP", seats: 2, color: "Negro"
    },
    {
        id: 18,
        name: "BMW S1000RR",
        brand: "BMW",
        type: "moto",
        image: "https://images.unsplash.com/photo-1580414057403-c5f451f30e1c?w=600&q=80",
        year: 2024, price: 749900,
        fuel: "Gasolina", transmission: "Automática",
        power: "205 HP", seats: 1, color: "Blanco"
    }
];

// ============ ESTADO ============
let currentBrand = "all";
let searchTerm = "";
let favorites = JSON.parse(localStorage.getItem("autos_favorites")) || [];

// ============ REFERENCIAS DOM ============
const carGrid      = document.getElementById("carGrid");
const carCount     = document.getElementById("carCount");
const emptyMessage = document.getElementById("emptyMessage");
const filtersBox   = document.getElementById("filters");
const searchInput  = document.getElementById("searchInput");
const favBtn       = document.getElementById("favBtn");
const favCount     = document.getElementById("favCount");
const favPanel     = document.getElementById("favPanel");
const favList      = document.getElementById("favList");
const closeFav     = document.getElementById("closeFav");
const overlay      = document.getElementById("overlay");
const modal        = document.getElementById("modal");
const modalBody    = document.getElementById("modalBody");
const modalClose   = document.getElementById("modalClose");

// ============ INICIALIZACIÓN ============
init();

function init() {
    renderFilters();
    renderCars();
    updateFavCount();
    renderFavList();
}

// ============ 1. FILTROS (TODOS + MARCAS) ============
function renderFilters() {
    const brands = ["all", ...new Set(cars.map(car => car.brand))];

    filtersBox.innerHTML = "";
    brands.forEach(brand => {
        const btn = document.createElement("button");
        btn.className = "filter-btn" + (brand === "all" ? " active" : "");
        btn.textContent = brand === "all" ? "Todos" : brand;
        btn.dataset.brand = brand;
        btn.addEventListener("click", () => {
            currentBrand = brand;
            document.querySelectorAll(".filter-btn")
                .forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            renderCars();
        });
        filtersBox.appendChild(btn);
    });
}

// ============ 2. RENDERIZAR CATÁLOGO ============
function renderCars() {
    const filtered = cars.filter(car => {
        const matchesBrand  = currentBrand === "all" || car.brand === currentBrand;
        const matchesSearch = car.name.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesBrand && matchesSearch;
    });

    carGrid.innerHTML = "";
    carCount.textContent = filtered.length;

    if (filtered.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }
    emptyMessage.style.display = "none";

    filtered.forEach(car => {
        const isFav = favorites.includes(car.id);
        const typeLabel = car.type === "moto" ? "🏍️ Moto" : "🚗 Auto";

        const card = document.createElement("div");
        card.className = "car-card";
        card.innerHTML = `
            <div class="car-img">
                <span class="car-brand-tag">${typeLabel} · ${car.brand}</span>
                <button class="btn-heart ${isFav ? 'active' : ''}" data-id="${car.id}">
                    ${isFav ? '⭐' : '☆'}
                </button>
                <img 
                    src="${car.image}" 
                    alt="${car.name}" 
                    class="car-photo"
                    loading="lazy"
                    onerror="this.src='https://via.placeholder.com/600x400/dfe6f5/2a5298?text=${encodeURIComponent(car.name)}'"
                >
            </div>
            <div class="car-info">
                <h3 class="car-name">${car.name}</h3>
                <p class="car-specs">${car.year} · ${car.transmission} · ${car.power}</p>
                <p class="car-price">$${car.price.toLocaleString('es-MX')}</p>
                <div class="car-actions">
                    <button class="btn-detail" data-id="${car.id}">
                        Ver detalle
                    </button>
                </div>
            </div>
        `;
        carGrid.appendChild(card);
    });
}

// ============ 3. DELEGACIÓN DE EVENTOS ============
carGrid.addEventListener("click", (e) => {
    const id = Number(e.target.dataset.id);
    if (!id) return;

    if (e.target.classList.contains("btn-heart")) toggleFavorite(id);
    if (e.target.classList.contains("btn-detail")) openModal(id);
});

// ============ 4. FAVORITOS ============
function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(f => f !== id);
    } else {
        favorites.push(id);
    }
    saveFavorites();
    renderCars();
    updateFavCount();
    renderFavList();
}

function saveFavorites() {
    localStorage.setItem("autos_favorites", JSON.stringify(favorites));
}

function updateFavCount() {
    favCount.textContent = favorites.length;
}

function renderFavList() {
    favList.innerHTML = "";

    if (favorites.length === 0) {
        favList.innerHTML = '<p class="fav-empty">Aún no tienes vehículos favoritos.</p>';
        return;
    }

    favorites.forEach(id => {
        const car = cars.find(c => c.id === id);
        if (!car) return;

        const item = document.createElement("div");
        item.className = "fav-item";
        item.innerHTML = `
            <img src="${car.image}" alt="${car.name}" class="fav-item-img">
            <div class="fav-item-info">
                <p class="fav-item-name">${car.name}</p>
                <p class="fav-item-price">$${car.price.toLocaleString('es-MX')}</p>
            </div>
            <button class="btn-remove-fav" data-id="${car.id}">✕</button>
        `;
        favList.appendChild(item);
    });

    favList.querySelectorAll(".btn-remove-fav").forEach(btn => {
        btn.addEventListener("click", () => toggleFavorite(Number(btn.dataset.id)));
    });
}

// Abrir / cerrar panel de favoritos
favBtn.addEventListener("click", () => {
    favPanel.classList.add("open");
    overlay.classList.add("active");
});
closeFav.addEventListener("click", closeFavPanel);
overlay.addEventListener("click", closeFavPanel);

function closeFavPanel() {
    favPanel.classList.remove("open");
    overlay.classList.remove("active");
}

// ============ 5. MODAL DETALLE ============
function openModal(id) {
    const car = cars.find(c => c.id === id);
    if (!car) return;

    const typeLabel = car.type === "moto" ? "🏍️ Motocicleta" : "🚗 Automóvil";

    modalBody.innerHTML = `
        <img src="${car.image}" alt="${car.name}" class="modal-photo">
        <h2 class="modal-title">${car.name}</h2>
        <p class="modal-brand">${typeLabel} · ${car.brand}</p>
        <ul class="modal-specs">
            <li><strong>Año</strong> <span>${car.year}</span></li>
            <li><strong>Combustible</strong> <span>${car.fuel}</span></li>
            <li><strong>Transmisión</strong> <span>${car.transmission}</span></li>
            <li><strong>Potencia</strong> <span>${car.power}</span></li>
            <li><strong>Asientos</strong> <span>${car.seats}</span></li>
            <li><strong>Color</strong> <span>${car.color}</span></li>
        </ul>
        <p class="modal-price">$${car.price.toLocaleString('es-MX')}</p>
    `;
    modal.classList.add("active");
}

modalClose.addEventListener("click", () => modal.classList.remove("active"));
modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("active");
});

// ============ 6. BUSCADOR ============
searchInput.addEventListener("input", (e) => {
    searchTerm = e.target.value;
    renderCars();
});

// ============ 7. CERRAR CON ESC ============
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        modal.classList.remove("active");
        closeFavPanel();
    }
});