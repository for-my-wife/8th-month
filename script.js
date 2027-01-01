
const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");
const openEnvelope = document.getElementById("openEnvelope");
const restartButton = document.getElementById("restartButton");

const screens = document.querySelectorAll(".screen");

let musicPlaying = false;

function showScreen(screenId) {
  const target = document.getElementById(screenId);

  if (!target) return;

  screens.forEach((screen) => {
    screen.classList.remove("active");
  });

  target.classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  musicToggle.classList.toggle("visible", screenId !== "opening");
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

function updateMusicButton() {
  musicIcon.textContent = musicPlaying ? "♫" : "♪";

  musicToggle.setAttribute(
    "aria-label",
    musicPlaying ? "Pause background music" : "Play background music"
  );

  musicToggle.classList.toggle("is-playing", musicPlaying);
}

// OPEN ENVELOPE
openEnvelope.addEventListener("click", async () => {
  await startMusic();
  showScreen("home");
});

// CHAPTER NAVIGATION
document.querySelectorAll("[data-target]").forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.dataset.target;
    showScreen(target);
  });
});

// MUSIC TOGGLE
musicToggle.addEventListener("click", async () => {
  if (musicPlaying) {
    music.pause();
    musicPlaying = false;
  } else {
    await startMusic();
  }

  updateMusicButton();
});

// RESTART SCRAPBOOK
restartButton.addEventListener("click", () => {
  showScreen("opening");
});

// KEEP MUSIC STATE IN SYNC
music.addEventListener("play", () => {
  musicPlaying = true;
  updateMusicButton();
});

music.addEventListener("pause", () => {
  musicPlaying = false;
  updateMusicButton();
});

// INITIAL STATE
showScreen("opening");
updateMusicButton();
