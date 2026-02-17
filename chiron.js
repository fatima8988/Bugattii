document.addEventListener("DOMContentLoaded", () => {
  // ===== Animated KPIs =====
  const counters = document.querySelectorAll(".kpi-value");

  const animateCount = (el) => {
    const target = parseFloat(el.dataset.count);
    const isDecimal = String(el.dataset.count).includes(".");
    const duration = 900;
    const start = performance.now();

    const step = (t) => {
      const p = Math.min((t - start) / duration, 1);
      const value = target * p;

      el.textContent = isDecimal ? value.toFixed(1) : Math.round(value);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = isDecimal ? target.toFixed(1) : String(target);
    };

    requestAnimationFrame(step);
  };

  counters.forEach(animateCount);

  // ===== Tabs =====
  const tabButtons = document.querySelectorAll(".tab");
  const panels = document.querySelectorAll(".tab-panel");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => b.classList.remove("active"));
      panels.forEach((p) => p.classList.remove("active"));

      btn.classList.add("active");
      const id = btn.dataset.tab;
      document.getElementById(id).classList.add("active");
    });
  });

  // ===== Accordion =====
  const accBtns = document.querySelectorAll(".acc-btn");

  accBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const panel = btn.nextElementSibling;
      const expanded = btn.getAttribute("aria-expanded") === "true";

      // stäng alla 
      accBtns.forEach((b) => {
        b.setAttribute("aria-expanded", "false");
        b.querySelector(".acc-icon").textContent = "+";
        const p = b.nextElementSibling;
        if (p) p.style.display = "none";
      });

      if (!expanded) {
        btn.setAttribute("aria-expanded", "true");
        btn.querySelector(".acc-icon").textContent = "–";
        panel.style.display = "block";
      }
    });
  });

  // ===== Gallery Modal =====
  const modal = document.getElementById("imgModal");
  const modalImg = document.getElementById("modalImg");
  const modalClose = document.getElementById("modalClose");
  const shots = document.querySelectorAll(".shot");

  const openModal = (src) => {
    modalImg.src = src;
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
  };

  const closeModal = () => {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    modalImg.src = "";
  };

  shots.forEach((shot) => {
    shot.addEventListener("click", () => openModal(shot.dataset.full));
  });

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
});

const form = document.querySelector(".buy-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Tack! Din intresseanmälan är skickad (demo).");
    form.reset();
  });
}
