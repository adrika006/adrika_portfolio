// 1. Mobile Navigation Toggle
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// 2. Typing Text Effect in Hero
const phrases = [
  "responsive web interfaces.",
  "sleek dark-mode UIs.",
  "Flutter mobile experiences.",
  "interactive frontend apps."
];
let phraseIdx = 0;
let charIdx = 0;
let isDeleting = false;
const typedSpan = document.getElementById("typed-text");

function typeLoop() {
  const current = phrases[phraseIdx];
  typedSpan.textContent = isDeleting
    ? current.substring(0, charIdx--)
    : current.substring(0, charIdx++);

  let speed = isDeleting ? 45 : 90;

  if (!isDeleting && charIdx === current.length + 1) {
    isDeleting = true;
    speed = 1500;
  } else if (isDeleting && charIdx < 0) {
    isDeleting = false;
    phraseIdx = (phraseIdx + 1) % phrases.length;
    charIdx = 0;
    speed = 300;
  }
  setTimeout(typeLoop, speed);
}
typeLoop();

// 3. Project Slideshow Carousel (Auto-play + Controls)
const slides = document.querySelectorAll(".project-slide");
const dotsContainer = document.getElementById("carousel-dots");
let currentSlide = 0;

slides.forEach((_, idx) => {
  const dot = document.createElement("span");
  dot.classList.add("dot");
  if (idx === 0) dot.classList.add("active");
  dot.addEventListener("click", () => goToSlide(idx));
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

function goToSlide(index) {
  slides[currentSlide].classList.remove("active");
  dots[currentSlide].classList.remove("active");
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}

document.getElementById("next-slide").addEventListener("click", () => goToSlide(currentSlide + 1));
document.getElementById("prev-slide").addEventListener("click", () => goToSlide(currentSlide - 1));

// Auto-advance slideshow every 5 seconds
let slideTimer = setInterval(() => goToSlide(currentSlide + 1), 5000);
const carouselWrapper = document.querySelector(".carousel-wrapper");
carouselWrapper.addEventListener("mouseenter", () => clearInterval(slideTimer));
carouselWrapper.addEventListener("mouseleave", () => {
  slideTimer = setInterval(() => goToSlide(currentSlide + 1), 5000);
});

// 4. Scroll Reveal Animation
const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.15 });

revealElements.forEach(el => revealObserver.observe(el));

// 5. Contact Form Validation
const contactForm = document.getElementById("contact-form");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const messageError = document.getElementById("message-error");
  const status = document.getElementById("form-status");

  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  status.textContent = "";

  let isValid = true;

  if (name.length < 2) {
    nameError.textContent = "Please enter your name (at least 2 characters).";
    isValid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    emailError.textContent = "Please enter a valid email address.";
    isValid = false;
  }

  if (message.length < 10) {
    messageError.textContent = "Message must be at least 10 characters long.";
    isValid = false;
  }

 if (isValid) {
    status.textContent = "Sending message...";
    const formData = new FormData(contactForm);

    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    })
      .then(response => response.json())
      .then(data => {
        if (data.success) {
          status.textContent = "✨ Thank you, " + name + "! Your message has been sent.";
          contactForm.reset();
        } else {
          status.style.color = "#ff6b6b";
          status.textContent = "Something went wrong. Please try again.";
        }
      })
      .catch(() => {
        status.style.color = "#ff6b6b";
        status.textContent = "Network error. Please try again.";
      });
  }
});