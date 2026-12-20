const properties = [
  {
    id: 1, title: "Резиденція «Лісова»", type: "Заміський будинок", price: 34500000, area: 286, rooms: 4,
    description: "Приватна резиденція серед ландшафтного саду. Високі стелі, природні матеріали та великі панорамні вікна створюють відчуття простору й спокою.",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
    ]
  },
  {
    id: 2, title: "Пентхаус «Етеріум»", type: "Пентхаус", price: 42800000, area: 212, rooms: 3,
    description: "Сучасний верхній рівень із видовими терасами та авторськими матеріальними рішеннями. Просторове планування ідеально розмежовує приватні й спільні зони.",
    images: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1400&q=85"
    ]
  },
  {
    id: 3, title: "Квартира «Сіріус»", type: "Квартира", price: 12800000, area: 96, rooms: 2,
    description: "Лаконічна квартира з теплими текстурами й продуманим природним освітленням. Гнучке планування дозволяє легко адаптувати простір під ваші звички.",
    images: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1400&q=85"
    ]
  },
  {
    id: 4, title: "Будинок «Сильва»", type: "Заміський будинок", price: 27600000, area: 240, rooms: 4,
    description: "Архітектурно виразний будинок, орієнтований на внутрішній двір і рельєф ділянки. Камін, велика кухня й панорамна вітальня формують затишне ядро.",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600607688066-890987f18a86?auto=format&fit=crop&w=1400&q=85"
    ]
  },
  {
    id: 5, title: "Квартира «Монохром»", type: "Квартира", price: 9400000, area: 78, rooms: 1,
    description: "Мінімалістичний простір із графітовими акцентами та індивідуально підібраною меблевою лінією. Вдале рішення для тих, хто цінує ясність і функціональність.",
    images: [
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1400&q=85"
    ]
  },
  {
    id: 6, title: "Пентхаус «Орбіта»", type: "Пентхаус", price: 35800000, area: 188, rooms: 3,
    description: "Відкритий простір із видами горизонту, приватною терасою й окремою майстернею. Панорамне скління наповнює кожну кімнату природним світлом.",
    images: [
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
    ]
  },
  {
    id: 7, title: "Квартира «Арте»", type: "Квартира", price: 18200000, area: 124, rooms: 3,
    description: "Простора квартира з окремою зоною для роботи й каміном у вітальні. Спокійна палітра, дерев’яні панелі та рельєфні стіни створюють глибину інтер’єру.",
    images: [
      "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600607688066-890987f18a86?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85"
    ]
  },
  {
    id: 8, title: "Будинок «Тера»", type: "Заміський будинок", price: 22100000, area: 198, rooms: 3,
    description: "Тихий будинок із внутрішнім двором, окремою кухнею й скляною галереєю. Ландшафт органічно переходить у приватні зони та тераси для відпочинку.",
    images: [
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85"
    ]
  },
  {
    id: 9, title: "Квартира «Олде»", type: "Квартира", price: 15600000, area: 105, rooms: 2,
    description: "Інтер’єр у бежевій гамі з акцентами природного каменю та шпону. Просте планування, просторий передпокій й окремий кабінет підкреслюють комфорт щодення.",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=1400&q=85"
    ]
  }
];

const formatPrice = value => new Intl.NumberFormat("uk-UA").format(value) + " ₴";
const grid = document.getElementById("propertyGrid");
const count = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const typeFilter = document.getElementById("typeFilter");
const priceFilter = document.getElementById("priceFilter");
const roomsFilter = document.getElementById("roomsFilter");
const favoritesFilter = document.getElementById("favoritesFilter");

let favorites = new Set();
try {
  const savedFavorites = JSON.parse(localStorage.getItem("novaEstateFavorites") || "[]");
  if (Array.isArray(savedFavorites)) {
    favorites = new Set(savedFavorites.filter(id => properties.some(property => property.id === id)));
  }
} catch (error) {
  favorites = new Set();
}
let favoritesOnly = false;

function renderProperties() {
  const search = searchInput.value.trim().toLowerCase();
  const type = typeFilter.value;
  const price = priceFilter.value;
  const rooms = roomsFilter.value;

  const filtered = properties.filter(property => {
    const matchesSearch = property.title.toLowerCase().includes(search);
    const matchesType = type === "all" || property.type === type;
    const matchesRooms = rooms === "all" ||
      (rooms === "4" ? property.rooms >= 4 : property.rooms === Number(rooms));
    const matchesPrice = price === "all" ||
      (price === "under15" && property.price < 15000000) ||
      (price === "15to30" && property.price >= 15000000 && property.price <= 30000000) ||
      (price === "over30" && property.price > 30000000);
    const matchesFavorite = !favoritesOnly || favorites.has(property.id);
    return matchesSearch && matchesType && matchesRooms && matchesPrice && matchesFavorite;
  });

  count.textContent = filtered.length;
  emptyState.hidden = filtered.length !== 0;
  grid.innerHTML = filtered.map(property => `
    <article class="property-card">
      <div class="card-image">
        <img src="${property.images[0]}" alt="${property.title}: вигляд інтер’єру або фасаду" loading="lazy">
        <span class="card-badge">${property.type}</span>
        <button class="favorite-button ${favorites.has(property.id) ? "active" : ""}" type="button"
          data-favorite="${property.id}" aria-label="${favorites.has(property.id) ? "Прибрати з" : "Додати до"} обраного: ${property.title}"
          aria-pressed="${favorites.has(property.id)}">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"></path></svg>
        </button>
      </div>
      <div class="card-info">
        <div class="card-top">
          <h3>${property.title}</h3>
          <div class="card-price">${formatPrice(property.price)}</div>
        </div>
        <div class="card-meta"><span>${property.area} м²</span><span>${property.rooms} кімн.</span><span>${property.type}</span></div>
        <button class="card-action" type="button" data-details="${property.id}">
          <span>Докладніше</span><span aria-hidden="true">↗</span>
        </button>
      </div>
    </article>
  `).join("");
}

[searchInput, typeFilter, priceFilter, roomsFilter].forEach(control => {
  control.addEventListener(control.tagName === "INPUT" ? "input" : "change", renderProperties);
});

favoritesFilter.addEventListener("click", () => {
  favoritesOnly = !favoritesOnly;
  favoritesFilter.setAttribute("aria-pressed", String(favoritesOnly));
  renderProperties();
});

grid.addEventListener("click", event => {
  const favorite = event.target.closest("[data-favorite]");
  if (favorite) {
    const id = Number(favorite.dataset.favorite);
    favorites.has(id) ? favorites.delete(id) : favorites.add(id);
    try {
      localStorage.setItem("novaEstateFavorites", JSON.stringify([...favorites]));
    } catch (error) {
      // Обране залишиться доступним до перезавантаження поточної вкладки.
    }
    renderProperties();
    return;
  }
  const details = event.target.closest("[data-details]");
  if (details) openDialog(Number(details.dataset.details));
});

document.getElementById("resetFilters").addEventListener("click", () => {
  searchInput.value = "";
  typeFilter.value = "all";
  priceFilter.value = "all";
  roomsFilter.value = "all";
  favoritesOnly = false;
  favoritesFilter.setAttribute("aria-pressed", "false");
  renderProperties();
});

const dialog = document.getElementById("propertyDialog");
const dialogMainImage = document.getElementById("dialogMainImage");
const dialogThumbs = document.getElementById("dialogThumbs");

function openDialog(id) {
  const property = properties.find(item => item.id === id);
  if (!property) return;
  document.getElementById("dialogType").textContent = property.type;
  document.getElementById("dialogTitle").textContent = property.title;
  document.getElementById("dialogDescription").textContent = property.description;
  document.getElementById("dialogPrice").textContent = formatPrice(property.price);
  document.getElementById("dialogSpecs").innerHTML = `
    <div><dt>Площа</dt><dd>${property.area} м²</dd></div>
    <div><dt>Кімнати</dt><dd>${property.rooms}</dd></div>
    <div><dt>Тип</dt><dd>${property.type}</dd></div>
    <div><dt>Статус</dt><dd>Демонстраційний об’єкт</dd></div>
  `;
  dialogMainImage.src = property.images[0];
  dialogMainImage.alt = property.title + ": основний вигляд";
  dialogThumbs.innerHTML = property.images.map((image, index) => `
    <button type="button" class="${index === 0 ? "active" : ""}" data-image="${image}" aria-label="Показати фотографію ${index + 1}">
      <img src="${image}" alt="">
    </button>
  `).join("");
  document.body.classList.add("dialog-open");
  dialog.showModal();
}

dialogThumbs.addEventListener("click", event => {
  const thumb = event.target.closest("[data-image]");
  if (!thumb) return;
  dialogMainImage.src = thumb.dataset.image;
  dialogThumbs.querySelectorAll("button").forEach(button => button.classList.remove("active"));
  thumb.classList.add("active");
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));
dialog.addEventListener("cancel", () => document.body.classList.remove("dialog-open"));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && dialog.open) {
    dialog.close();
  }
});
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
document.getElementById("dialogRequest").addEventListener("click", () => {
  dialog.close();
  document.getElementById("contacts").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => document.getElementById("name").focus(), 500);
});

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("mainNav");
function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Відкрити меню");
  nav.classList.remove("open");
  document.body.classList.remove("menu-open");
}
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  if (isOpen) {
    closeMenu();
  } else {
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Закрити меню");
    nav.classList.add("open");
    document.body.classList.add("menu-open");
  }
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuToggle.focus();
  }
});
window.addEventListener("resize", () => {
  if (window.innerWidth > 760) closeMenu();
});

const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 80) header.classList.add("scrolled"); else header.classList.remove("scrolled");
}, { passive: true });

const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("name");
  const phone = document.getElementById("phone");
  const nameError = document.getElementById("nameError");
  const phoneError = document.getElementById("phoneError");
  const notice = document.getElementById("formNotice");
  let valid = true;
  nameError.textContent = "";
  phoneError.textContent = "";
  notice.textContent = "";
  name.removeAttribute("aria-invalid");
  phone.removeAttribute("aria-invalid");

  const normalizedName = name.value.trim();
  const nameValid = /^[\p{L}\s’'-]+$/u.test(normalizedName) &&
    (normalizedName.match(/\p{L}/gu) || []).length >= 2;
  if (!nameValid) {
    nameError.textContent = "Введіть ім’я щонайменше з двох літер.";
    name.setAttribute("aria-invalid", "true");
    valid = false;
  }
  const phoneValue = phone.value.trim();
  const digits = phoneValue.replace(/\D/g, "");
  if (!/^[+\d\s().-]+$/.test(phoneValue) || digits.length < 10 || digits.length > 15) {
    phoneError.textContent = "Введіть коректний номер телефону.";
    phone.setAttribute("aria-invalid", "true");
    valid = false;
  }
  if (!valid) {
    (!nameValid ? name : phone).focus();
    return;
  }
  notice.textContent = "Дякуємо! Це демонстраційна форма — дані не було надіслано.";
  contactForm.reset();
});

renderProperties();
