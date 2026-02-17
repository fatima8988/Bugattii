document.addEventListener("DOMContentLoaded", () => {

    const slides = document.querySelectorAll(".hero-slider img");
    let currentSlide = 0;

    function changeSlide() {
        slides[currentSlide].classList.remove("active");
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add("active");
    }

    setInterval(changeSlide, 4000);

});
// Scrolla till modeller-sektionen när knappen klickas
const scrollBtn = document.getElementById("scrollToModels");

scrollBtn.addEventListener("click", () => {
    document.getElementById("models").scrollIntoView({
        behavior: "smooth"
    });
});
document.addEventListener("DOMContentLoaded", () => {

    const slides = document.querySelectorAll(".hero-slider img");
    const root = document.documentElement;

    let currentSlide = 0;

    // Accentfärger per bil
    const colors = [
        "#ff6be6ff", // Bugatti Chiron (rosa)
        "#c8c8c8ff", // Bugatti Veyron (silver)
        "#166bb4ff"  // Bugatti Divo (blå)
    ];

    function changeSlide() {
        slides[currentSlide].classList.remove("active");

        currentSlide = (currentSlide + 1) % slides.length;

        slides[currentSlide].classList.add("active");

        // Byt accentfärg
        root.style.setProperty("--accent-color", colors[currentSlide]);
    }

    // Sätt färg direkt vid start
    root.style.setProperty("--accent-color", colors[0]);

    setInterval(changeSlide, 4000);
});
// ===== Models popup =====
const openModelsBtn = document.getElementById("openModels");
const modelsModal = document.getElementById("modelsModal");
const closeModelsBtn = document.getElementById("closeModels");

function openModelsModal() {
  modelsModal.classList.add("show");
  modelsModal.setAttribute("aria-hidden", "false");
}

function closeModelsModal() {
  modelsModal.classList.remove("show");
  modelsModal.setAttribute("aria-hidden", "true");
}

if (openModelsBtn && modelsModal && closeModelsBtn) {
  openModelsBtn.addEventListener("click", openModelsModal);
  closeModelsBtn.addEventListener("click", closeModelsModal);

  // Stäng om man klickar utanför rutan
  modelsModal.addEventListener("click", (e) => {
    if (e.target === modelsModal) closeModelsModal();
  });

  // Stäng med Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModelsModal();
  });
}
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 20) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});
