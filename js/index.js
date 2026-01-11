document.addEventListener("DOMContentLoaded", function () {
  initThemeToggle();
  initSmoothScrolling();
  initActiveNavbarOnScroll();
  initPortfolioFilters();
  initTestimonialsCarousel();
  initScrollToTop();
  initSettingsSidebar();
  initCustomSelects();
  initAnimations();
  initFormValidation();
});

function initActiveNavbarOnScroll() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");

  function updateActiveLink() {
    const scrollPosition = window.scrollY + 200;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionTop + sectionHeight
      ) {
        navLinks.forEach((link) => {
          link.classList.remove("text-primary", "font-bold");
          link.classList.add("text-slate-600", "dark:text-slate-300");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("text-primary", "font-bold");
            link.classList.remove("text-slate-600", "dark:text-slate-300");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", updateActiveLink);
  updateActiveLink();
}

function initThemeToggle() {
  const themeToggle = document.getElementById("theme-toggle-button");
  const html = document.documentElement;

  const savedTheme = localStorage.getItem("theme") || "light";
  if (savedTheme === "dark") {
    html.classList.add("dark");
    updateThemeToggleIcon(true);
  }

  themeToggle.addEventListener("click", function () {
    const isDark = html.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    updateThemeToggleIcon(isDark);
  });

  function updateThemeToggleIcon(isDark) {
    const circle = themeToggle.querySelector(".theme-toggle-circle");
    const sunIcon = themeToggle.querySelector(".fa-sun");
    const moonIcon = themeToggle.querySelector(".fa-moon");

    if (isDark) {
      circle.classList.add("dark:translate-x-8");
      sunIcon.classList.add("dark:opacity-0", "dark:rotate-90", "dark:scale-0");
      moonIcon.classList.remove("opacity-0", "-rotate-90", "scale-0");
      moonIcon.classList.add(
        "dark:opacity-100",
        "dark:rotate-0",
        "dark:scale-100"
      );
    } else {
      circle.classList.remove("dark:translate-x-8");
      sunIcon.classList.remove(
        "dark:opacity-0",
        "dark:rotate-90",
        "dark:scale-0"
      );
      moonIcon.classList.add("opacity-0", "-rotate-90", "scale-0");
      moonIcon.classList.remove(
        "dark:opacity-100",
        "dark:rotate-0",
        "dark:scale-100"
      );
    }
  }
}

function initSmoothScrolling() {
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        const headerOffset = 100;
        const elementPosition = targetSection.offsetTop;
        const offsetPosition = elementPosition - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  });
}

function initPortfolioFilters() {
  const filterButtons = document.querySelectorAll(".portfolio-filter");
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      this.classList.add("active");

      const filterValue = this.getAttribute("data-filter");

      portfolioItems.forEach((item) => {
        const itemCategory = item.getAttribute("data-category");

        if (filterValue === "all" || itemCategory === filterValue) {
          item.style.display = "block";
          setTimeout(() => {
            item.style.opacity = "1";
            item.style.transform = "scale(1)";
          }, 100);
        } else {
          item.style.opacity = "0";
          item.style.transform = "scale(0.8)";
          setTimeout(() => {
            item.style.display = "none";
          }, 300);
        }
      });
    });
  });
}

function initTestimonialsCarousel() {
  const carousel = document.getElementById("testimonials-carousel");
  const nextBtn = document.getElementById("next-testimonial");
  const prevBtn = document.getElementById("prev-testimonial");
  const indicators = document.querySelectorAll(".carousel-indicator");

  let currentIndex = 0;
  const totalSlides = 4;
  const slideWidth = 100 / 3;

  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateCarousel();
  });

  prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateCarousel();
  });

  indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => {
      currentIndex = index;
      updateCarousel();
    });
  });

  function updateCarousel() {
    const translateX = currentIndex * slideWidth;
    carousel.style.transform = `translateX(${translateX}%)`;

    indicators.forEach((indicator, index) => {
      if (index === currentIndex) {
        indicator.classList.add("bg-accent");
        indicator.classList.remove("bg-slate-400", "dark:bg-slate-600");
      } else {
        indicator.classList.remove("bg-accent");
        indicator.classList.add("bg-slate-400", "dark:bg-slate-600");
      }
    });
  }

  updateCarousel();
}

function initScrollToTop() {
  const scrollBtn = document.getElementById("scroll-to-top");

  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      scrollBtn.classList.remove("opacity-0", "invisible");
      scrollBtn.classList.add("opacity-100", "visible");
    } else {
      scrollBtn.classList.add("opacity-0", "invisible");
      scrollBtn.classList.remove("opacity-100", "visible");
    }
  });

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

function initSettingsSidebar() {
  const settingsToggle = document.getElementById("settings-toggle");
  const settingsSidebar = document.getElementById("settings-sidebar");
  const closeSettings = document.getElementById("close-settings");
  const resetSettings = document.getElementById("reset-settings");

  settingsToggle.addEventListener("click", () => {
    const isOpen = settingsSidebar.classList.contains("translate-x-0");
    if (isOpen) {
      closeSidebar();
    } else {
      openSidebar();
    }
  });

  closeSettings.addEventListener("click", closeSidebar);

  document.addEventListener("click", (e) => {
    if (
      !settingsSidebar.contains(e.target) &&
      !settingsToggle.contains(e.target)
    ) {
      closeSidebar();
    }
  });

  resetSettings.addEventListener("click", () => {
    localStorage.removeItem("font");
    localStorage.removeItem("theme-colors");
    location.reload();
  });

  function openSidebar() {
    settingsSidebar.classList.remove("translate-x-full");
    settingsSidebar.classList.add("translate-x-0");
    settingsSidebar.setAttribute("aria-hidden", "false");
    settingsToggle.setAttribute("aria-expanded", "true");
  }

  function closeSidebar() {
    settingsSidebar.classList.add("translate-x-full");
    settingsSidebar.classList.remove("translate-x-0");
    settingsSidebar.setAttribute("aria-hidden", "true");
    settingsToggle.setAttribute("aria-expanded", "false");
  }

  initFontOptions();
  initColorOptions();
}

function initFontOptions() {
  const fontOptions = document.querySelectorAll(".font-option");
  const body = document.body;

  const savedFont = localStorage.getItem("font") || "tajawal";
  body.classList.add(`font-${savedFont}`);
  updateActiveFont(savedFont);

  fontOptions.forEach((option) => {
    option.addEventListener("click", () => {
      const font = option.getAttribute("data-font");
      body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
      body.classList.add(`font-${font}`);
      localStorage.setItem("font", font);
      updateActiveFont(font);
    });
  });

  function updateActiveFont(activeFont) {
    fontOptions.forEach((option) => {
      const font = option.getAttribute("data-font");
      if (font === activeFont) {
        option.classList.add("active");
      } else {
        option.classList.remove("active");
      }
    });
  }
}

function initColorOptions() {
  const colorsGrid = document.getElementById("theme-colors-grid");
  const colorSchemes = [
    {
      name: "purpleblue",
      primary: "#8b5cf6",
      secondary: "#3b82f6",
      accent: "#06b6d4",
    },
    {
      name: "pinkorange",
      primary: "#ec4899",
      secondary: "#f97316",
      accent: "#ef4444",
    },
    {
      name: "green emerald",
      primary: "#10b981",
      secondary: "#059669",
      accent: "#f59e0b",
    },
    {
      name: "bluecyan",
      primary: "#3b82f6",
      secondary: "#06b6d4",
      accent: "#10b981",
    },
    {
      name: "redrose",
      primary: "#ef4444",
      secondary: "#e11d48",
      accent: "#f97316",
    },
    {
      name: "amber orange",
      primary: "#f59e0b",
      secondary: "#ea580c",
      accent: "#ef4444",
    },
  ];

  const savedColors = localStorage.getItem("theme-colors");
  if (savedColors) {
    applyColorScheme(JSON.parse(savedColors));
  }

  colorSchemes.forEach((scheme) => {
    const colorBtn = document.createElement("button");
    colorBtn.className =
      "color-option w-full h-12 rounded-full border-2 border-slate-200 dark:border-slate-700 hover:border-slate-400 transition-all relative overflow-hidden";
    colorBtn.setAttribute("data-scheme", scheme.name);
    colorBtn.innerHTML = `<div class="w-full h-full rounded-full" style="background-color: ${scheme.primary}"></div>`;

    colorBtn.addEventListener("click", () => {
      applyColorScheme(scheme);
      localStorage.setItem("theme-colors", JSON.stringify(scheme));
      updateActiveColor(scheme.name);
    });

    colorsGrid.appendChild(colorBtn);
  });

  function applyColorScheme(scheme) {
    document.documentElement.style.setProperty(
      "--color-primary",
      scheme.primary
    );
    document.documentElement.style.setProperty(
      "--color-secondary",
      scheme.secondary
    );
    document.documentElement.style.setProperty("--color-accent", scheme.accent);
  }

  function updateActiveColor(activeScheme) {
    const colorOptions = document.querySelectorAll(".color-option");
    colorOptions.forEach((option) => {
      const scheme = option.getAttribute("data-scheme");
      if (scheme === activeScheme) {
        option.classList.add("ring-2", "ring-slate-400");
      } else {
        option.classList.remove("ring-2", "ring-slate-400");
      }
    });
  }
}

function initCustomSelects() {
  const customSelects = document.querySelectorAll(".custom-select");

  customSelects.forEach((select) => {
    const wrapper = select.closest(".custom-select-wrapper");
    const options = wrapper.querySelector(".custom-options");
    const selectedText = select.querySelector(".selected-text");
    const chevron = select.querySelector(".fa-chevron-down");

    select.addEventListener("click", () => {
      const isOpen = options.classList.contains("hidden");
      document.querySelectorAll(".custom-options").forEach((opt) => {
        if (opt !== options) opt.classList.add("hidden");
      });

      if (isOpen) {
        options.classList.remove("hidden");
        chevron.classList.add("rotate-180");
      } else {
        options.classList.add("hidden");
        chevron.classList.remove("rotate-180");
      }
    });

    options.querySelectorAll(".custom-option").forEach((option) => {
      option.addEventListener("click", () => {
        selectedText.textContent = option.textContent;
        selectedText.classList.remove("text-slate-500", "dark:text-slate-400");
        selectedText.classList.add("text-slate-800", "dark:text-white");
        options.classList.add("hidden");
        chevron.classList.remove("rotate-180");
        const hiddenInput = wrapper.querySelector('input[type="hidden"]');
        if (hiddenInput) {
          hiddenInput.value = option.getAttribute("data-value");
        }
      });
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".custom-select-wrapper")) {
      document.querySelectorAll(".custom-options").forEach((options) => {
        options.classList.add("hidden");
        const chevron = options
          .closest(".custom-select-wrapper")
          .querySelector(".fa-chevron-down");
        chevron.classList.remove("rotate-180");
      });
    }
  });
}

function initAnimations() {
  const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-fade-in");
      }
    });
  }, observerOptions);

  const animateElements = document.querySelectorAll(
    ".portfolio-item, .timeline-card-left, .timeline-card-right, .testimonial-card"
  );
  animateElements.forEach((el) => observer.observe(el));

  const style = document.createElement("style");
  style.textContent = `
    .animate-fade-in { animation: fadeInUp 0.6s ease-out forwards; }
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(style);
}

function initFormValidation() {
  const contactForm = document.querySelector("#contact form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
    });
  }
}
