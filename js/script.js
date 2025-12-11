document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".mobile-menu-toggle");
  const navMenu = document.querySelector(".nav-menu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      menuToggle.classList.toggle("active");
    });
  }

  const mainImage = document.getElementById("gallery-main-image");
  const thumbs = document.querySelectorAll(".thumbnails .thumb");
  const prevBtn = document.querySelector(".gallery-nav.prev");
  const nextBtn = document.querySelector(".gallery-nav.next");

  const images = [
    "assets/images/perf-original.png",
    "assets/images/perf-2.png",
    "assets/images/perf-3.png",
    "assets/images/perf-4.png",
    "assets/images/perf-1.png",
    "assets/images/perf-2.png",
    "assets/images/perf-3.png",
    "assets/images/perf-4.png",
  ];

  let currentIndex = 0;
  const dotsContainer = document.querySelector(".gallery-dots");

  if (dotsContainer) {
    dotsContainer.innerHTML = "";
    images.forEach((_, i) => {
      const dot = document.createElement("span");
      dot.classList.add("dot");
      if (i === 0) dot.classList.add("active");
      dot.dataset.index = i;
      dot.addEventListener("click", () => updateGallery(i));
      dotsContainer.appendChild(dot);
    });
  }

  const dots = document.querySelectorAll(".gallery-dots .dot");

  function updateGallery(index) {
    if (index < 0) index = images.length - 1;
    if (index >= images.length) index = 0;

    currentIndex = index;

    mainImage.src = images[currentIndex];

    if (dots.length > 0) {
      dots.forEach((dot, i) => {
        if (i === currentIndex) {
          dot.classList.add("active");
        } else {
          dot.classList.remove("active");
        }
      });
    }

    thumbs.forEach((thumb, i) => {
      if (i === currentIndex) {
        thumb.classList.add("active");
      } else {
        thumb.classList.remove("active");
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => updateGallery(currentIndex - 1));
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => updateGallery(currentIndex + 1));
  }

  thumbs.forEach((thumb, index) => {
    thumb.addEventListener("click", () => updateGallery(index));
  });

  const subscriptionRadios = document.querySelectorAll(
    'input[name="subscription_type"]'
  );
  const optionCards = document.querySelectorAll(".option-card");
  const addToCartBtn = document.getElementById("add-to-cart-btn");

  function updatePurchaseState() {
    let selectedType = "single";

    subscriptionRadios.forEach((radio) => {
      const card = radio.closest(".option-card");
      if (radio.checked) {
        card.classList.add("active");
        selectedType = radio.value;
      } else {
        card.classList.remove("active");
      }
    });

    let selectedFragrances = [];

    if (selectedType === "single") {
      const fragRadio = document.querySelector(
        'input[name="fragrance"]:checked'
      );
      if (fragRadio) selectedFragrances.push(fragRadio.value);
    } else {
      const fragRadio1 = document.querySelector(
        'input[name="fragrance_double_1"]:checked'
      );
      const fragRadio2 = document.querySelector(
        'input[name="fragrance_double_2"]:checked'
      );
      if (fragRadio1) selectedFragrances.push(fragRadio1.value);
      if (fragRadio2) selectedFragrances.push(fragRadio2.value);
    }

    const params = new URLSearchParams();
    params.set("type", selectedType);
    params.set("fragrances", selectedFragrances.join(","));

    addToCartBtn.href = `cart.html?${params.toString()}`;
    addToCartBtn.textContent = `Add to Cart - ${
      selectedType === "single" ? "$99.99" : "$169.99"
    }`;
  }

  subscriptionRadios.forEach((radio) => {
    radio.addEventListener("change", updatePurchaseState);
  });

  const singleFragrances = document.querySelectorAll('input[name="fragrance"]');
  singleFragrances.forEach((input) => {
    input.addEventListener("change", updatePurchaseState);
  });

  const doubleFragrances1 = document.querySelectorAll(
    'input[name="fragrance_double_1"]'
  );
  doubleFragrances1.forEach((input) => {
    input.addEventListener("change", updatePurchaseState);
  });
  const doubleFragrances2 = document.querySelectorAll(
    'input[name="fragrance_double_2"]'
  );
  doubleFragrances2.forEach((input) => {
    input.addEventListener("change", updatePurchaseState);
  });

  updatePurchaseState();

  const accordionHeaders = document.querySelectorAll(".accordion-header");

  accordionHeaders.forEach((header) => {
    header.addEventListener("click", () => {
      const item = header.parentElement;
      const isActive = item.classList.contains("active");

      document
        .querySelectorAll(".accordion-item")
        .forEach((i) => i.classList.remove("active"));
      document
        .querySelectorAll(".accordion-icon")
        .forEach((icon) => (icon.textContent = "+"));

      if (!isActive) {
        item.classList.add("active");
        header.querySelector(".accordion-icon").textContent = "−";
      }
    });
  });

  const statsSection = document.querySelector(".stats-section");
  const counters = document.querySelectorAll(".counter");
  let started = false;

  function startCounters() {
    if (started) return;
    started = true;

    counters.forEach((counter) => {
      const target = +counter.getAttribute("data-target");
      const speed = 200;

      const updateCount = () => {
        const count = +counter.innerText;
        const inc = (target / speed) * 5;

        if (count < target) {
          counter.innerText = Math.ceil(count + inc);
          setTimeout(updateCount, 20);
        } else {
          counter.innerText = target;
        }
      };
      updateCount();
    });
  }

  if (statsSection) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startCounters();
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(statsSection);
  }
});