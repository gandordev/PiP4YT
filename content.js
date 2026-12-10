const BUTTON_ID = "custom-pip-btn";
const TOOLTIP_ID = "brave-custom-pip-tooltip";
const SVG_NS = "http://www.w3.org/2000/svg";

/****************  BUTTON  ****************/

function getMainVideo() {
  const videos = Array.from(document.querySelectorAll("video"));
  if (!videos.length) return null;
  return videos
    .filter((v) => v.readyState >= 1)
    .sort((a, b) => b.clientWidth * b.clientHeight - a.clientWidth * a.clientHeight)[0] || videos[0];
}

async function togglePiP(button) {
  const video = getMainVideo();
  if (!video) return;

  try {
    if (document.pictureInPictureElement) {
      await document.exitPictureInPicture();
      button.setAttribute("aria-pressed", "false");
    } else {
      video.removeAttribute("disablePictureInPicture");
      await video.requestPictureInPicture();
      button.setAttribute("aria-pressed", "true");
    }
  } catch (err) {
    console.warn("Error activating Picture-in-Picture:", err);
  }
}

function createPiPButton() {
  const btn = document.createElement("button");
  btn.id = BUTTON_ID;
  btn.type = "button";
  btn.className = "ytp-button";
  const label = "Picture-in-Picture";

  btn.title = label;
  btn.setAttribute("aria-label", label);
  btn.setAttribute("aria-pressed", "false");

  // btn.addEventListener("mouseenter", () => showTooltip(btn, label));
  // btn.addEventListener("mouseleave", hideTooltip);
  // btn.addEventListener("focus", () => showTooltip(btn, label));
  // btn.addEventListener("blur", hideTooltip);
  // btn.addEventListener("click", () => hideTooltip());

  btn.appendChild(buildPiPIcon());

  btn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    togglePiP(btn);
  });

  document.addEventListener("leavepictureinpicture", () => {
    btn.setAttribute("aria-pressed", "false");
  });

  return btn;
}

function injectButton() {
  const controls = document.querySelector(".ytp-right-controls");
  if (!controls) return;
  if (document.getElementById(BUTTON_ID)) return;

  const btn = createPiPButton();
  controls.prepend(btn);
}

/****************  SVG  ****************/
function createSvgElement(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) {
    el.setAttribute(key, String(value));
  }
  return el;
}

function buildPiPIcon() {
  const svg = createSvgElement("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    "aria-hidden": "true"
  });
  svg.style.display = "block";

  const outerRect = createSvgElement("rect", {
    x: "2",
    y: "5",
    width: "20",
    height: "14",
    rx: "2",
    fill: "none",
    stroke: "#fff",
    "stroke-width": "2"
  });

  const innerRect = createSvgElement("rect", {
    x: "11",
    y: "11",
    width: "7",
    height: "5",
    rx: "1",
    fill: "#fff"
  });

  svg.appendChild(outerRect);
  svg.appendChild(innerRect);
  return svg;
}

/****************  OBSERVER  ****************/


const observer = new MutationObserver(() => {
  injectButton();
});

observer.observe(document.documentElement, {
  childList: true,
  subtree: true
});



/****************  TOOLTIP (UNUSED)  ****************/

function getOrCreateTooltip(playerEl) {
  let tip = document.getElementById(TOOLTIP_ID);
  if (!tip) {
    tip = document.createElement("div");
    tip.id = TOOLTIP_ID;
    tip.setAttribute("role", "tooltip");
    tip.style.position = "absolute";
    tip.style.zIndex = "9999";
    tip.style.pointerEvents = "none";
    tip.style.background = "rgba(28, 28, 28, 0.92)";
    tip.style.color = "#fff";
    tip.style.padding = "6px 12px";
    tip.style.borderRadius = "999px";
    tip.style.fontSize = "13px";
    tip.style.fontWeight = "500";
    tip.style.lineHeight = "1.2";
    tip.style.whiteSpace = "nowrap";
    tip.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.35)";
    tip.style.opacity = "0";
    tip.style.transition = "opacity 0.12s ease";
    playerEl.appendChild(tip);
  }
  return tip;
}

function showTooltip(btn, text) {
  const player = btn.closest(".html5-video-player") || document.querySelector("#movie_player");
  if (!player) return;

  const tip = getOrCreateTooltip(player);
  tip.textContent = text;

  const playerRect = player.getBoundingClientRect();
  const btnRect = btn.getBoundingClientRect();

  // Primero mostramos invisible para medir su ancho real
  tip.style.opacity = "0";
  tip.style.left = "0px";
  tip.style.top = "0px";

  const tipRect = tip.getBoundingClientRect();
  const idealLeft = btnRect.left - playerRect.left + btnRect.width / 2 - tipRect.width / 2;
  // Evita que se salga por el borde derecho del reproductor
  const clampedLeft = Math.max(8, Math.min(idealLeft, playerRect.width - tipRect.width - 8));
  const top = btnRect.top - playerRect.top - tipRect.height - 21;

  tip.style.left = `${Math.round(clampedLeft)}px`;
  tip.style.top = `${Math.round(top)}px`;
  tip.style.opacity = "1";
}

function hideTooltip() {
  const tip = document.getElementById(TOOLTIP_ID);
  if (tip) {
    tip.style.opacity = "0";
  }
}

