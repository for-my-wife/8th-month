
const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");

const openEnvelope = document.getElementById("openEnvelope");
const restartButton = document.getElementById("restartButton");

const screens = document.querySelectorAll(".screen");
const petalLayer = document.getElementById("petalLayer");
const sparkleLayer = document.getElementById("sparkleLayer");

const drawMemory = document.getElementById("drawMemory");
const memoryReveal = document.getElementById("memoryReveal");
const memoryText = document.getElementById("memoryText");

const wishCards = document.querySelectorAll(".wish-card");

const letterIntro = document.getElementById("letterIntro");
const unsealLetter = document.getElementById("unsealLetter");
const letterPaper = document.getElementById("letterPaper");

const secretHeart = document.getElementById("secretHeart");
const secretOverlay = document.getElementById("secretOverlay");
const closeSecret = document.getElementById("closeSecret");

let musicPlaying = false;
let isTransitioning = false;
let lastMemoryIndex = -1;
let petalTimer = null;

const memories = [
  "Waking up and looking for each other's messages.",
  "Reminding each other to eat and stay safe.",
  "Wanting to eat at the same time.",
  "Being each other's company even from afar.",
  "Knowing when the other isn't feeling okay.",
  "Finding silly ways to make each other smile.",
  "Having difficult conversations and choosing to work things out."
];

// ----------------------------------
// PAGE TRANSITIONS
// ----------------------------------

function showScreen(screenId) {
  if (isTransitioning) return;

  const currentScreen = document.querySelector(".screen.active");
  const nextScreen = document.getElementById(screenId);

  if (!nextScreen || currentScreen === nextScreen) return;

  isTransitioning = true;

  if (currentScreen) {
    currentScreen.classList.add("leaving");
  }

  setTimeout(() => {
    screens.forEach((screen) => {
      screen.classList.remove("active", "entering", "leaving");
    });

    nextScreen.classList.add("active", "entering");

    musicToggle.classList.toggle("visible", screenId !== "opening");

    window.scrollTo({
      top: 0,
      behavior: "auto"
    });

    setTimeout(() => {
      nextScreen.classList.remove("entering");
      isTransitioning = false;
    }, 500);
  }, currentScreen ? 190 : 0);
}

// ----------------------------------
// MUSIC
// ----------------------------------

function updateMusicButton() {
  musicIcon.textContent = musicPlaying ? "♫" : "♪";

  musicToggle.setAttribute(
    "aria-label",
    musicPlaying ? "Pause background music" : "Play background music"
  );

  musicToggle.classList.toggle("is-playing", musicPlaying);
}

async function startMusic() {
  try {
    music.volume = 0.25;
    await music.play();

    musicPlaying = true;
    updateMusicButton();
  } catch (error) {
    musicPlaying = false;
    updateMusicButton();

    console.warn("Music could not start:", error);
  }
}

musicToggle.addEventListener("click", async () => {
  if (musicPlaying) {
    music.pause();
  } else {
    await startMusic();
  }
});

music.addEventListener("play", () => {
  musicPlaying = true;
  updateMusicButton();
});

music.addEventListener("pause", () => {
  musicPlaying = false;
  updateMusicButton();
});

// ----------------------------------
// ENVELOPE OPENING
// ----------------------------------

let envelopeOpened = false;

openEnvelope.addEventListener("click", async () => {
  if (envelopeOpened) return;

  envelopeOpened = true;

  openEnvelope.classList.add("opening-now");

  // Start music directly from the user's tap.
  await startMusic();

  createPetalBurst(12);

  setTimeout(() => {
    showScreen("home");
    startPetals();
  }, 750);
});

// ----------------------------------
// CHAPTER NAVIGATION
// ----------------------------------

document.querySelectorAll("[data-target]").forEach((button) => {
  button.addEventListener("click", () => {
    showScreen(button.dataset.target);
  });
});

// ----------------------------------
// FLOATING CHERRY BLOSSOM PETALS
// ----------------------------------

function createPetal() {
  if (document.hidden) return;

  const petal = document.createElement("span");

  petal.className = "petal";
  petal.textContent = Math.random() > 0.5 ? "✿" : "❀";

  const size = 10 + Math.random() * 13;
  const duration = 8 + Math.random() * 8;

  petal.style.left = `${Math.random() * 100}%`;
  petal.style.fontSize = `${size}px`;
  petal.style.animationDuration = `${duration}s`;

  petalLayer.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, duration * 1000 + 500);
}

function startPetals() {
  if (petalTimer) return;

  // Keep the number of petals modest for mobile performance.
  petalTimer = setInterval(() => {
    if (petalLayer.childElementCount < 12) {
      createPetal();
    }
  }, 1800);
}

function createPetalBurst(amount = 8) {
  for (let i = 0; i < amount; i++) {
    setTimeout(createPetal, i * 90);
  }
}

// ----------------------------------
// INTERACTIVE MEMORY JAR
// ----------------------------------

drawMemory.addEventListener("click", () => {
  let nextIndex;

  do {
    nextIndex = Math.floor(Math.random() * memories.length);
  } while (
    memories.length > 1 &&
    nextIndex === lastMemoryIndex
  );

  lastMemoryIndex = nextIndex;

  drawMemory.classList.remove("shaking");
  memoryReveal.classList.remove("has-memory");

  // Restart the jar animation.
  void drawMemory.offsetWidth;

  drawMemory.classList.add("shaking");

  setTimeout(() => {
    memoryText.textContent = memories[nextIndex];

    memoryReveal.classList.add("has-memory");

    drawMemory.classList.remove("shaking");
    createPetalBurst(5);
  }, 480);
});

// ----------------------------------
// TAP-TO-UNFOLD WISH CARDS
// ----------------------------------

wishCards.forEach((card) => {
  card.addEventListener("click", () => {
    const isOpen = card.classList.toggle("is-open");

    card.setAttribute("aria-expanded", String(isOpen));

    if (isOpen) {
      createPetalBurst(3);
    }
  });
});

// ----------------------------------
// ANIMATED LETTER REVEAL
// ----------------------------------

let letterOpened = false;

unsealLetter.addEventListener("click", () => {
  if (letterOpened) return;

  letterOpened = true;

  unsealLetter.disabled = true;

  letterIntro.classList.add("dismissed");

  setTimeout(() => {
    letterPaper.classList.add("revealed");
    letterPaper.setAttribute("aria-hidden", "false");

    createPetalBurst(10);

    setTimeout(() => {
      letterPaper.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }, 450);
  }, 350);
});

// ----------------------------------
// HIDDEN FINAL MESSAGE
// ----------------------------------

function openSecretMessage() {
  secretOverlay.classList.add("visible");
  secretOverlay.setAttribute("aria-hidden", "false");

  closeSecret.focus();
}

function closeSecretMessage() {
  secretOverlay.classList.remove("visible");
  secretOverlay.setAttribute("aria-hidden", "true");

  secretHeart.focus();
}

secretHeart.addEventListener("click", openSecretMessage);
closeSecret.addEventListener("click", closeSecretMessage);

secretOverlay.addEventListener("click", (event) => {
  if (event.target === secretOverlay) {
    closeSecretMessage();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && secretOverlay.classList.contains("visible")) {
    closeSecretMessage();
  }
});

// ----------------------------------
// TOUCH SPARKLE EFFECTS
// ----------------------------------

let lastSparkleTime = 0;

function createSparkle(x, y) {
  const sparkle = document.createElement("span");

  sparkle.className = "touch-sparkle";
  sparkle.textContent = Math.random() > 0.5 ? "✧" : "♡";

  sparkle.style.left = `${x}px`;
  sparkle.style.top = `${y}px`;

  sparkleLayer.appendChild(sparkle);

  setTimeout(() => {
    sparkle.remove();
  }, 800);
}

document.addEventListener("pointerdown", (event) => {
  // Avoid creating sparkles when clicking the music control.
  if (event.target.closest(".music-toggle")) return;

  const now = Date.now();

  if (now - lastSparkleTime < 100) return;

  lastSparkleTime = now;

  createSparkle(event.clientX, event.clientY);
}, { passive: true });

// ----------------------------------
// RESTART SCRAPBOOK
// ----------------------------------

restartButton.addEventListener("click", () => {
  envelopeOpened = false;
  letterOpened = false;

  openEnvelope.classList.remove("opening-now");
  letterIntro.classList.remove("dismissed");

  unsealLetter.disabled = false;

  letterPaper.classList.remove("revealed");
  letterPaper.setAttribute("aria-hidden", "true");

  wishCards.forEach((card) => {
    card.classList.remove("is-open");
    card.setAttribute("aria-expanded", "false");
  });

  memoryReveal.classList.remove("has-memory");
  memoryText.textContent = "A little memory is waiting inside.";

  drawMemory.classList.remove("shaking");
  lastMemoryIndex = -1;

  secretOverlay.classList.remove("visible");
  secretOverlay.setAttribute("aria-hidden", "true");

  showScreen("opening");

  musicToggle.classList.remove("visible");
});

// ----------------------------------
// INITIAL STATE
// ----------------------------------

showScreen("opening");
updateMusicButton();
