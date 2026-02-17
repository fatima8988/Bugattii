document.addEventListener("DOMContentLoaded", () => {
  // KPI counter
  document.querySelectorAll(".kpi-value").forEach((el) => {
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
  });

  // Tabs
  const tabs = document.querySelectorAll(".tab");
  const panels = document.querySelectorAll(".tab-panel");
  tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabs.forEach((b) => b.classList.remove("active"));
      panels.forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.tab).classList.add("active");
    });
  });

  // Modal gallery
  const modal = document.getElementById("imgModal");
  const modalImg = document.getElementById("modalImg");
  const closeBtn = document.getElementById("modalClose");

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

  document.querySelectorAll(".shot").forEach((shot) => {
    shot.addEventListener("click", () => openModal(shot.dataset.full));
  });

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  // Fake submit
  const form = document.querySelector(".buy-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Tack! Din intresseanmälan är skickad (demo).");
      form.reset();
    });
  }
});
