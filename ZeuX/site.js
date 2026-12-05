const editionForm = document.querySelector("#edition-form");
const editionDialog = document.querySelector("#edition-dialog");
const previewTitle = document.querySelector("#preview-title");
const previewSpecs = document.querySelector("#preview-specs");
const previewPrice = document.querySelector("#preview-price");
const editionOptions = Array.from(editionForm.querySelectorAll(".edition-option"), (card) => ({
  input: card.querySelector("input"),
  name: card.querySelector("strong").textContent,
  storage: card.querySelector("b").textContent,
  memory: card.querySelector("small").textContent,
  price: card.querySelector(".edition-price").textContent,
}));

editionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const edition = editionOptions.find(({ input }) => input.checked);

  previewTitle.textContent = edition.name;
  previewSpecs.textContent = `${edition.storage} FluxDrive · ${edition.memory} · Graphite / Electric cyan`;
  previewPrice.textContent = edition.price;
  editionDialog.showModal();
});

for (const tableBody of document.querySelectorAll("[data-edition-rows]")) {
  for (const edition of editionOptions) {
    const row = tableBody.insertRow();
    const heading = document.createElement("th");
    heading.scope = "row";
    heading.textContent = edition.name;
    row.append(heading);
    for (const value of [edition.memory, edition.storage, edition.price]) {
      row.insertCell().textContent = value;
    }
  }
}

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

function setGameMode(choice) {
  const mode = modes[choice];
  gameLab.dataset.mode = choice;
  modeDescription.textContent = mode.description;
  refreshRate.textContent = mode.rate;
  coolingStatus.textContent = mode.cooling;
  for (const option of modeButtons) {
    option.setAttribute("aria-pressed", String(option.dataset.modeChoice === choice));
  }
}

for (const button of modeButtons) {
  button.addEventListener("click", () => setGameMode(button.dataset.modeChoice));
}

const miniResponse = document.querySelector("#mini-response");
const miniReplyTitle = document.querySelector("#mini-reply-title");
const miniReplyCopy = document.querySelector("#mini-reply-copy");
const miniReplies = {
  replay: {
    title: "Replay saved",
    copy: "The last 30 seconds were saved in this simulation. On ZeuX, replay capture must be enabled first.",
  },
  gaming: {
    title: "Game Mode is on",
    copy: "The demo readout now shows 144 Hz and active liquid cooling.",
  },
};

for (const button of document.querySelectorAll("[data-mini-command]")) {
  button.addEventListener("click", () => {
    const command = button.dataset.miniCommand;
    if (command === "gaming") {
      setGameMode("gaming");
    }
    miniResponse.dataset.command = command;
    miniReplyTitle.textContent = miniReplies[command].title;
    miniReplyCopy.textContent = miniReplies[command].copy;
  });
}

const mapDevice = document.querySelector("#map-device");
const mapToggle = document.querySelector("#map-toggle");
const mapStatus = document.querySelector("#map-status");
const mapMessage = document.querySelector("#map-message");

mapToggle.addEventListener("click", () => {
  const locked = mapDevice.dataset.locked !== "true";
  mapDevice.dataset.locked = String(locked);
  mapStatus.textContent = locked ? "ZeuX locked" : "Ready to lock";
  mapMessage.textContent = locked ? "Lock confirmed in simulation" : "Demo device connected";
  mapToggle.textContent = locked ? "Reset demo" : "Lock ZeuX";
});

const zoomRange = document.querySelector("#zoom-range");
const zoomImage = document.querySelector("#zoom-image");
const zoomLevel = document.querySelector("#zoom-level");
const zoomPresets = document.querySelectorAll("[data-zoom]");

function showZoom(zoom) {
  const label = `${zoom}×`;
  const crop = 1 + 5 * Math.log(zoom) / Math.log(Number(zoomRange.max));
  zoomImage.style.setProperty("--zoom-crop", crop);
  zoomLevel.textContent = label;
  zoomRange.setAttribute("aria-valuetext", `${label} zoom`);
  for (const preset of zoomPresets) {
    preset.setAttribute("aria-pressed", String(Number(preset.dataset.zoom) === zoom));
  }
}

zoomRange.addEventListener("input", () => showZoom(zoomRange.valueAsNumber));
for (const preset of zoomPresets) {
  preset.addEventListener("click", () => {
    zoomRange.value = preset.dataset.zoom;
    showZoom(zoomRange.valueAsNumber);
  });
}
showZoom(zoomRange.valueAsNumber);

const presentation = document.querySelector("#presentation-dialog");
const slides = Array.from(presentation.querySelectorAll(".presentation-slide"));
const previousSlide = document.querySelector("#previous-slide");
const nextSlide = document.querySelector("#next-slide");
const slidePosition = document.querySelector("#slide-position");
let currentSlide = 0;

function showSlide(index) {
  currentSlide = Math.min(Math.max(index, 0), slides.length - 1);
  for (const [position, slide] of slides.entries()) {
    slide.hidden = position !== currentSlide;
  }
  const title = slides[currentSlide].getAttribute("aria-label");
  slidePosition.textContent = `${currentSlide + 1} / ${slides.length} · ${title}`;
  previousSlide.setAttribute("aria-disabled", String(currentSlide === 0));
  nextSlide.setAttribute("aria-disabled", String(currentSlide === slides.length - 1));
}

document.querySelector("#start-presentation").addEventListener("click", () => {
  showSlide(0);
  presentation.showModal();
});
document.querySelector("#exit-presentation").addEventListener("click", () => presentation.close());
previousSlide.addEventListener("click", () => showSlide(currentSlide - 1));
nextSlide.addEventListener("click", () => showSlide(currentSlide + 1));

presentation.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.target.closest(".comparison-scroll")) {
    return;
  }
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    showSlide(currentSlide + (event.key === "ArrowRight" ? 1 : -1));
  }
});

for (const link of presentation.querySelectorAll(".presentation-demo-links a")) {
  link.addEventListener("click", () => presentation.close());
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
