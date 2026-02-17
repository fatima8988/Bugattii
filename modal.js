document.addEventListener("DOMContentLoaded", () => {
  // ===== Models popup =====
  const openModelsBtn = document.getElementById("openModels");
  const modelsModal = document.getElementById("modelsModal");
  const closeModelsBtn = document.getElementById("closeModels");

  const lockScroll = (locked) => {
    document.body.style.overflow = locked ? "hidden" : "";
  };

  const open = () => {
    if (!modelsModal) return;
    modelsModal.classList.add("show");
    modelsModal.setAttribute("aria-hidden", "false");
    lockScroll(true);
  };

  const close = () => {
    if (!modelsModal) return;
    modelsModal.classList.remove("show");
    modelsModal.setAttribute("aria-hidden", "true");
    lockScroll(false);
  };

  if (openModelsBtn && modelsModal && closeModelsBtn) {
    openModelsBtn.addEventListener("click", open);
    closeModelsBtn.addEventListener("click", close);

    modelsModal.addEventListener("click", (e) => {
      if (e.target === modelsModal) close();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  }

  // ===== Sticky + hide on scroll =====
  const header = document.querySelector("header");
  if (!header) return;

  let lastScrollY = window.scrollY;

  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;

    // Skugga efter lite scroll
    if (currentScrollY > 20) header.classList.add("scrolled");
    else header.classList.remove("scrolled");

    // Scrollar ner -> göm 
    if (currentScrollY > lastScrollY && currentScrollY > 100) {
      header.classList.add("hide");
    } 
    // Scrollar upp -> visa
    else {
      header.classList.remove("hide");
    }

    lastScrollY = currentScrollY;
  });
});



