// List of eco habits
const habits = [
  "Turned off lights when not in use 💡",
  "Used a reusable bottle instead of plastic 🍼",
  "Planted a tree 🌳",
  "Recycled waste ♻️",
  "Saved water by taking a short shower 🚿",
  "Used public transport / cycled 🚴",
  "Avoided single-use plastic 🛍️"
];

let xp = parseInt(localStorage.getItem("xp")) || 0;
let badges = JSON.parse(localStorage.getItem("badges")) || [];

// DOM Elements
const habitList = document.getElementById("habit-list");
const saveBtn = document.getElementById("save-btn");
const progressBar = document.getElementById("progress-bar");
const levelEl = document.getElementById("level");
const badgeList = document.getElementById("badge-list");

// Load habits
habits.forEach(habit => {
  const div = document.createElement("div");
  div.classList.add("habit-item");
  div.innerHTML = `
    <span>${habit}</span>
    <input type="checkbox" value="${habit}">
  `;
  habitList.appendChild(div);
});

// Save progress
saveBtn.addEventListener("click", () => {
  const checked = document.querySelectorAll("input[type=checkbox]:checked");
  xp += checked.length * 10; // 10 XP per habit
  localStorage.setItem("xp", xp);

  // Unlock badges
  if (xp >= 50 && !badges.includes("Eco Beginner 🌱")) {
    badges.push("Eco Beginner 🌱");
  }
  if (xp >= 100 && !badges.includes("Green Guardian 🌿")) {
    badges.push("Green Guardian 🌿");
  }
  if (xp >= 200 && !badges.includes("Climate Hero 🌍")) {
    badges.push("Climate Hero 🌍");
  }
  localStorage.setItem("badges", JSON.stringify(badges));

  updateProgress();
  renderBadges();

  alert("Progress saved! 🎉");
});

// Update progress bar & level
function updateProgress() {
  let level = "Eco Beginner 🌱";
  if (xp >= 200) level = "Climate Hero 🌍";
  else if (xp >= 100) level = "Green Guardian 🌿";

  let progressPercent = Math.min((xp % 100) , 100);
  progressBar.style.width = progressPercent + "%";
  levelEl.innerText = `Level: ${level} (XP: ${xp})`;
}

// Show badges
function renderBadges() {
  badgeList.innerHTML = "";
  badges.forEach(b => {
    let li = document.createElement("li");
    li.innerText = b;
    badgeList.appendChild(li);
  });
}

// Initial load
updateProgress();
renderBadges();
