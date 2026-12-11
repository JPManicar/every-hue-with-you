// Edit the poem text and themes in this list to make the collection yours.
const poems = [
  {
    color: "Red", theme: "Passion", background: "#a63a49", deep: "#681e36",
    poem: "Your poem will live here.\n\nReplace this little placeholder\nwith the words you wrote."
  },
  {
    color: "Orange", theme: "Warmth", background: "#c8753f", deep: "#783c32",
    poem: "Your poem will live here.\n\nA little warmth, a little light —\nyour own words go here."
  },
  {
    color: "Yellow", theme: "Happiness", background: "#b99437", deep: "#6d5429",
    poem: "Your poem will live here.\n\nLet this card hold the feeling\nyou want yellow to carry."
  },
  {
    color: "Green", theme: "Growth", background: "#54836a", deep: "#294d48",
    poem: "Your poem will live here.\n\nAdd your poem about growing,\nchanging, and becoming."
  },
  {
    color: "Blue", theme: "Longing", background: "#477ca1", deep: "#263e65",
    poem: "Your poem will live here.\n\nGive this shade your own words\nabout distance or longing."
  },
  {
    color: "Indigo", theme: "Mystery", background: "#5b568f", deep: "#302b59",
    poem: "Your poem will live here.\n\nA little mystery belongs here —\nwritten in your own voice."
  },
  {
    color: "Violet", theme: "Devotion", background: "#93618f", deep: "#50365f",
    poem: "Your poem will live here.\n\nPerhaps this is where the collection\nfinds its quiet ending."
  }
];

const card = document.querySelector("#poem-card");
const colorName = document.querySelector("#color-name");
const theme = document.querySelector("#theme");
const poemText = document.querySelector("#poem-text");
const counter = document.querySelector("#counter");
const cardKicker = document.querySelector("#card-kicker");
const cardIndex = document.querySelector("#card-index");
const colorDot = document.querySelector("#color-dot");
const dotsContainer = document.querySelector("#dots");
const autoplayButton = document.querySelector("#autoplay");
const autoplayLabel = document.querySelector("#autoplay-label");

let currentIndex = 0;
let autoplayTimer = null;

function buildDots() {
  dotsContainer.innerHTML = "";
  poems.forEach((poem, index) => {
    const dot = document.createElement("button");
    dot.className = "dot-button";
    dot.type = "button";
    dot.setAttribute("aria-label", `Show ${poem.color} poem`);
    dot.addEventListener("click", () => showPoem(index));
    dotsContainer.appendChild(dot);
  });
}

function showPoem(index) {
  currentIndex = (index + poems.length) % poems.length;
  const poem = poems[currentIndex];

  card.classList.add("changing");
  window.setTimeout(() => {
    colorName.textContent = poem.color;
   // theme.textContent = poem.theme;
    poemText.textContent = poem.poem;
    counter.innerHTML = `${String(currentIndex + 1).padStart(2, "0")} <span>/</span> ${String(poems.length).padStart(2, "0")}`;
    cardKicker.textContent = `COLOR NO. ${String(currentIndex + 1).padStart(2, "0")}`;
    cardIndex.textContent = String(currentIndex + 1).padStart(2, "0");
    card.style.setProperty("--card", poem.background);
    card.style.setProperty("--card-deep", poem.deep);
    colorDot.style.background = poem.background;
    [...dotsContainer.children].forEach((dot, dotIndex) => {
      dot.setAttribute("aria-current", dotIndex === currentIndex ? "true" : "false");
    });
    card.classList.remove("changing");
  }, 160);
}

function stopAutoplay() {
  window.clearInterval(autoplayTimer);
  autoplayTimer = null;
  autoplayButton.setAttribute("aria-pressed", "false");
  autoplayLabel.textContent = "Auto play";
  autoplayButton.querySelector(".play-icon").textContent = "▶";
}

function startAutoplay() {
  autoplayTimer = window.setInterval(() => showPoem(currentIndex + 1), 5000);
  autoplayButton.setAttribute("aria-pressed", "true");
  autoplayLabel.textContent = "Pause";
  autoplayButton.querySelector(".play-icon").textContent = "Ⅱ";
}

document.querySelector("#previous").addEventListener("click", () => showPoem(currentIndex - 1));
document.querySelector("#next").addEventListener("click", () => showPoem(currentIndex + 1));
autoplayButton.addEventListener("click", () => autoplayTimer ? stopAutoplay() : startAutoplay());

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showPoem(currentIndex - 1);
  if (event.key === "ArrowRight") showPoem(currentIndex + 1);
});

// Basic touch swipe support for phones and tablets.
let touchStartX = 0;
card.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].screenX;
}, { passive: true });
card.addEventListener("touchend", (event) => {
  const delta = event.changedTouches[0].screenX - touchStartX;
  if (Math.abs(delta) > 45) showPoem(currentIndex + (delta < 0 ? 1 : -1));
}, { passive: true });

buildDots();
showPoem(0);
