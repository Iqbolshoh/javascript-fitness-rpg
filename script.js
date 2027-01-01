const STORAGE_KEY = "fitness-rpg-progress";
const XP_PER_LEVEL = 100;

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Number.isFinite(saved.totalXp) && Number.isFinite(saved.missions)) {
      return { totalXp: Math.max(0, saved.totalXp), missions: Math.max(0, saved.missions) };
    }
  } catch (e) {
    // Storage is unavailable or holds invalid JSON: start fresh.
  }
  return { totalXp: 0, missions: 0 };
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    // Storage is unavailable (e.g. private mode): progress lives for this page only.
  }
}

const progress = loadProgress();

function render() {
  const level = Math.floor(progress.totalXp / XP_PER_LEVEL) + 1;
  const xp = progress.totalXp % XP_PER_LEVEL;

  const set = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };
  set("level", level);
  set("xp", xp);
  set("total", progress.totalXp);
  set("missions", progress.missions);

  const bar = document.getElementById("bar");
  if (bar) {
    bar.style.width = xp + "%";
    bar.parentElement.setAttribute("aria-valuenow", xp);
  }

  const unlocked = {
    first: progress.missions >= 1,
    consistency: progress.missions >= 10,
    collector: progress.totalXp >= 500,
  };
  document.querySelectorAll("[data-achievement]").forEach(el => {
    el.classList.toggle("locked", !unlocked[el.dataset.achievement]);
  });
}

function addXP(value) {
  progress.totalXp += value;
  progress.missions += 1;
  saveProgress();
  render();
}

render();

/* BACKGROUND SLIDER */
let index = 0;
const backgrounds = document.querySelectorAll(".bg");

function changeBg() {
  backgrounds.forEach(b => b.classList.remove("active"));
  index = (index + 1) % backgrounds.length;
  backgrounds[index].classList.add("active");
}

if (backgrounds.length) setInterval(changeBg, 4000);
