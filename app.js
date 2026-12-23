const screens = ["welcome-screen", "details-screen", "surprise-screen", "letter-screen"];
const root = document.documentElement;
const music = document.getElementById("background-music");
const musicToggle = document.getElementById("music-toggle");
const musicLabel = document.getElementById("music-label");
let musicRequested = false;
let currentPerson = { name: "", callSign: "", favoriteColor: "#e9a8c0" };

function showScreen(id) {
  screens.forEach(screenId => {
    const el = document.getElementById(screenId);
    const active = screenId === id;
    el.classList.toggle("active", active);
    el.hidden = !active;
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setAccent(color) {
  root.style.setProperty("--accent", color);
  // Derive a darker accent while keeping the selected color as the main accent.
  root.style.setProperty("--accent-dark", color);
}

document.getElementById("begin-button").addEventListener("click", () => showScreen("details-screen"));

const colorInput = document.getElementById("favorite-color");
const colorValue = document.getElementById("color-value");
colorInput.addEventListener("input", () => {
  colorValue.textContent = colorInput.value.toUpperCase();
  setAccent(colorInput.value);
});

document.getElementById("details-form").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("person-name").value.trim();
  const callSign = document.getElementById("call-sign").value.trim();
  if (!name || !callSign) return;

  currentPerson = {
    name,
    callSign,
    favoriteColor: colorInput.value
  };
  setAccent(currentPerson.favoriteColor);
  document.getElementById("surprise-name").textContent = currentPerson.name;
  document.getElementById("surprise-call-sign").textContent = `(${currentPerson.callSign})`;
  showScreen("surprise-screen");
  makeHearts(5);
});

document.getElementById("envelope-button").addEventListener("click", event => {
  const button = event.currentTarget;
  if (button.classList.contains("opening")) return;
  button.classList.add("opening");
  makeHearts(14);
  window.setTimeout(() => showScreen("letter-screen"), 1050);
});

document.getElementById("again-button").addEventListener("click", () => {
  const envelope = document.getElementById("envelope-button");
  envelope.classList.remove("opening");
  showScreen("surprise-screen");
});

function makeHearts(count) {
  const symbols = ["♡", "♥", "✿", "✧"];
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "heart-float";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${14 + Math.random() * 20}px`;
    heart.style.animationDuration = `${3 + Math.random() * 2}s`;
    document.body.appendChild(heart);
    window.setTimeout(() => heart.remove(), 5200);
  }
}

musicToggle.addEventListener("click", async () => {
  if (!musicRequested) {
    try {
      await music.play();
      musicRequested = true;
      musicLabel.textContent = "Music on";
      musicToggle.setAttribute("aria-pressed", "true");
    } catch (error) {
      musicLabel.textContent = "Add music file";
      // The site still works without a music file. See README for setup.
    }
  } else {
    music.pause();
    musicRequested = false;
    musicLabel.textContent = "Music off";
    musicToggle.setAttribute("aria-pressed", "false");
  }
});

// Start with the default accent and show the first screen.
setAccent(currentPerson.favoriteColor);
showScreen("welcome-screen");
