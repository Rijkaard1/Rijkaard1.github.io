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

const editionTable = document.querySelector("#compare-editions tbody");
for (const edition of editionOptions) {
  const row = editionTable.insertRow();
  const heading = document.createElement("th");
  heading.scope = "row";
  heading.textContent = edition.name;
  row.append(heading);
  for (const value of [edition.memory, edition.storage, edition.price]) {
    row.insertCell().textContent = value;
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
    phoneGallery.querySelectorAll(".angle-shot").forEach((shot) => {
      shot.toggleAttribute("aria-hidden", view !== "all" && shot.dataset.shot !== view);
    });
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
const telephotoImage = document.querySelector("#zoom-telephoto");
const cameraView = telephotoImage.parentElement;
const zoomLevel = document.querySelector("#zoom-level");
const zoomPresets = document.querySelectorAll("[data-zoom]");

function showZoom(zoom, animatePreset = false) {
  const label = `${zoom}×`;
  const maxZoom = Number(zoomRange.max);
  const crop = 1 + 5 * Math.log(zoom) / Math.log(maxZoom);
  const telephotoStart = 75;
  const telephotoProgress = Math.max(0, (zoom - telephotoStart) / (maxZoom - telephotoStart));
  cameraView.classList.toggle("zoom-preset-active", animatePreset);
  cameraView.style.setProperty("--zoom-crop", crop);
  cameraView.style.setProperty("--telephoto-scale", 1 + telephotoProgress * 0.16);
  cameraView.style.setProperty("--telephoto-opacity", telephotoProgress);
  zoomLevel.textContent = label;
  zoomRange.setAttribute("aria-valuetext", `${label} zoom`);
  for (const preset of zoomPresets) {
    preset.setAttribute("aria-pressed", String(Number(preset.dataset.zoom) === zoom));
  }
}

function showTelephotoWhenReady() {
  cameraView.classList.add("telephoto-ready");
}

if (telephotoImage.complete && telephotoImage.naturalWidth > 0) {
  showTelephotoWhenReady();
} else {
  telephotoImage.addEventListener("load", showTelephotoWhenReady, { once: true });
}

zoomRange.addEventListener("input", () => showZoom(zoomRange.valueAsNumber));
for (const preset of zoomPresets) {
  preset.addEventListener("click", () => {
    zoomRange.value = preset.dataset.zoom;
    showZoom(zoomRange.valueAsNumber, true);
  });
}
showZoom(zoomRange.valueAsNumber);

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

document.documentElement.classList.add("js");

const siteNav = document.querySelector("#site-nav");
const navToggle = document.querySelector(".nav-toggle");
navToggle.hidden = false;

function setMenu(open) {
  siteNav.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
}

navToggle.addEventListener("click", () => setMenu(navToggle.getAttribute("aria-expanded") !== "true"));
siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
    setMenu(false);
    navToggle.focus();
  }
});

const navLinks = new Map(Array.from(siteNav.querySelectorAll("a"), (link) => [link.getAttribute("href").slice(1), link]));
if ("IntersectionObserver" in window) {
  const visible = new Set();
  const spy = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target.id);
      else visible.delete(entry.target.id);
    }
    const current = [...navLinks.keys()].find((id) => visible.has(id));
    for (const [id, link] of navLinks) {
      if (id === current) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
  }, { rootMargin: "-35% 0px -55% 0px" });
  for (const id of navLinks.keys()) {
    const target = document.getElementById(id);
    if (target) spy.observe(target);
  }
}

if ("IntersectionObserver" in window && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const counters = document.querySelectorAll("[data-count]");
  const countObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      countObserver.unobserve(entry.target);
      const el = entry.target;
      const end = Number(el.dataset.count);
      const decimals = Number(el.dataset.decimals || 0);
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / 1100);
        el.textContent = (end * (1 - Math.pow(1 - t, 3))).toFixed(decimals);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }, { threshold: 0.6 });
  counters.forEach((el) => countObserver.observe(el));
}
