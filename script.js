// Change this to your own secret password before sharing the website.
const SECRET_PASSWORD = "ourstory2026";

const gate = document.getElementById("gate");
const passcode = document.getElementById("passcode");
const gateError = document.getElementById("gateError");
const unlockBtn = document.getElementById("unlockBtn");
const heartRain = document.getElementById("heartRain");
const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");

function unlock() {
  if (passcode.value.trim() !== SECRET_PASSWORD) {
    gateError.textContent = "Not quite, try our special date again. ♡";
    passcode.value = "";
    passcode.focus();
    return;
  }
  gate.classList.add("hide");
  document.body.classList.remove("locked");
  launchHearts();
  // Browsers require a user gesture before audio can start.
  music.play().then(updateMusicButton).catch(() => updateMusicButton());
}
unlockBtn.addEventListener("click", unlock);
passcode.addEventListener("keydown", event => {
  if (event.key === "Enter") unlock();
});

function launchHearts() {
  const symbols = ["♡", "♥", "ღ"];
  for (let i = 0; i < 24; i++) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = symbols[i % symbols.length];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${18 + Math.random() * 28}px`;
    heart.style.setProperty("--duration", `${3.5 + Math.random() * 3}s`);
    heart.style.animationDelay = `${Math.random() * 1.5}s`;
    heartRain.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove());
  }
}

const revealBtn = document.getElementById("revealBtn");
const hiddenMessage = document.getElementById("hiddenMessage");
revealBtn.addEventListener("click", () => {
  hiddenMessage.hidden = !hiddenMessage.hidden;
  revealBtn.textContent = hiddenMessage.hidden ? "Open my heart ♡" : "Keep this close ♡";
  if (!hiddenMessage.hidden) launchHearts();
});

function updateMusicButton() {
  const playing = !music.paused;
  musicToggle.setAttribute("aria-pressed", String(playing));
  musicLabel.textContent = playing ? "Pause our song" : "Play our song";
  musicToggle.querySelector(".music-icon").textContent = playing ? "Ⅱ" : "♫";
}
musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try { await music.play(); } catch (error) { musicLabel.textContent = "Tap to play"; }
  } else {
    music.pause();
  }
  updateMusicButton();
});
music.addEventListener("play", updateMusicButton);
music.addEventListener("pause", updateMusicButton);
