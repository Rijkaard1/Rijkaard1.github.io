const editionForm = document.querySelector("#edition-form");
const editionDialog = document.querySelector("#edition-dialog");
const previewTitle = document.querySelector("#preview-title");
const previewSpecs = document.querySelector("#preview-specs");
const previewPrice = document.querySelector("#preview-price");

editionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const selectedEdition = editionForm.querySelector("input:checked");
  const card = selectedEdition.parentElement;
  const storage = card.querySelector("b").textContent;
  const memory = card.querySelector("small").textContent;

  previewTitle.textContent = selectedEdition.value;
  previewSpecs.textContent = `${storage} FluxDrive · ${memory} · Graphite / Electric cyan`;
  previewPrice.textContent = card.querySelector(".edition-price").textContent;
  editionDialog.showModal();
});

const phoneGallery = document.querySelector(".phone-gallery");
const galleryButtons = document.querySelectorAll("[data-view]");
const viewCaption = document.querySelector("#view-caption");
const viewCaptions = {
  all: "Front, back, and side concept views.",
  front: "Flat adaptive OLED with thin bezels.",
  back: "Matte graphite, cyan slash, and a shallow camera shelf.",
  side: "Slim edge with two flush shoulder controls.",
};

for (const button of galleryButtons) {
  button.addEventListener("click", () => {
    const view = button.dataset.view;
    phoneGallery.dataset.angle = view;
    viewCaption.textContent = viewCaptions[view];
    for (const option of galleryButtons) {
      option.setAttribute("aria-pressed", String(option === button));
    }
  });
}

const gameLab = document.querySelector("#game-lab");
const modeButtons = gameLab.querySelectorAll("[data-mode-choice]");
const modeDescription = document.querySelector("#mode-description");
const refreshRate = document.querySelector("#refresh-rate");
const coolingStatus = document.querySelector("#cooling-status");
const modes = {
  everyday: {
    description: "The adaptive display saves power during everyday use. Active liquid cooling stays off.",
    rate: "60 Hz",
    cooling: "Standby",
  },
  gaming: {
    description: "In a supported game, the OLED can reach 144 Hz and active liquid cooling kicks in.",
    rate: "144 Hz",
    cooling: "Active",
  },
};

for (const button of modeButtons) {
  button.addEventListener("click", () => {
    const choice = button.dataset.modeChoice;
    const mode = modes[choice];
    gameLab.dataset.mode = choice;
    modeDescription.textContent = mode.description;
    refreshRate.textContent = mode.rate;
    coolingStatus.textContent = mode.cooling;
    for (const option of modeButtons) {
      option.setAttribute("aria-pressed", String(option === button));
    }
  });
}

for (const explorer of document.querySelectorAll(".hardware-explorer")) {
  const hardware = Array.from(explorer.querySelectorAll(".hardware-hotspots button"), (button) => ({
    button,
    detail: document.getElementById(button.getAttribute("aria-controls")),
  }));

  for (const item of hardware) {
    item.detail.hidden = true;
    item.button.addEventListener("click", () => {
      const opening = item.detail.hidden;

      for (const part of hardware) {
        const expanded = opening && part === item;
        part.detail.hidden = !expanded;
        part.button.setAttribute("aria-expanded", String(expanded));
      }

      if (opening) {
        item.detail.scrollIntoView({ block: "nearest" });
      }
    });
  }

  explorer.classList.add("is-interactive");
}

if ("IntersectionObserver" in window && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const revealObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    }
  }, { rootMargin: "0px 0px -20px" });

  const sections = document.querySelectorAll(".design-copy, .phone-gallery, .card, .game-lab, .logo-board, .edition-grid");
  for (const section of sections) {
    section.classList.add("reveal-ready");
    section.addEventListener("focusin", () => section.classList.add("is-visible"));
    revealObserver.observe(section);
  }
}
