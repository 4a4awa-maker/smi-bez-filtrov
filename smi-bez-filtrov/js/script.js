// ========================================
// 1. Получение элементов страницы
// ========================================

const header = document.querySelector(".header");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
const navLinks = document.querySelectorAll(".navigation a");
const sections = document.querySelectorAll("main section[id]");
const revealElements = document.querySelectorAll(".reveal");

// ========================================
// 2. Мобильное меню
// ========================================

function closeMenu() {
  menuToggle.classList.remove("open");
  navigation.classList.remove("open");

  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Открыть меню");
}

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");

  menuToggle.classList.toggle("open", isOpen);

  menuToggle.setAttribute("aria-expanded", String(isOpen));

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Закрыть меню" : "Открыть меню",
  );
});

// Закрытие меню после выбора раздела

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// Закрытие при нажатии за пределами меню

document.addEventListener("click", (event) => {
  if (!header.contains(event.target)) {
    closeMenu();
  }
});

// Закрытие при нажатии Escape

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

// Закрытие меню при изменении размера окна

window.addEventListener("resize", () => {
  if (window.innerWidth > 760) {
    closeMenu();
  }
});

// ========================================
// 3. Навигация при прокрутке
// ========================================

function updateNavigation() {
  const scrollPosition = window.scrollY;

  header.classList.toggle("scrolled", scrollPosition > 20);

  let currentSection = "home";

  sections.forEach((section) => {
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop <= 150) {
      currentSection = section.id;
    }
  });

  // Подсветка последнего раздела внизу страницы

  const pageBottom = window.scrollY + window.innerHeight;

  const documentHeight = document.documentElement.scrollHeight;

  if (pageBottom >= documentHeight - 10 && scrollPosition > 0) {
    currentSection = sections[sections.length - 1].id;
  }

  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${currentSection}`;

    link.classList.toggle("active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

window.addEventListener("scroll", updateNavigation, { passive: true });

window.addEventListener("resize", updateNavigation);
window.addEventListener("load", updateNavigation);

updateNavigation();

// ========================================
// 4. Плавное появление разделов
// ========================================

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if ("IntersectionObserver" in window && !reducedMotion) {
  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
    },
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal-ready");

    observer.observe(element);
  });
}

// ========================================
// 5. Заглушки отсутствующих фотографий
// ========================================

const photos = document.querySelectorAll(".photo img");

photos.forEach((photo) => {
  function showPlaceholder() {
    photo.parentElement.classList.add("placeholder");

    photo.style.display = "none";
  }

  photo.addEventListener("error", showPlaceholder);

  if (photo.complete && photo.naturalWidth === 0) {
    showPlaceholder();
  }
});
