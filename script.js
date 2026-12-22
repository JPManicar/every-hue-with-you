// Edit the poem text and themes in this list to make the collection yours.
const poems = [
  {
    color: "Red", theme: "Passion", background: "#a63a49", deep: "#681e36",
    poem: "We are once again, at this time of the year\nWhen people are out and about buying presents\nOh if only you knew, that you’re the only present I want, my dear\nIf only we can both spend the Christmas in each other’s presence\n\nI can’t wait for the day when we’ll be spending Christmas together\nJust you and me beneath a roof we call our own,\nI can’t take another Christmas that we don't spend with each other\nWhile they may have a thousand wish, all I wish for is you alone"
  },
  {
    color: "Orange", theme: "Warmth", background: "#c8753f", deep: "#783c32",
    poem: "Your warmth always keeps me feel safe and calm,\nLike a setting sun, it feels gentle, warm, and has a certain charm\nWhen I’m on my way home and see the fading orange hues of a setting sky\nI am reminded of the beautiful things we let pass by\n\nMy art and poems are not the best, nor write the perfect words to say,\nBut you're my number one reader and fan, every day.\nIt's those small things you do that I appreciate\nWhen you listen to the stories and ideas of mine that are not so great\nEvery \"Goodnight\", \"Sweet Dreams\", and \"I Love You\" we ever share,  \nThey are reminders that tell me you care."
  },
  {
    color: "Yellow", theme: "Happiness", background: "#b99437", deep: "#6d5429",
    poem: "As cliche as it may be, You are my sunshine\nThe bright, warm light that gives me comfort and joy in this boring life of mine\nThrough the dull, repetitive days that never seem to end,\nIt's your warm hugs and bright smile that make it all worth it to keep going again."
  },
  {
    color: "Green", theme: "Growth", background: "#54836a", deep: "#294d48",
    poem: "All I wanna do, is see you turn into a Giant Woman\nI am not kidding, I will support you grow into whatever you can\nTo watch you bloom into the person you want to be\nLike a green, lush tree that grows into something so beautifully\n\nCause all I wanna do, is see you turn into a Giant Woman\nTo watch you reach for dreams beyond what you once thought you can.\nI’ve always told you that I’ll be here to cheer you on\nI will be beside you, support you with no question"
  },
  {
    color: "Blue", theme: "Longing", background: "#477ca1", deep: "#263e65",
    poem: "I only long for one thing on the days when we’re not with each other\nFor you to shower me with hugs and kisses until we fall asleep together\nI wish we can roll on the bed and cuddle all day\nI always get the blues when we’re away\n\nThere will be days when we’ll fail each other\nA misunderstanding or actions that disappoint the lover\nBut when the blues come, I hope our love never breaks\nInstead take my hand, We could learn from our mistakes"
  },
  {
    color: "Indigo", theme: "Mystery", background: "#5b568f", deep: "#302b59",
    poem: "It’s always fun to be with you\nI’ll always be Indigo with you\nLet’s wander to different places and make memories \nLet’s go together and face the future that is full of mysteries\n\nI don’t know where life will take us \nWhat adventure, trials, or treasures await us \nNo matter the uncertainty, I would like to experience them with you \nThat is why I’m always Indigo with you "
  },
  {
    color: "Violet", theme: "Devotion", background: "#93618f", deep: "#50365f",
    poem: "Sometimes it worries me at moments when you put me on a pedestal\nWhen you tell me I'm a wonderful partner, someone so special.\nFor it worries me, I cannot always be the person that you see,\nFor I, too, have my imperfections, and flaws that make me,well...me.\n\nBut find comfort that I will always be yours\nThrough every obstacle that may find its way to our doors\nI am your idiot, your par, your turtle, your darling, your servant(of evil?), your lover\nI will support you, protect you, and love you forever.\n\nI will continue to create art and write poems for you\nI will let you feel my love through these creations, too\nMy art and poems are not the best, and I don’t always have the perfect words to say,\nBut I hope you’ll still treasure these words and art everyday"
  }
];
const pageTitle = document.querySelector("#page-title em");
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
const signoff = document.querySelector("#card-signoff");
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
    colorDot.style.color = poem.deep;
    signoff.textContent = "— the Shade of " + poem.theme;
   // dotButton.style.background = poem.deep;
    [...dotsContainer.children].forEach((dot, dotIndex) => {
      dot.setAttribute("aria-current", dotIndex === currentIndex ? "true" : "false");
      if(dot.getAttribute("aria-current") === "true"){
        dot.style.background = poem.background;
        pageTitle.style.color = poem.background;
      }else{
        dot.style.background = "#625a66";
      }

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
