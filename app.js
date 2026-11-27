const STORAGE_KEY = "wordKeep.v1";

const seedWords = [
  { id: "seed-1", word: "ephemeral", meaning: "短い間だけ存在する", pronunciation: "/ɪˈfemərəl/", example: "The ephemeral beauty of cherry blossoms.", interval: 0, repetitions: 0, ease: 2.5, due: "" },
  { id: "seed-2", word: "resilient", meaning: "回復力のある", pronunciation: "/rɪˈzɪliənt/", example: "A resilient person adapts quickly.", interval: 0, repetitions: 0, ease: 2.5, due: "" },
  { id: "seed-3", word: "meticulous", meaning: "細心の注意を払う", pronunciation: "/məˈtɪkjələs/", example: "She kept meticulous records.", interval: 0, repetitions: 0, ease: 2.5, due: "" },
  { id: "seed-4", word: "serendipity", meaning: "偶然の幸運な発見", pronunciation: "/ˌserənˈdɪpəti/", example: "Finding the cafe was pure serendipity.", interval: 0, repetitions: 0, ease: 2.5, due: "" }
];

function todayKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function loadState() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) return JSON.parse(stored);
  return {
    words: seedWords,
    progress: {},
    history: {},
    theme: "light"
  };
}

let state = loadState();
let currentIndex = 0;

const $ = (id) => document.getElementById(id);

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function dueWords() {
  const today = todayKey();
  return state.words.filter((word) => !word.due || word.due <= today);
}

function renderLearn() {
  const due = dueWords();
  const word = due[currentIndex % Math.max(due.length, 1)];
  $("answerArea").hidden = true;
  $("ratingButtons").hidden = true;
  $("revealButton").hidden = false;

  if (!word) {
    $("wordText").textContent = "お疲れさま";
    $("pronunciationText").textContent = "今日の復習は完了です";
    $("wordLevel").textContent = "DONE";
    $("revealButton").hidden = true;
  } else {
    $("wordText").textContent = word.word;
    $("pronunciationText").textContent = word.pronunciation || "";
    $("meaningText").textContent = word.meaning;
    $("exampleText").textContent = word.example ? `“${word.example}”` : "";
    $("wordLevel").textContent = word.repetitions ? `復習 ${word.repetitions}` : "NEW";
  }
  renderOverview();
}

function renderOverview() {
  const today = todayKey();
  const learnedToday = state.progress[today] || 0;
  const percent = Math.min(100, Math.round((learnedToday / 20) * 100));
  $("progressValue").textContent = `${percent}%`;
  $("progressRing").style.setProperty("--progress", percent);
  $("dailyCount").textContent = learnedToday;
  $("goalFill").style.width = `${percent}%`;
  $("dueCount").textContent = dueWords().length;
  $("streakCount").textContent = calculateStreak();
  $("todayLabel").textContent = new Intl.DateTimeFormat("ja-JP", {
    month: "long",
    day: "numeric",
    weekday: "short"
  }).format(new Date());
}

function calculateStreak() {
  let streak = 0;
  let cursor = new Date();
  while ((state.progress[todayKey(cursor)] || 0) > 0) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

function scheduleWord(word, rating) {
  const today = new Date();
  if (rating === "again") {
    word.interval = 0;
    word.repetitions = 0;
  } else if (rating === "hard") {
    word.interval = Math.max(1, Math.round(word.interval * 1.2));
    word.repetitions += 1;
  } else {
    word.repetitions += 1;
    word.interval = word.repetitions === 1 ? 1 : word.repetitions === 2 ? 3 : Math.round(word.interval * word.ease);
  }
  word.due = todayKey(addDays(today, word.interval));
  state.progress[todayKey()] = (state.progress[todayKey()] || 0) + 1;
  state.history[todayKey()] = (state.history[todayKey()] || 0) + 1;
  save();
  currentIndex += 1;
  renderLearn();
  renderStats();
  renderWords();
}

function renderWords() {
  const query = $("searchInput").value.trim().toLowerCase();
  const words = state.words.filter((item) =>
    item.word.toLowerCase().includes(query) ||
    item.meaning.toLowerCase().includes(query)
  );
  $("wordList").innerHTML = words.map((item) => `
    <article class="word-row">
      <strong>${escapeHtml(item.word)}</strong>
      <span>${escapeHtml(item.meaning)}</span>
      <div class="row-actions">
        <button type="button" data-action="edit" data-id="${item.id}" aria-label="編集">✎</button>
        <button type="button" data-action="delete" data-id="${item.id}" aria-label="削除">×</button>
      </div>
    </article>
  `).join("") || `<p class="panel-label">該当する単語がありません</p>`;
}

function renderStats() {
  const mastered = state.words.filter((word) => word.repetitions >= 3).length;
  $("totalWords").textContent = state.words.length;
  $("masteredWords").textContent = mastered;
  const total = Object.values(state.history).reduce((sum, value) => sum + value, 0);
  $("accuracyValue").textContent = total ? "—" : "—";

  const dates = [];
  let weekTotal = 0;
  for (let offset = 6; offset >= 0; offset -= 1) {
    const date = addDays(new Date(), -offset);
    const key = todayKey(date);
    const count = state.history[key] || 0;
    weekTotal += count;
    dates.push({ key, count, label: new Intl.DateTimeFormat("ja-JP", { weekday: "narrow" }).format(date) });
  }
  $("weekTotal").textContent = `${weekTotal}語`;
  const max = Math.max(...dates.map((date) => date.count), 1);
  $("activityChart").innerHTML = dates.map((date) => `
    <div class="bar-wrap" title="${date.key}: ${date.count}語">
      <div class="bar" style="height:${Math.max(4, (date.count / max) * 130)}px"></div>
      <span>${date.label}</span>
    </div>
  `).join("");
}

function escapeHtml(value) {
  const element = document.createElement("span");
  element.textContent = value;
  return element.innerHTML;
}

function openWordDialog(word = null) {
  $("editId").value = word?.id || "";
  $("dialogTitle").textContent = word ? "単語を編集" : "単語を追加";
  $("wordInput").value = word?.word || "";
  $("meaningInput").value = word?.meaning || "";
  $("pronunciationInput").value = word?.pronunciation || "";
  $("exampleInput").value = word?.example || "";
  $("wordDialog").showModal();
  $("wordInput").focus();
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((item) => item.classList.remove("active"));
    document.querySelectorAll(".view").forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    $({ learn: "learnView", words: "wordsView", stats: "statsView" }[tab.dataset.view]).classList.add("active");
  });
});

$("revealButton").addEventListener("click", () => {
  $("answerArea").hidden = false;
  $("revealButton").hidden = true;
  $("ratingButtons").hidden = false;
});

$("ratingButtons").addEventListener("click", (event) => {
  const rating = event.target.dataset.rating;
  if (!rating) return;
  const due = dueWords();
  const word = due[currentIndex % Math.max(due.length, 1)];
  if (word) scheduleWord(word, rating);
});

$("soundButton").addEventListener("click", () => {
  const due = dueWords();
  const word = due[currentIndex % Math.max(due.length, 1)];
  if (!word || !("speechSynthesis" in window)) return;
  const utterance = new SpeechSynthesisUtterance(word.word);
  utterance.lang = "en-US";
  speechSynthesis.speak(utterance);
});

$("addButton").addEventListener("click", () => openWordDialog());
$("searchInput").addEventListener("input", renderWords);

$("wordForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const id = $("editId").value;
  const values = {
    word: $("wordInput").value.trim(),
    meaning: $("meaningInput").value.trim(),
    pronunciation: $("pronunciationInput").value.trim(),
    example: $("exampleInput").value.trim()
  };
  if (!values.word || !values.meaning) return;

  if (id) {
    const word = state.words.find((item) => item.id === id);
    Object.assign(word, values);
  } else {
    state.words.unshift({
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      ...values,
      interval: 0,
      repetitions: 0,
      ease: 2.5,
      due: ""
    });
  }
  save();
  $("wordDialog").close();
  renderWords();
  renderLearn();
  renderStats();
});

$("wordList").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const word = state.words.find((item) => item.id === button.dataset.id);
  if (button.dataset.action === "edit") openWordDialog(word);
  if (button.dataset.action === "delete" && confirm(`「${word.word}」を削除しますか？`)) {
    state.words = state.words.filter((item) => item.id !== word.id);
    save();
    renderWords();
    renderLearn();
    renderStats();
  }
});

$("themeButton").addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  state.theme = dark ? "dark" : "light";
  save();
});

if (state.theme === "dark") document.body.classList.add("dark");
renderWords();
renderLearn();
renderStats();
