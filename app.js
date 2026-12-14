const state = {
  score: 0,
  introSeen: false,
  dailyLog: null,
  detective: null,
  stable: null,
  change: null,
  duel: null,
  bingo: null,
  judge: null,
  paperMissions: new Set()
};

const traits = [
  "High density",
  "Low density",
  "Small bubbles",
  "Large bubbles",
  "Coalescence",
  "Drainage",
  "Collapse patch",
  "Even sizes",
  "Irregular shapes"
];

const modules = document.querySelectorAll(".module");
const tabs = document.querySelectorAll(".tab");
const scoreKey = "bubble-stability-score-v1";
const introKey = "bubble-stability-intro-seen-v1";
const practiceKey = "bubble-stability-practice-log-v1";
const moduleNames = {
  detective: "Bubble Detective",
  stable: "Stable or Unstable?",
  change: "Find the Change",
  duel: "Prediction Duel",
  bingo: "Bubble Traits Bingo",
  judge: "Model Judge",
  paper: "True or False Quiz"
};
const paperHints = {
  dense: "Paper clue: small, crowded bubbles can be a sign of strong starting foam, but stability still needs time.",
  sparse: "Paper clue: fewer bubbles and more open space can mean the foam is losing structure.",
  stable: "Paper clue: protected bubble walls help bubbles stay separate instead of merging.",
  large: "Paper clue: over time, some bubbles can grow while smaller ones fade.",
  coalesced: "Paper clue: when the wall between bubbles breaks, bubbles merge into larger shapes.",
  drained: "Paper clue: drainage removes liquid from bubble walls and can make them easier to break.",
  collapsed: "Paper clue: collapse often follows earlier warnings like drainage, wall thinning, or merging.",
  shuffled: "Paper clue: time-lapse figures teach that believable changes happen step by step."
};
const paperMissions = [
  {
    id: "foam-solid",
    title: "What A Foam Is",
    image: "assets/true-false-cards/tiny-helper-card-05.jpg",
    statement: "Foam is a solid substance found in yummy jello.",
    answer: false,
    explain: "Foam is mostly gas bubbles separated by thin liquid walls. Jello is a gel, not the same thing."
  },
  {
    id: "foam-walls",
    title: "What A Foam Is",
    image: "assets/true-false-cards/tiny-helper-card-05.jpg",
    statement: "In a microscope image, bubble walls and borders help show the foam structure.",
    answer: true,
    explain: "The thin liquid walls between bubbles are important clues for judging structure."
  },
  {
    id: "tiny-helpers",
    title: "Paper 1: Tiny Helpers",
    image: "assets/true-false-cards/tiny-helper-card-01.jpg",
    statement: "Some tiny particles can help protect bubble walls.",
    answer: true,
    explain: "Tiny particles can gather near bubble walls like a protective crowd and slow merging."
  },
  {
    id: "helper-forever",
    title: "Bubble Helpers",
    image: "assets/true-false-cards/tiny-helper-card-08.jpg",
    statement: "If tiny particles help once, the foam will stay stable forever.",
    answer: false,
    explain: "Tiny particles can help, but foam can still drain, merge, or collapse over time."
  },
  {
    id: "gas-choice",
    title: "Paper 2: Gas Choice",
    image: "assets/true-false-cards/tiny-helper-card-02.jpg",
    statement: "Nitrogen foam and methane foam can behave differently.",
    answer: true,
    explain: "The gas used to make foam can change foam volume and how long it lasts."
  },
  {
    id: "big-start",
    title: "Half-Life And Gas Choice",
    image: "assets/true-false-cards/tiny-helper-card-11.jpg",
    statement: "The foam that starts biggest is always the most stable foam.",
    answer: false,
    explain: "A big starting foam can still shrink faster. Stability means watching what happens over time."
  },
  {
    id: "timelapse",
    title: "Paper 3: Bubble Time-Lapse",
    image: "assets/true-false-cards/tiny-helper-card-03.jpg",
    statement: "Time-lapse microscope images help us learn whether bubble changes happen step by step.",
    answer: true,
    explain: "This is useful for judging predicted frames. Believable predictions should change gradually."
  },
  {
    id: "teleport",
    title: "Watching Over Time",
    image: "assets/true-false-cards/tiny-helper-card-12.jpg",
    statement: "A good bubble prediction can randomly teleport bubbles between frames.",
    answer: false,
    explain: "Bubbles should not jump around randomly. A good prediction follows the previous frame."
  },
  {
    id: "small-bubbles",
    title: "Why Small Bubbles Matter",
    image: "assets/true-false-cards/tiny-helper-card-07.jpg",
    statement: "Stable foam often keeps many smaller bubbles separated for longer.",
    answer: true,
    explain: "Small separate bubbles can be a stable-looking clue, especially when they stay separated."
  },
  {
    id: "growth-warning",
    title: "Why Small Bubbles Matter",
    image: "assets/true-false-cards/tiny-helper-card-07.jpg",
    statement: "If bubbles grow too much or merge quickly, that can be a warning sign.",
    answer: true,
    explain: "Fast growth or merging can mean bubble walls are failing."
  },
  {
    id: "drainage-good",
    title: "How Foam Fails",
    image: "assets/true-false-cards/tiny-helper-card-06.jpg",
    statement: "Drainage always makes foam stronger.",
    answer: false,
    explain: "Drainage means liquid leaves bubble walls. Thin walls are easier to break."
  },
  {
    id: "struggle",
    title: "Paper 4: What Changes Stability",
    image: "assets/true-false-cards/tiny-helper-card-04.jpg",
    statement: "Salt, heat, oil, strong flow, and particle loss can make foam less stable.",
    answer: true,
    explain: "These conditions can lead to faster drainage, bigger bubbles, merging, or collapse."
  },
  {
    id: "particle-size",
    title: "Tiny Particle Clue",
    image: "assets/true-false-cards/tiny-helper-card-13.jpg",
    statement: "Particle size can affect how well bubble walls are protected.",
    answer: true,
    explain: "Very small particles can sometimes protect bubble walls better than larger particles."
  },
  {
    id: "particle-loss",
    title: "Particle Loss",
    image: "assets/true-false-cards/tiny-helper-card-15.jpg",
    statement: "If useful particles get stuck before reaching the bubbles, foam may become less stable.",
    answer: true,
    explain: "Fewer helpful particles means fewer protectors near the bubble walls."
  },
  {
    id: "only-color",
    title: "Useful Paper Figures",
    image: "assets/true-false-cards/tiny-helper-card-16.jpg",
    statement: "When judging bubble stability, only the image color matters.",
    answer: false,
    explain: "Look for density, size, drainage, wall thinning, merging, collapse, and frame-to-frame change."
  },
  {
    id: "foam-generation",
    title: "Foam Generation",
    image: "assets/true-false-cards/tiny-helper-card-14.jpg",
    statement: "Foam can form when gas and liquid move through narrow spaces.",
    answer: true,
    explain: "As flow continues, new bubbles and bubble walls can appear."
  }
];
const realImageByKind = {
  dense: {
    animated: "assets/real-sequences/snaps/tablet/density-change-snap-tablet.jpg",
    still: "assets/real-sequences/snaps/tablet/density-change-snap-tablet.jpg"
  },
  sparse: {
    animated: "assets/real-sequences/snaps/tablet/density-change-snap-tablet.jpg",
    still: "assets/real-sequences/snaps/tablet/density-change-snap-tablet.jpg"
  },
  stable: {
    animated: "assets/real-sequences/snaps/tablet/prediction-continuity-snap-tablet.jpg",
    still: "assets/real-sequences/snaps/tablet/prediction-continuity-snap-tablet.jpg"
  },
  large: {
    animated: "assets/real-sequences/snaps/tablet/bubble-growth-snap-tablet.jpg",
    still: "assets/real-sequences/snaps/tablet/bubble-growth-snap-tablet.jpg"
  },
  coalesced: {
    animated: "assets/real-sequences/snaps/tablet/coalescence-candidate-snap-tablet.jpg",
    still: "assets/real-sequences/snaps/tablet/coalescence-candidate-snap-tablet.jpg"
  },
  drained: {
    animated: "assets/real-sequences/snaps/tablet/drainage-collapse-candidate-snap-tablet.jpg",
    still: "assets/real-sequences/snaps/tablet/drainage-collapse-candidate-snap-tablet.jpg"
  },
  collapsed: {
    animated: "assets/real-sequences/snaps/tablet/collapsed-still-tablet.jpg",
    still: "assets/real-sequences/snaps/tablet/collapsed-still-tablet.jpg"
  },
  shuffled: {
    animated: "assets/real-sequences/snaps/tablet/prediction-continuity-snap-tablet.jpg",
    still: "assets/real-sequences/snaps/tablet/prediction-continuity-snap-tablet.jpg"
  }
};
const realImageCache = {};
const trainingGame = document.getElementById("trainingGame");
const gameIds = Array.from(trainingGame.options, option => option.value);
const frameLibrary = document.getElementById("frameLibrary");
const frameRun = document.getElementById("frameRun");
const frameStrip = document.getElementById("frameStrip");
const sampleLabels = ["Earliest", "Early", "Middle", "Late", "Latest"];
for (const run of Object.keys(foamRuns)) {
  frameRun.add(new Option("Run " + run.toUpperCase(), run));
}
function showFoamSample(index) {
  const run = frameRun.value;
  const number = foamRuns[run][index];
  const caption = "Run " + run.toUpperCase() + " · Frame " + number + " · " + sampleLabels[index] + " sample";
  const photo = document.getElementById("framePreview");
  photo.alt = "Foam under the microscope: " + caption;
  photo.src = "assets/foam-library/" + run + "-" + number + ".jpg";
  document.getElementById("frameCaption").textContent = caption;
  Array.from(frameStrip.children).forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
}
function showFoamRun() {
  const run = frameRun.value;
  frameStrip.replaceChildren();
  foamRuns[run].forEach((number, i) => {
    const button = document.createElement("button");
    const thumbnail = new Image();
    thumbnail.alt = "";
    thumbnail.src = "assets/foam-library/" + run + "-" + number + ".jpg";
    button.append(thumbnail, sampleLabels[i]);
    button.setAttribute("aria-label", sampleLabels[i] + " sample, frame " + number);
    button.onclick = () => showFoamSample(i);
    frameStrip.append(button);
  });
  showFoamSample(0);
}
frameLibrary.ontoggle = () => { if (frameLibrary.open && !frameStrip.childElementCount) showFoamRun(); };
frameRun.onchange = showFoamRun;
function showLearningStep() {
  const route = location.hash.slice(1);
  const id = route === "training" ? trainingGame.value :
    Array.from(modules).some(section => section.id === route) ? route : "science";
  const training = gameIds.includes(id);
  if (training) trainingGame.value = id;
  document.getElementById("gamePicker").hidden = !training;
  frameLibrary.hidden = !training;
  modules.forEach(section => section.classList.toggle("active", section.id === id));
  tabs.forEach(tab => {
    const selected = tab.dataset.module === (training ? "training" : id);
    tab.classList.toggle("active", selected);
    if (selected) tab.setAttribute("aria-current","step");
    else tab.removeAttribute("aria-current");
  });
}
tabs.forEach(tab => tab.onclick = () => { location.hash = tab.dataset.module; });
trainingGame.onchange = () => { location.hash = trainingGame.value; };
window.addEventListener("hashchange", showLearningStep);
showLearningStep();

const scienceTopics = ["Tiny Helpers","Gas Choice","Bubble Time-Lapse","What Changes Stability",
  "What a Foam Is","How Foam Fails","Why Small Bubbles Matter","Bubble Helpers",
  "What Makes Foam Struggle","What Can Change Stability","Half-Life and Gas Choice","Watching Over Time",
  "Tiny Particle Clue","Foam Generation","Particle Loss","Useful Paper Figures"];
let scienceIndex = 0;
function turnScienceCard(step) {
  scienceIndex = Math.min(scienceTopics.length - 1, Math.max(0, scienceIndex + step));
  const n = scienceIndex + 1;
  const image = document.getElementById("scienceCard");
  image.src = "assets/true-false-cards/tiny-helper-card-" + String(n).padStart(2, "0") + ".jpg";
  image.alt = scienceTopics[scienceIndex] + " learning card";
  document.getElementById("scienceCaption").textContent = "Card " + n + " of " + scienceTopics.length + " · " + scienceTopics[scienceIndex];
  document.getElementById("prevScience").disabled = scienceIndex === 0;
  document.getElementById("nextScience").disabled = n === scienceTopics.length;
}
document.getElementById("prevScience").onclick = () => turnScienceCard(-1);
document.getElementById("nextScience").onclick = () => turnScienceCard(1);

function updateScore(points) {
  state.score += points;
  saveScore();
  renderScore();
  renderReportSummary();
}

function renderScore() {
  document.getElementById("score").textContent = state.score;
  const rank = state.score >= 120 ? "Prediction pro" : state.score >= 70 ? "Foam scout" : state.score >= 35 ? "Careful spotter" : "New observer";
  document.getElementById("rank").textContent = rank;
}

function saveScore() {
  try {
    localStorage.setItem(scoreKey, JSON.stringify({ score: state.score, savedAt: Date.now() }));
    showSavedStatus("Score saved locally");
  } catch (error) {
    showSavedStatus("Score could not be saved in this browser");
  }
}

function loadScore() {
  try {
    const saved = JSON.parse(localStorage.getItem(scoreKey));
    if (saved && Number.isFinite(saved.score)) {
      state.score = saved.score;
      const date = saved.savedAt ? new Date(saved.savedAt).toLocaleDateString() : "before";
      showSavedStatus(`Loaded saved score from ${date}`);
    }
  } catch (error) {
    showSavedStatus("Starting a fresh score");
  }
  renderScore();
}

function resetSavedScore() {
  state.score = 0;
  try {
    localStorage.removeItem(scoreKey);
  } catch (error) {
    // Some private browsing modes block local storage.
  }
  renderScore();
  if (state.dailyLog) {
    state.dailyLog.startingScore = 0;
    savePracticeLog();
    renderReportSummary();
  }
  showSavedStatus("Score reset");
}

function showSavedStatus(text) {
  document.getElementById("savedStatus").textContent = text;
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function createEmptyDailyLog() {
  return {
    date: todayKey(),
    startingScore: state.score,
    attempts: 0,
    correct: 0,
    modules: {},
    skills: {},
    events: []
  };
}

function loadPracticeLog() {
  try {
    const saved = JSON.parse(localStorage.getItem(practiceKey));
    state.dailyLog = saved && saved.date === todayKey() ? saved : createEmptyDailyLog();
  } catch (error) {
    state.dailyLog = createEmptyDailyLog();
  }
  renderReportSummary();
}

function savePracticeLog() {
  try {
    localStorage.setItem(practiceKey, JSON.stringify(state.dailyLog));
  } catch (error) {
    showSavedStatus("Practice log could not be saved");
  }
}

function logPractice(moduleId, correct, skill, detail) {
  if (!state.dailyLog || state.dailyLog.date !== todayKey()) {
    state.dailyLog = createEmptyDailyLog();
  }
  const moduleName = moduleNames[moduleId];
  state.dailyLog.attempts += 1;
  if (correct) state.dailyLog.correct += 1;
  state.dailyLog.modules[moduleName] = state.dailyLog.modules[moduleName] || { attempts: 0, correct: 0 };
  state.dailyLog.modules[moduleName].attempts += 1;
  if (correct) state.dailyLog.modules[moduleName].correct += 1;
  state.dailyLog.skills[skill] = state.dailyLog.skills[skill] || { attempts: 0, correct: 0 };
  state.dailyLog.skills[skill].attempts += 1;
  if (correct) state.dailyLog.skills[skill].correct += 1;
  state.dailyLog.events.push({
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    module: moduleName,
    skill,
    correct,
    detail
  });
  state.dailyLog.events = state.dailyLog.events.slice(-40);
  savePracticeLog();
  renderReportSummary();
}

function renderReportSummary() {
  if (!state.dailyLog) return;
  const accuracy = state.dailyLog.attempts ? Math.round(state.dailyLog.correct / state.dailyLog.attempts * 100) : 0;
  document.getElementById("reportScore").textContent = Math.max(0, state.score - state.dailyLog.startingScore);
  document.getElementById("reportAttempts").textContent = state.dailyLog.attempts;
  document.getElementById("reportAccuracy").textContent = `${accuracy}%`;
  document.getElementById("reportModules").textContent = Object.keys(state.dailyLog.modules).length;
}

function topPracticedSkills() {
  const entries = Object.entries(state.dailyLog.skills);
  if (!entries.length) return "No skills practiced yet.";
  return entries
    .sort((a, b) => b[1].attempts - a[1].attempts)
    .slice(0, 4)
    .map(([skill, stats]) => `${skill} (${stats.correct}/${stats.attempts} correct)`)
    .join(", ");
}

function moduleBreakdown() {
  const entries = Object.entries(state.dailyLog.modules);
  if (!entries.length) return "No modules completed yet.";
  return entries
    .map(([moduleName, stats]) => `- ${moduleName}: ${stats.correct}/${stats.attempts} correct`)
    .join("\n");
}

function recentObservations() {
  const events = state.dailyLog.events.slice(-5);
  if (!events.length) return "- No practice answers logged yet.";
  return events
    .map((event) => `- ${event.time}: ${event.module}, ${event.skill}, ${event.correct ? "correct" : "needs review"} (${event.detail})`)
    .join("\n");
}

function generateReportText() {
  if (!state.dailyLog) state.dailyLog = createEmptyDailyLog();
  const accuracy = state.dailyLog.attempts ? Math.round(state.dailyLog.correct / state.dailyLog.attempts * 100) : 0;
  const earned = Math.max(0, state.score - state.dailyLog.startingScore);
  const note = document.getElementById("supervisorNote").value.trim();
  return `Daily Bubble Stability Practice Report
Date: ${new Date().toLocaleDateString()}

Summary:
- Expert points earned today: ${earned}
- Questions answered: ${state.dailyLog.attempts}
- Correct answers: ${state.dailyLog.correct}
- Accuracy: ${accuracy}%
- Modules practiced: ${Object.keys(state.dailyLog.modules).length}

Module breakdown:
${moduleBreakdown()}

Main visual skills practiced:
${topPracticedSkills()}

Recent observations:
${recentObservations()}

Student note:
${note || "No extra note today."}

Supervisor check-in:
I practiced identifying bubble density, bubble size, coalescence, drainage or collapse, and whether predicted frames looked physically plausible.`;
}

function refreshReport() {
  renderReportSummary();
  document.getElementById("reportText").value = generateReportText();
  setFeedback("reportFeedback", "Report generated. It is ready to copy or download.", true);
}

async function copyReport() {
  const text = document.getElementById("reportText").value || generateReportText();
  try {
    await navigator.clipboard.writeText(text);
    setFeedback("reportFeedback", "Report copied.", true);
  } catch (error) {
    document.getElementById("reportText").select();
    setFeedback("reportFeedback", "Copy shortcut is ready: press Ctrl+C or Command+C.", true);
  }
}

function downloadReport() {
  const text = document.getElementById("reportText").value || generateReportText();
  const blob = new Blob([text], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `bubble-practice-report-${todayKey()}.txt`;
  link.click();
  URL.revokeObjectURL(url);
  setFeedback("reportFeedback", "Report downloaded.", true);
}

function clearPracticeLog() {
  state.dailyLog = createEmptyDailyLog();
  savePracticeLog();
  renderReportSummary();
  document.getElementById("reportText").value = generateReportText();
  setFeedback("reportFeedback", "Today's practice log cleared.", true);
}

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function choice(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function makeScene(kind) {
  const base = realImageByKind[kind] || realImageByKind.stable;
  return { kind, src: base.still, fallbackSrc: base.still, source: "sequence" };
}

function mutateScene(scene, change) {
  const kindByChange = {
    "more density": "dense",
    "bubbles grew": "large",
    coalescence: "coalesced",
    drainage: "drained",
    collapse: "collapsed"
  };
  return makeScene(kindByChange[change] || scene.kind);
}

function drawScene(canvas, scene, options = {}) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  const imageSet = realImageByKind[scene.kind] || realImageByKind.stable;
  const primarySrc = scene.src || imageSet.still;
  const fallbackSrc = scene.fallbackSrc || imageSet.still || primarySrc;
  const drawLabel = () => {
    if (options.label) {
      ctx.fillStyle = "rgba(29, 43, 42, 0.78)";
      ctx.fillRect(12, 12, 210, 28);
      ctx.fillStyle = "#ffffff";
      ctx.font = "16px system-ui";
      ctx.fillText(options.label, 22, 32);
    }
  };
  const drawLoadedImage = (image) => {
    if (!image.naturalWidth || !image.naturalHeight) {
      drawImagePlaceholder(ctx, w, h, "Real microscopy figure unavailable");
      drawLabel();
      return;
    }
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#dce9e6";
    ctx.fillRect(0, 0, w, h);
    const scale = Math.max(w / image.width, h / image.height);
    const sw = w / scale;
    const sh = h / scale;
    const sx = (image.width - sw) / 2;
    const sy = (image.height - sh) / 2;
    ctx.drawImage(image, sx, sy, sw, sh, 0, 0, w, h);
    drawLabel();
  };
  const requestImage = (src, onReady, onFailed) => {
    if (!realImageCache[src]) {
      const image = new Image();
      const entry = {
        image,
        loaded: false,
        failed: false,
        waiting: []
      };
      realImageCache[src] = entry;
      image.onload = () => {
        entry.loaded = true;
        entry.waiting.splice(0).forEach((callback) => callback(image));
      };
      image.onerror = () => {
        entry.failed = true;
        entry.waiting.splice(0).forEach((callback) => callback(null));
      };
      image.decoding = "async";
      image.src = src;
    }
    const entry = realImageCache[src];
    if (entry.loaded) {
      onReady(entry.image);
      return;
    }
    if (entry.failed) {
      onFailed();
      return;
    }
    entry.waiting.push((image) => {
      if (image) onReady(image);
      else onFailed();
    });
  };
  const tryFallback = () => {
    if (fallbackSrc === primarySrc) {
      drawImagePlaceholder(ctx, w, h, `Missing figure: ${primarySrc.split("/").pop()}`);
      drawLabel();
      return;
    }
    requestImage(fallbackSrc, drawLoadedImage, () => {
      drawImagePlaceholder(ctx, w, h, `Missing figure: ${fallbackSrc.split("/").pop()}`);
      drawLabel();
    });
  };
  requestImage(primarySrc, drawLoadedImage, tryFallback);
  setTimeout(() => {
    const entry = realImageCache[primarySrc];
    if (entry && !entry.loaded) tryFallback();
  }, 700);
}

function drawImagePlaceholder(ctx, w, h, message) {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#dce9e6";
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "rgba(38, 91, 87, 0.45)";
  ctx.lineWidth = 2;
  ctx.strokeRect(16, 16, w - 32, h - 32);
  ctx.fillStyle = "rgba(29, 43, 42, 0.82)";
  ctx.font = "18px system-ui";
  ctx.fillText(message, 28, Math.max(48, h / 2));
}

function startIntro() {
  const video = document.getElementById("foamIntro");
  document.getElementById("introOverlay").classList.add("active");
  video.currentTime = 0;
  video.play().catch(() => { /* Native controls remain available. */ });
  document.getElementById("skipIntro").focus();
}

function closeIntro() {
  document.getElementById("foamIntro").pause();
  document.getElementById("introOverlay").classList.remove("active");
  state.introSeen = true;
  try { localStorage.setItem(introKey, "yes"); } catch {}
  location.hash = "training";
}

function loadIntroSeen() {
  try {
    state.introSeen = localStorage.getItem(introKey) === "yes";
  } catch (error) {
    state.introSeen = false;
  }
}

function setFeedback(id, text, ok) {
  const el = document.getElementById(id);
  el.textContent = text;
  el.className = `feedback ${ok ? "good" : "bad"}`;
}

function setupDetective() {
  const cases = [
    ["a-164", "What can you trace between neighbors?", "Shared bubble walls", "Dark borders meet at junctions around each region."],
    ["c-161", "How do the bubble sizes compare?", "Mixed sizes", "Several small bubbles fit along the edge of a much larger one."],
    ["c-260", "Which size clue stands out?", "Mixed sizes", "Large interiors sit beside small pockets with separate borders."],
    ["d-110", "Which feature helps you count separate regions?", "Shared bubble walls", "Follow each border around a region before counting it."],
    ["a-264", "What is visible across most of this field?", "Few visible outlines", "Very few boundaries can be traced. More frames would help explain why."],
    ["d-210", "Where do neighboring bubbles meet?", "Shared bubble walls", "The dark lines outline adjacent regions."]
  ];
  const selected = choice(cases);
  state.detective = selected;
  drawScene(document.getElementById("detectiveCanvas"), {src:"assets/foam-library/"+selected[0]+".jpg"});
  document.getElementById("detectivePaperHint").textContent = "Recorded foam · Run " + selected[0][0].toUpperCase() + " · Frame " + selected[0].slice(2);
  document.getElementById("detectivePrompt").textContent = selected[1];
  const options = [selected[2], "No visible foam or borders", "Exactly equal sizes", "Only straight parallel lines"]
    .map(value => ({value, order:Math.random()})).sort((a,b) => a.order-b.order).map(item => item.value);
  if (selected[0] === "a-264") options[options.indexOf("No visible foam or borders")] = "Crowded wall network";
  const wrap = document.getElementById("detectiveOptions");
  wrap.innerHTML = "";
  options.forEach((option) => {
    const button = document.createElement("button");
    button.textContent = option;
    button.addEventListener("click", () => {
      const ok = option === selected[2];
      setFeedback("detectiveFeedback", ok ? `Correct. ${selected[3]}` : `Close look again: ${selected[3]}`, ok);
      logPractice("detective", ok, selected[2], ok ? "identified strongest visual clue" : `chose ${option}`);
      if (ok) updateScore(10);
    });
    wrap.appendChild(button);
  });
  document.getElementById("detectiveFeedback").textContent = "";
}

function setupStable() {
  const kind = Math.random() > 0.5 ? "stable" : choice(["coalesced", "drained", "collapsed"]);
  state.stable = kind === "stable" ? "stable" : "unstable";
  drawScene(document.getElementById("stableCanvas"), makeScene(kind));
  document.getElementById("stableFeedback").textContent = paperHints[kind];
  document.getElementById("stableFeedback").className = "feedback";
}

function setupChange() {
  const base = makeScene(choice(["stable", "dense", "sparse"]));
  const change = choice(["more density", "bubbles grew", "coalescence", "drainage", "collapse"]);
  state.change = change;
  drawScene(document.getElementById("changeBefore"), base);
  drawScene(document.getElementById("changeAfter"), mutateScene(base, change));
  const hintByChange = {
    "more density": paperHints.dense,
    "bubbles grew": paperHints.large,
    coalescence: paperHints.coalesced,
    drainage: paperHints.drained,
    collapse: paperHints.collapsed
  };
  document.getElementById("changePaperHint").textContent = hintByChange[change];
  const wrap = document.getElementById("changeOptions");
  wrap.innerHTML = "";
  ["more density", "bubbles grew", "coalescence", "drainage", "collapse"].forEach((option) => {
    const button = document.createElement("button");
    button.textContent = option[0].toUpperCase() + option.slice(1);
    button.addEventListener("click", () => {
      const ok = option === state.change;
      setFeedback("changeFeedback", ok ? "Yes. You noticed the main time-change signal." : `The bigger clue is ${state.change}. Try comparing count, size, merging, channels, and empty areas.`, ok);
      logPractice("change", ok, state.change, ok ? "found the main frame-to-frame change" : `chose ${option}`);
      if (ok) updateScore(12);
    });
    wrap.appendChild(button);
  });
  document.getElementById("changeFeedback").textContent = "";
}

function setupDuel() {
  const base = makeScene(choice(["stable", "dense"]));
  const plausibleChange = choice(["bubbles grew", "coalescence", "drainage"]);
  const plausible = mutateScene(base, plausibleChange);
  const impossible = makeScene("shuffled");
  const answer = Math.random() > 0.5 ? "A" : "B";
  state.duel = { answer, reason: `The better prediction changes gradually by ${plausibleChange}, while the weaker one rearranges too much at once.` };
  document.getElementById("duelPaperHint").textContent = "Paper clue: time-lapse figures train you to reject sudden random jumps.";
  drawScene(document.getElementById("duelStart"), base);
  drawScene(document.getElementById("duelA"), answer === "A" ? plausible : impossible, { label: "Prediction A" });
  drawScene(document.getElementById("duelB"), answer === "B" ? plausible : impossible, { label: "Prediction B" });
  document.getElementById("duelFeedback").textContent = "";
}

function setupBingo() {
  const kind = choice(["dense", "large", "coalesced", "drained", "collapsed"]);
  const presentByKind = {
    dense: ["High density", "Small bubbles", "Even sizes"],
    large: ["Low density", "Large bubbles", "Coalescence"],
    coalesced: ["Large bubbles", "Coalescence", "Irregular shapes"],
    drained: ["Drainage", "Irregular shapes", "Low density"],
    collapsed: ["Collapse patch", "Drainage", "Low density"]
  };
  state.bingo = { present: presentByKind[kind], marked: new Set() };
  drawScene(document.getElementById("bingoCanvas"), makeScene(kind));
  document.getElementById("bingoPaperHint").textContent = paperHints[kind];
  const boardTraits = [...new Set([...state.bingo.present, ...traits.sort(() => 0.5 - Math.random()).slice(0, 6)])].slice(0, 9).sort(() => 0.5 - Math.random());
  const board = document.getElementById("bingoBoard");
  board.innerHTML = "";
  boardTraits.forEach((trait, index) => {
    const button = document.createElement("button");
    button.textContent = trait;
    button.addEventListener("click", () => {
      if (state.bingo.present.includes(trait)) {
        button.classList.add("marked");
        state.bingo.marked.add(index);
        const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
        const won = wins.some((line) => line.every((cell) => state.bingo.marked.has(cell)));
        setFeedback("bingoFeedback", won ? "Bingo. You connected real visual clues." : "Good spot. Keep looking for a line.", true);
        logPractice("bingo", true, trait, won ? "completed a bingo line" : "spotted a present trait");
        updateScore(won ? 18 : 5);
      } else {
        setFeedback("bingoFeedback", "That trait is not a strong clue in this image. Check the cheat sheet and try another square.", false);
        logPractice("bingo", false, trait, "selected a trait that was not a strong clue");
      }
    });
    board.appendChild(button);
  });
  document.getElementById("bingoFeedback").textContent = "";
}

function setupJudge() {
  const actual = makeScene(choice(["stable", "coalesced", "drained", "collapsed"]));
  const plausible = Math.random() > 0.5;
  const predicted = plausible ? mutateScene(actual, choice(["bubbles grew", "drainage"])) : makeScene("shuffled");
  state.judge = {
    answer: plausible ? "plausible" : "not",
    reason: plausible ? "The prediction keeps the same general structure and changes gently." : "The prediction changes bubble positions, sizes, or collapse patches too suddenly."
  };
  document.getElementById("judgePaperHint").textContent = "Paper clue: compare frames like a time-lapse scientist - size, density, walls, drainage, and collapse should move in a believable order.";
  drawScene(document.getElementById("judgeActual"), actual);
  drawScene(document.getElementById("judgePredicted"), predicted);
  document.querySelectorAll("#judge input").forEach((input) => {
    input.checked = false;
  });
  document.getElementById("judgeFeedback").textContent = "";
}

function renderPaperMissions() {
  const grid = document.getElementById("paperMissionGrid");
  if (!grid) return;
  grid.innerHTML = "";
  const activeMissions = [...paperMissions].sort(() => 0.5 - Math.random()).slice(0, 8);
  activeMissions.forEach((mission) => {
    const card = document.createElement("article");
    card.className = `paper-mission ${state.paperMissions.has(mission.id) ? "locked" : ""}`;
    card.innerHTML = `
      <p class="eyebrow">${mission.title}</p>
      <h3>${mission.statement}</h3>
      <div class="button-row true-false-actions"></div>
      <p class="mission-status ${state.paperMissions.has(mission.id) ? "good" : ""}">${state.paperMissions.has(mission.id) ? "Mastered." : "Guess true or false."}</p>
    `;
    const buttons = card.querySelector(".true-false-actions");
    const status = card.querySelector(".mission-status");
    [
      { label: "True", value: true },
      { label: "False", value: false }
    ].forEach((option) => {
      const button = document.createElement("button");
      button.textContent = option.label;
      button.disabled = state.paperMissions.has(mission.id);
      button.addEventListener("click", () => {
        const ok = option.value === mission.answer;
        const rightAnswer = mission.answer ? "True" : "False";
        status.textContent = ok ? `Correct: ${rightAnswer}. ${mission.explain}` : `Not this time. The right answer is ${rightAnswer}. ${mission.explain}`;
        status.className = `mission-status ${ok ? "good" : "bad"}`;
        setFeedback("paperMissionFeedback", ok ? `${mission.title} mastered.` : "Review the short explanation, then keep going.", ok);
        logPractice("paper", ok, mission.title, ok ? rightAnswer : `chose ${option.label}; right answer ${rightAnswer}`);
        if (ok && !state.paperMissions.has(mission.id)) {
          state.paperMissions.add(mission.id);
          updateScore(8);
          buttons.querySelectorAll("button").forEach((item) => {
            item.disabled = true;
          });
        }
      });
      buttons.appendChild(button);
    });
    grid.appendChild(card);
  });
}

document.getElementById("newDetective").addEventListener("click", setupDetective);
document.getElementById("newStable").addEventListener("click", setupStable);
document.getElementById("newChange").addEventListener("click", setupChange);
document.getElementById("newDuel").addEventListener("click", setupDuel);
document.getElementById("newBingo").addEventListener("click", setupBingo);
document.getElementById("newJudge").addEventListener("click", setupJudge);
document.getElementById("resetPaperMissions").addEventListener("click", () => {
  state.paperMissions.clear();
  document.getElementById("paperMissionFeedback").textContent = "";
  renderPaperMissions();
});
document.getElementById("resetScore").addEventListener("click", resetSavedScore);
document.getElementById("playIntro").addEventListener("click", () => startIntro(true));
document.getElementById("skipIntro").addEventListener("click", closeIntro);
document.getElementById("replayIntro").addEventListener("click", startIntro);
document.querySelector('[data-module="training"]').addEventListener("click", () => { if (!state.introSeen) startIntro(); });
document.querySelector('#science a[href="#training"]').addEventListener("click", () => { if (!state.introSeen) startIntro(); });
document.getElementById("generateReport").addEventListener("click", refreshReport);
document.getElementById("copyReport").addEventListener("click", copyReport);
document.getElementById("downloadReport").addEventListener("click", downloadReport);
document.getElementById("clearPracticeLog").addEventListener("click", clearPracticeLog);
document.getElementById("supervisorNote").addEventListener("input", () => {
  document.getElementById("reportText").value = generateReportText();
});

document.querySelectorAll("[data-stable-answer]").forEach((button) => {
  button.addEventListener("click", () => {
    const ok = button.dataset.stableAnswer === state.stable;
    setFeedback("stableFeedback", ok ? "Correct. You judged the foam pattern, not just one bubble." : "Not this time. Stable means many separate bubbles with fewer collapse or drainage clues.", ok);
    logPractice("stable", ok, "stability classification", ok ? `classified ${state.stable}` : `chose ${button.dataset.stableAnswer}`);
    if (ok) updateScore(10);
  });
});

document.querySelectorAll("[data-duel-answer]").forEach((button) => {
  button.addEventListener("click", () => {
    const ok = button.dataset.duelAnswer === state.duel.answer;
    setFeedback("duelFeedback", ok ? `Correct. ${state.duel.reason}` : `Try again. ${state.duel.reason}`, ok);
    logPractice("duel", ok, "prediction plausibility", ok ? `picked prediction ${state.duel.answer}` : `picked prediction ${button.dataset.duelAnswer}`);
    if (ok) updateScore(15);
  });
});

document.querySelectorAll("[data-judge-answer]").forEach((button) => {
  button.addEventListener("click", () => {
    const checked = document.querySelectorAll("#judge input:checked").length;
    const ok = button.dataset.judgeAnswer === state.judge.answer;
    const checklistNote = checked >= 2 ? "Nice use of the checklist." : "Use at least two checklist clues next time.";
    setFeedback("judgeFeedback", ok ? `Good judge call. ${state.judge.reason} ${checklistNote}` : `Different call needed. ${state.judge.reason}`, ok);
    logPractice("judge", ok, "model judging", `${checked} checklist clues used; answer was ${state.judge.answer}`);
    if (ok) updateScore(20);
  });
});

loadScore();
loadPracticeLog();
loadIntroSeen();
setupDetective();
setupStable();
setupChange();
setupDuel();
setupBingo();
setupJudge();
renderPaperMissions();
