// QUANTUM QUEST — COSMIC EXPLORER
// Interactive features: searchable planet catalogue, detail dialog,
// mission tracker, quiz, responsive navigation, and local progress storage.

const planets = [
  {name:"Mercury",type:"terrestrial",kind:"ROCKY PLANET",color:"radial-gradient(circle at 30% 25%,#e2d4c3,#77717c 55%,#393b51)",glow:"#a8a3b7",description:"The smallest planet in our Solar System and the closest to the Sun. Its heavily cratered surface resembles Earth's Moon.",facts:[["Distance from Sun","57.9 million km"],["Day length","58.6 Earth days"],["Year length","88 Earth days"],["Moons","0"]]},
  {name:"Venus",type:"terrestrial",kind:"TERRESTRIAL PLANET",color:"radial-gradient(circle at 30% 25%,#ffe4a2,#c77b43 55%,#693b42)",glow:"#e7a66e",description:"Venus has a thick atmosphere rich in carbon dioxide and clouds of sulfuric acid. Its runaway greenhouse effect makes it the hottest planet.",facts:[["Distance from Sun","108.2 million km"],["Day length","243 Earth days"],["Year length","225 Earth days"],["Moons","0"]]},
  {name:"Earth",type:"terrestrial",kind:"TERRESTRIAL PLANET",color:"radial-gradient(circle at 30% 25%,#9ce8ff,#2478bb 48%,#17436b)",glow:"#49c7ff",description:"Our home planet is the only world currently known to support life. Liquid water, a protective atmosphere, and a magnetic field make it special.",facts:[["Distance from Sun","149.6 million km"],["Day length","23.9 hours"],["Year length","365.25 days"],["Moons","1"]]},
  {name:"Mars",type:"terrestrial",kind:"TERRESTRIAL PLANET",color:"radial-gradient(circle at 30% 25%,#ffc18e,#c45c3d 55%,#692e36)",glow:"#ff805f",description:"Known as the Red Planet because of iron-rich dust on its surface. Mars has the largest volcano in the Solar System, Olympus Mons.",facts:[["Distance from Sun","227.9 million km"],["Day length","24.6 hours"],["Year length","687 Earth days"],["Moons","2"]]},
  {name:"Jupiter",type:"gas",kind:"GAS GIANT",color:"repeating-linear-gradient(0deg,#b77b58 0 8px,#ead0a6 8px 16px,#8e5948 16px 22px)",glow:"#e3a878",description:"The largest planet in the Solar System. Jupiter's Great Red Spot is a giant storm that has been observed for centuries.",facts:[["Distance from Sun","778.6 million km"],["Day length","9.9 hours"],["Year length","11.86 Earth years"],["Moons","95 known"]]},
  {name:"Saturn",type:"gas",kind:"GAS GIANT",color:"radial-gradient(circle at 30% 25%,#f5e2ae,#bd9b65 60%,#715a51)",glow:"#e9d29a",ring:true,description:"Saturn is famous for its spectacular rings, made mostly of countless pieces of ice and rock. It is less dense than water.",facts:[["Distance from Sun","1.43 billion km"],["Day length","10.7 hours"],["Year length","29.4 Earth years"],["Moons","146 known"]]},
  {name:"Uranus",type:"ice",kind:"ICE GIANT",color:"radial-gradient(circle at 30% 25%,#d1ffff,#64c5d0 60%,#337b9c)",glow:"#81edee",description:"An ice giant that rotates almost on its side. Its blue-green colour comes from methane gas in its atmosphere.",facts:[["Distance from Sun","2.87 billion km"],["Day length","17.2 hours"],["Year length","84 Earth years"],["Moons","28 known"]]},
  {name:"Neptune",type:"ice",kind:"ICE GIANT",color:"radial-gradient(circle at 30% 25%,#9dbaff,#315ad0 55%,#172e75)",glow:"#688aff",description:"A distant, dark, cold world with supersonic winds. Neptune was the first planet located through mathematical prediction.",facts:[["Distance from Sun","4.50 billion km"],["Day length","16.1 hours"],["Year length","165 Earth years"],["Moons","16 known"]]}
];

const missions = {
  mars: {title:"Operation: Red Frontier", message:"Mission accepted: research Mars. Explore its atmosphere, surface features, and the evidence that makes it a key target for future exploration."},
  nebula: {title:"Decode the Nebula", message:"Mission accepted: investigate nebulae. Find out how clouds of gas and dust can become stellar nurseries."},
  moon: {title:"Moonwatch Protocol", message:"Mission accepted: observe the Moon. Learn the sequence of lunar phases and why they occur."}
};
const quiz = [
  {q:"Which planet is known as the Red Planet?",options:["Venus","Mars","Jupiter","Mercury"],answer:1,explain:"Mars looks reddish because iron minerals in its soil oxidise, or rust."},
  {q:"What is the name of the galaxy that contains our Solar System?",options:["Andromeda","Whirlpool","Milky Way","Sombrero"],answer:2,explain:"Our Solar System is located in the Milky Way, a barred spiral galaxy."},
  {q:"Which is the largest planet in our Solar System?",options:["Saturn","Neptune","Earth","Jupiter"],answer:3,explain:"Jupiter is the largest planet by both diameter and mass."},
  {q:"What is the name of the force that keeps planets in orbit around the Sun?",options:["Magnetism","Gravity","Friction","Electricity"],answer:1,explain:"Gravity is the attractive force between objects with mass."},
  {q:"Which object is at the centre of our Solar System?",options:["Earth","The Moon","The Sun","Jupiter"],answer:2,explain:"The Sun is the star at the centre of our Solar System."}
];

const $ = (selector) => document.querySelector(selector);
const planetGrid = $("#planetGrid");
const toast = $("#toast");
let activeFilter = "all";
let currentQuestion = 0;
let score = 0;
let answered = false;
let toastTimer;

function safeRead(key, fallback) {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
  catch { return fallback; }
}
function safeWrite(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch { showToast("Browser storage is unavailable; progress may not be saved."); }
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

function renderPlanets() {
  const query = $("#planetSearch").value.trim().toLowerCase();
  const visible = planets.filter(p => (activeFilter === "all" || p.type === activeFilter) && p.name.toLowerCase().includes(query));
  planetGrid.innerHTML = "";
  if (!visible.length) {
    planetGrid.innerHTML = '<p class="muted">No celestial objects match your search. Try another name.</p>';
    return;
  }
  visible.forEach(p => {
    const card = document.createElement("button");
    card.className = "planet-card";
    card.type = "button";
    card.setAttribute("aria-label", `View ${p.name} details`);
    card.innerHTML = `<div class="planet-art"><div class="planet-ball ${p.ring ? "ringed" : ""}" style="--planet:${p.color};--glow:${p.glow}"></div></div><h3>${p.name}</h3><p>${p.kind}</p><span class="planet-arrow">↗</span>`;
    card.addEventListener("click", () => openPlanet(p));
    planetGrid.appendChild(card);
  });
}
function openPlanet(p) {
  $("#dialogPlanet").style.setProperty("--planet", p.color);
  $("#dialogPlanet").style.setProperty("--glow", p.glow);
  $("#dialogType").textContent = p.kind;
  $("#dialogName").textContent = p.name;
  $("#dialogDescription").textContent = p.description;
  $("#dialogFacts").innerHTML = p.facts.map(([label,value]) => `<div class="fact"><span>${label}</span><strong>${value}</strong></div>`).join("");
  $("#planetDialog").showModal();
}

function updateMissions() {
  const completed = safeRead("qq_completed_missions", []);
  $("#completedCount").textContent = completed.length;
  $("#missionProgress").style.width = `${Math.min(100, completed.length / 3 * 100)}%`;
  $("#progressMessage").textContent = completed.length === 3 ? "All missions complete. Outstanding exploration, commander!" : `${3 - completed.length} mission${3 - completed.length === 1 ? "" : "s"} remaining in your current flight log.`;
}
function acceptMission(id) {
  const mission = missions[id];
  if (!mission) return;
  const completed = safeRead("qq_completed_missions", []);
  if (completed.includes(id)) {
    showToast(`${mission.title} is already in your flight log.`);
    return;
  }
  completed.push(id);
  safeWrite("qq_completed_missions", completed);
  updateMissions();
  showToast(`Mission accepted: ${mission.title}`);
  // For this starter project, accepting a mission logs it as completed.
  // Replace this with a separate active/completed state when building full mission workflows.
}

function updateBestScore() {
  const best = safeRead("qq_best_quiz_score", 0);
  $("#bestScore").textContent = `${best} / 5`;
}
function renderQuestion() {
  const item = quiz[currentQuestion];
  answered = false;
  $("#questionCount").textContent = `QUESTION ${String(currentQuestion + 1).padStart(2,"0")} / 05`;
  $("#quizPoints").textContent = "+100 XP";
  $("#quizProgressBar").style.width = `${currentQuestion / quiz.length * 100}%`;
  $("#quizQuestion").textContent = item.q;
  $("#quizFeedback").textContent = "Select an answer to continue.";
  $("#quizNext").disabled = true;
  $("#quizNext").textContent = currentQuestion === quiz.length - 1 ? "See Results →" : "Next Question →";
  const options = $("#quizOptions");
  options.innerHTML = "";
  item.options.forEach((option,index) => {
    const button = document.createElement("button");
    button.className = "quiz-option";
    button.type = "button";
    button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;
    button.addEventListener("click", () => chooseAnswer(index));
    options.appendChild(button);
  });
}
function chooseAnswer(index) {
  if (answered) return;
  answered = true;
  const item = quiz[currentQuestion];
  const buttons = [...document.querySelectorAll(".quiz-option")];
  buttons.forEach((button,i) => {
    button.disabled = true;
    if (i === item.answer) button.classList.add("correct");
    if (i === index && i !== item.answer) button.classList.add("incorrect");
  });
  if (index === item.answer) {
    score++;
    $("#quizFeedback").textContent = `Correct! ${item.explain}`;
  } else {
    $("#quizFeedback").textContent = `Not quite. ${item.explain}`;
  }
  $("#quizNext").disabled = false;
}
function nextQuestion() {
  if (!answered) return;
  if (currentQuestion < quiz.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    const best = Math.max(score, safeRead("qq_best_quiz_score", 0));
    safeWrite("qq_best_quiz_score", best);
    updateBestScore();
    $("#quizQuestion").textContent = `Mission complete — you scored ${score} out of ${quiz.length}!`;
    $("#quizOptions").innerHTML = "";
    $("#quizFeedback").textContent = score === 5 ? "Perfect score, commander. Your cosmic knowledge is stellar!" : "Great effort. Review the explanations and try again to improve your score.";
    $("#quizProgressBar").style.width = "100%";
    $("#questionCount").textContent = "QUIZ COMPLETE";
    $("#quizNext").disabled = false;
    $("#quizNext").textContent = "Try Again ↻";
    $("#quizNext").dataset.restart = "true";
    return;
  }
}
function restartQuiz() {
  currentQuestion = 0; score = 0;
  delete $("#quizNext").dataset.restart;
  renderQuestion();
}

$("#planetSearch").addEventListener("input", renderPlanets);
document.querySelectorAll(".filter-pill").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-pill").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderPlanets();
  });
});
$("#dialogClose").addEventListener("click", () => $("#planetDialog").close());
$("#planetDialog").addEventListener("click", event => {
  if (event.target === $("#planetDialog")) $("#planetDialog").close();
});
document.querySelectorAll("[data-mission]").forEach(button => button.addEventListener("click", () => acceptMission(button.dataset.mission)));
$("#quizNext").addEventListener("click", () => {
  if ($("#quizNext").dataset.restart === "true") restartQuiz();
  else nextQuestion();
});
$("#menuToggle").addEventListener("click", () => {
  const nav = $("#mainNav");
  const open = nav.classList.toggle("open");
  $("#menuToggle").setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".nav-link").forEach(link => link.addEventListener("click", () => {
  $("#mainNav").classList.remove("open");
  $("#menuToggle").setAttribute("aria-expanded", "false");
  document.querySelectorAll(".nav-link").forEach(item => item.classList.remove("active"));
  link.classList.add("active");
}));

renderPlanets();
updateMissions();
updateBestScore();
renderQuestion();
