// ---------- NAVBAR SCROLL & REVEAL ----------
window.addEventListener("scroll", () => {
  const nav = document.getElementById("navbar");
  nav.classList.toggle("scrolled", window.scrollY > 40);

  document.querySelectorAll(".reveal").forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.classList.add("active");
    }
  });
});

// Run reveal on load
window.addEventListener("load", () => {
  document.querySelectorAll(".reveal").forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.classList.add("active");
    }
  });
});

// ---------- HAMBURGER ----------
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// ---------- THEME TOGGLE ----------
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

// Load saved theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  body.setAttribute("data-theme", savedTheme);
  themeToggle.textContent = savedTheme === "dark" ? "🌙" : "☀️";
}

themeToggle.addEventListener("click", () => {
  const current = body.getAttribute("data-theme") || "dark";
  const next = current === "dark" ? "light" : "dark";
  body.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  themeToggle.textContent = next === "dark" ? "🌙" : "☀️";
});

// ---------- SLIDER / CAROUSEL ----------
const slider = document.getElementById("slider");
const slides = slider.querySelectorAll(".slide");
const prevBtn = document.getElementById("prevSlide");
const nextBtn = document.getElementById("nextSlide");
const dotsContainer = document.getElementById("sliderDots");

let currentIndex = 0;
let sliderInterval;

// Create dots
slides.forEach((_, idx) => {
  const dot = document.createElement("button");
  dot.className = "slider-dot" + (idx === 0 ? " active" : "");
  dot.setAttribute("data-index", idx);
  dotsContainer.appendChild(dot);
});

const dots = dotsContainer.querySelectorAll(".slider-dot");

function showSlide(index) {
  slides[currentIndex].classList.remove("active");
  dots[currentIndex].classList.remove("active");

  currentIndex = (index + slides.length) % slides.length;

  slides[currentIndex].classList.add("active");
  dots[currentIndex].classList.add("active");
}

function nextSlide() {
  showSlide(currentIndex + 1);
}

function prevSlideFn() {
  showSlide(currentIndex - 1);
}

nextBtn.addEventListener("click", () => {
  nextSlide();
  restartInterval();
});

prevBtn.addEventListener("click", () => {
  prevSlideFn();
  restartInterval();
});

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    const idx = parseInt(dot.getAttribute("data-index"), 10);
    showSlide(idx);
    restartInterval();
  });
});

// Auto-play
function startInterval() {
  sliderInterval = setInterval(nextSlide, 4000);
}

function restartInterval() {
  clearInterval(sliderInterval);
  startInterval();
}

startInterval();

// Pause on hover
slider.addEventListener("mouseenter", () => clearInterval(sliderInterval));
slider.addEventListener("mouseleave", startInterval);

// ---------- BOOKING FORM VALIDATION ----------
const bookingForm = document.getElementById("bookingForm");
const formSuccess = document.getElementById("formSuccess");

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;

  const fields = ["name", "email", "phone", "date", "service"];
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[0-9+\s-]{8,}$/;

  fields.forEach((id) => {
    const input = document.getElementById(id);
    const errorEl = document.querySelector(`[data-error-for="${id}"]`);
    errorEl.textContent = "";

    if (!input.value.trim()) {
      errorEl.textContent = "This field is required.";
      valid = false;
    } else if (id === "email" && !emailRegex.test(input.value.trim())) {
      errorEl.textContent = "Enter a valid email.";
      valid = false;
    } else if (id === "phone" && !phoneRegex.test(input.value.trim())) {
      errorEl.textContent = "Enter a valid phone.";
      valid = false;
    }
  });

  if (!valid) {
    formSuccess.textContent = "";
    return;
  }

  // If valid, show success message and reset form
  formSuccess.textContent =
    "Thank you! Your booking request has been received. We'll contact you soon.";
  bookingForm.reset();

  // Clear errors
  document.querySelectorAll(".error").forEach((el) => (el.textContent = ""));
});
