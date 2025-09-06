let xp = parseInt(localStorage.getItem("xp")) || 0;
let streak = parseInt(localStorage.getItem("streak")) || 0;
let lastDate = localStorage.getItem("lastDate") || null;

// NEW: Challenges
const challenges = [
  { text: "🌳 Plant 3 trees this week", reward: 50 },
  { text: "🚶 Walk / Cycle instead of car 5 times", reward: 40 },
  { text: "🚫 Avoid single-use plastic for 7 days", reward: 60 },
  { text: "♻️ Recycle at least 3 items", reward: 30 },
];

let completedChallenges = JSON.parse(localStorage.getItem("completedChallenges")) || [];

// Load challenges (on challenges.html)
if (document.getElementById("challenge-list")) {
  const challengeList = document.getElementById("challenge-list");
  challenges.forEach((ch, i) => {
    let div = document.createElement("div");
    div.classList.add("challenge-item");
    if (completedChallenges.includes(i)) {
      div.classList.add("challenge-completed");
    }
    div.innerHTML = `
      <span>${ch.text} (+${ch.reward} XP)</span>
      <input type="checkbox" value="${i}" ${completedChallenges.includes(i) ? "checked" : ""}>
    `;
    challengeList.appendChild(div);
  });

  document.getElementById("save-challenges").addEventListener("click", () => {
    const checked = document.querySelectorAll("#challenge-list input:checked");
    checked.forEach(c => {
      let id = parseInt(c.value);
      if (!completedChallenges.includes(id)) {
        xp += challenges[id].reward;
        completedChallenges.push(id);
      }
    });
    localStorage.setItem("xp", xp);
    localStorage.setItem("completedChallenges", JSON.stringify(completedChallenges));
    alert("Challenges saved! 🎉 Bonus XP added.");
    location.reload();
  });
}

// ----------------------
// Existing Code (Habits, Progress, Leaderboard)
// ----------------------

// Habits
const habits = [
  "Turned off lights 💡",
  "Used reusable bottle 🍼",
  "Planted a tree 🌳",
  "Recycled waste ♻️",
  "Saved water 🚿",
  "Cycled / Public transport 🚴",
  "Avoided single-use plastic 🛍️"
];

if (document.getElementById("habit-list")) {
  const habitList = document.getElementById("habit-list");
  habits.forEach(h => {
    let div = document.createElement("div");
    div.classList.add("habit-item");
    div.innerHTML = `<span>${h}</span><input type="checkbox" value="${h}">`;
    habitList.appendChild(div);
  });

  document.getElementById("save-btn").addEventListener("click", () => {
    let checked = document.querySelectorAll("input[type=checkbox]:checked");
    if (checked.length > 0) {
      xp += checked.length * 10;
      localStorage.setItem("xp", xp);

      // Track streak
      let today = new Date().toDateString();
      if (lastDate !== today) {
        streak++;
        localStorage.setItem("streak", streak);
        localStorage.setItem("lastDate", today);
      }

      alert("Daily Habits Saved!");
    }
  });
}

// Dashboard progress
if (document.getElementById("xp")) {
  document.getElementById("xp").innerText = xp;
  let progress = Math.min(xp % 100, 100);
  document.getElementById("progress-bar").style.width = progress + "%";

  let level = "Eco Beginner 🌱";
  if (xp >= 200) level = "Climate Hero 🌍";
  else if (xp >= 100) level = "Green Guardian 🌿";

  document.getElementById("user-level").innerText = `Level: ${level}`;
}

// Progress + streaks
if (document.getElementById("streak")) {
  document.getElementById("streak").innerText = `Current Streak: ${streak} days`;

  const ctx = document.getElementById("progressChart").getContext("2d");
  new Chart(ctx, {
    type: "line",
    data: {
      labels: ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5"],
      datasets: [{
        label: "XP Earned",
        data: [10, 20, 40, 70, xp],
        borderColor: "#34a853",
        fill: false,
        tension: 0.2
      }]
    }
  });
}

// Leaderboard
if (document.getElementById("leaderboard")) {
  const data = [
    { name: "You", xp: xp },
    { name: "Amit", xp: 120 },
    { name: "Priya", xp: 90 },
    { name: "Ravi", xp: 60 }
  ];
  let tbody = document.getElementById("leaderboard");
  data.sort((a, b) => b.xp - a.xp).forEach((u, i) => {
    let row = `<tr><td>${i+1}</td><td>${u.name}</td><td>${u.xp}</td></tr>`;
    tbody.innerHTML += row;
  });
}

// ----------------------
// USER PROFILE
// ----------------------
let username = localStorage.getItem("username") || "Eco Warrior";
let badges = JSON.parse(localStorage.getItem("badges")) || [];

// Show profile data (on profile.html)
if (document.getElementById("username")) {
  document.getElementById("username").innerText = username;
  document.getElementById("profile-xp").innerText = xp;

  let level = "Eco Beginner 🌱";
  if (xp >= 200) level = "Climate Hero 🌍";
  else if (xp >= 100) level = "Green Guardian 🌿";
  document.getElementById("profile-level").innerText = level;

  // Show badges
  const badgeList = document.getElementById("badge-list");
  badgeList.innerHTML = "";
  badges.forEach(b => {
    let li = document.createElement("li");
    li.innerText = b;
    badgeList.appendChild(li);
  });

  // Update name
  document.getElementById("save-name").addEventListener("click", () => {
    const newName = document.getElementById("name-input").value;
    if (newName.trim() !== "") {
      localStorage.setItem("username", newName);
      document.getElementById("username").innerText = newName;
      alert("Profile updated!");
    }
  });
}

// Award badges dynamically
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

// Restart everything
if (document.getElementById("restart-btn")) {
  document.getElementById("restart-btn").addEventListener("click", () => {
    if (confirm("⚠️ Are you sure you want to restart? All progress will be lost!")) {
      localStorage.clear();
      alert("Progress reset successfully! Starting fresh 🌱");
      window.location.href = "index.html"; // redirect to dashboard
    }
  });
}
