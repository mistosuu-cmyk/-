const STORAGE_KEY = "wordKeep.v1";

const foundationalWords = [
  ["hello", "こんにちは", "/həˈloʊ/", "Hello, how are you?", "hello"],
  ["goodbye", "さようなら", "/ˌgʊdˈbaɪ/", "We said goodbye at the station.", "goodbye"],
  ["yes", "はい", "/jes/", "Yes, I understand.", "yes"],
  ["no", "いいえ", "/noʊ/", "No, thank you.", "no"],
  ["please", "お願いします", "/pliːz/", "Please help me.", "please"],
  ["thank", "感謝する", "/θæŋk/", "I thank you for your help.", "thank"],
  ["friend", "友達", "/frend/", "She is my friend.", "friend"],
  ["family", "家族", "/ˈfæməli/", "My family lives nearby.", "family"],
  ["house", "家", "/haʊs/", "Our house has a garden.", "house"],
  ["home", "家・自宅", "/hoʊm/", "I am going home.", "home"],
  ["school", "学校", "/skuːl/", "The children go to school.", "school"],
  ["water", "水", "/ˈwɔːtər/", "Please drink some water.", "water"],
  ["food", "食べ物", "/fuːd/", "This food tastes good.", "food"],
  ["book", "本", "/bʊk/", "I read a book every night.", "book"],
  ["time", "時間", "/taɪm/", "What time is it?", "time"],
  ["day", "日", "/deɪ/", "It was a sunny day.", "day"],
  ["night", "夜", "/naɪt/", "The stars appear at night.", "night"],
  ["year", "年", "/jɪr/", "This year went quickly.", "year"],
  ["people", "人々", "/ˈpiːpəl/", "Many people visited the park.", "people"],
  ["person", "人", "/ˈpɜːrsən/", "One person is waiting outside.", "person"],
  ["woman", "女性", "/ˈwʊmən/", "The woman is my teacher.", "woman"],
  ["man", "男性", "/mæn/", "The man smiled.", "man"],
  ["child", "子供", "/tʃaɪld/", "The child is reading.", "child"],
  ["mother", "母", "/ˈmʌðər/", "My mother makes dinner.", "mother"],
  ["father", "父", "/ˈfɑːðər/", "His father works in Tokyo.", "father"],
  ["boy", "男の子", "/bɔɪ/", "The boy plays soccer.", "boy"],
  ["girl", "女の子", "/gɜːrl/", "The girl has a red bag.", "girl"],
  ["name", "名前", "/neɪm/", "What is your name?", "name"],
  ["good", "良い", "/gʊd/", "It is a good idea.", "good"],
  ["bad", "悪い", "/bæd/", "The weather is bad.", "bad"],
  ["big", "大きい", "/bɪg/", "They live in a big house.", "big"],
  ["small", "小さい", "/smɔːl/", "There is a small cafe nearby.", "small"],
  ["new", "新しい", "/nuː/", "She bought a new car.", "new"],
  ["old", "古い・年上の", "/oʊld/", "This is an old building.", "old"],
  ["hot", "暑い・熱い", "/hɑːt/", "The soup is hot.", "hot"],
  ["cold", "寒い・冷たい", "/koʊld/", "The water is cold.", "cold"],
  ["happy", "幸せな", "/ˈhæpi/", "They are happy together.", "happy"],
  ["sad", "悲しい", "/sæd/", "The sad movie made me cry.", "sad"],
  ["easy", "簡単な", "/ˈiːzi/", "This exercise is easy.", "easy"],
  ["difficult", "難しい", "/ˈdɪfɪkəlt/", "The question is difficult.", "difficult"],
  ["look", "見る", "/lʊk/", "Look at this picture.", "look"],
  ["see", "見る・理解する", "/siː/", "I can see the mountains.", "see"],
  ["say", "言う", "/seɪ/", "She said my name.", "say"],
  ["go", "行く", "/goʊ/", "They go to work by train.", "go"],
  ["come", "来る", "/kʌm/", "Please come here.", "come"],
  ["have", "持っている", "/hæv/", "I have two brothers.", "have"],
  ["make", "作る", "/meɪk/", "We make bread at home.", "make"],
  ["take", "取る・連れて行く", "/teɪk/", "Take the bus to the park.", "take"],
  ["give", "与える", "/gɪv/", "Please give me the book.", "give"],
  ["know", "知っている", "/noʊ/", "I know her name.", "know"],
  ["think", "考える", "/θɪŋk/", "I think about it often.", "think"],
  ["want", "欲しい・～したい", "/wɑːnt/", "I want a cup of tea.", "want"],
  ["need", "必要とする", "/niːd/", "We need some help.", "need"],
  ["eat", "食べる", "/iːt/", "We eat dinner at seven.", "eat"],
  ["drink", "飲む", "/drɪŋk/", "Please drink slowly.", "drink"],
  ["sleep", "眠る", "/sliːp/", "The baby sleeps well.", "sleep"],
  ["work", "働く・仕事", "/wɜːrk/", "I work in Osaka.", "work"],
  ["play", "遊ぶ・演じる", "/pleɪ/", "The children play outside.", "play"],
  ["read", "読む", "/riːd/", "He reads every morning.", "read"],
  ["write", "書く", "/raɪt/", "Write your name here.", "write"],
  ["speak", "話す", "/spiːk/", "She speaks English.", "speak"],
  ["listen", "聞く", "/ˈlɪsən/", "Listen carefully.", "listen"],
  ["run", "走る", "/rʌn/", "The dog runs fast.", "run"],
  ["walk", "歩く", "/wɔːk/", "We walk to the station.", "walk"],
  ["open", "開ける", "/ˈoʊpən/", "Open the window.", "open"],
  ["close", "閉める", "/kloʊz/", "Please close the door.", "close"],
  ["red", "赤", "/red/", "She is wearing a red shirt.", "red"],
  ["blue", "青", "/bluː/", "The sky is blue.", "blue"],
  ["green", "緑", "/griːn/", "Green is my favorite color.", "green"],
  ["black", "黒", "/blæk/", "He bought a black coat.", "black"],
  ["white", "白", "/waɪt/", "The wall is white.", "white"],
  ["one", "1", "/wʌn/", "I have one sister.", "one"],
  ["two", "2", "/tuː/", "We need two tickets.", "two"],
  ["three", "3", "/θriː/", "There are three chairs.", "three"],
  ["morning", "朝", "/ˈmɔːrnɪŋ/", "I exercise in the morning.", "morning"],
  ["afternoon", "午後", "/ˌæftərˈnuːn/", "Meet me in the afternoon.", "afternoon"],
  ["today", "今日", "/təˈdeɪ/", "Today is Monday.", "today"],
  ["tomorrow", "明日", "/təˈmɑːroʊ/", "We will leave tomorrow.", "tomorrow"],
  ["yesterday", "昨日", "/ˈjestərdeɪ/", "It rained yesterday.", "yesterday"],
  ["here", "ここで・ここへ", "/hɪr/", "Sit here, please.", "here"],
  ["there", "そこ・あそこ", "/ðer/", "The station is there.", "there"],
  ["where", "どこ", "/wer/", "Where is the hotel?", "where"],
  ["what", "何", "/wʌt/", "What is this?", "what"],
  ["when", "いつ", "/wen/", "When does the train leave?", "when"],
  ["why", "なぜ", "/waɪ/", "Why are you late?", "why"],
  ["who", "誰", "/huː/", "Who called me?", "who"],
  ["how", "どのように", "/haʊ/", "How does this work?", "how"],
  ["car", "車", "/kɑːr/", "He drives a small car.", "car"],
  ["train", "列車", "/treɪn/", "The train arrives at 8.", "train"],
  ["bus", "バス", "/bʌs/", "I take the bus to work.", "bus"],
  ["station", "駅", "/ˈsteɪʃən/", "The station is near here.", "station"],
  ["store", "店", "/stɔːr/", "The store closes at 10.", "store"],
  ["city", "都市", "/ˈsɪti/", "Tokyo is a large city.", "city"],
  ["country", "国・田舎", "/ˈkʌntri/", "Japan is a beautiful country.", "country"],
  ["money", "お金", "/ˈmʌni/", "I have no money.", "money"],
  ["phone", "電話", "/foʊn/", "Please answer the phone.", "phone"],
  ["computer", "コンピューター", "/kəmˈpjuːtər/", "My computer is slow.", "computer"]
];

const seedWords = foundationalWords.map(([word, meaning, pronunciation, example, id], index) => ({
  id: `foundation-${id || index}`,
  word,
  meaning,
  pronunciation,
  example,
  interval: 0,
  repetitions: 0,
  ease: 2.5,
  due: ""
}));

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
  if (stored) {
    const parsed = JSON.parse(stored);
    const existingIds = new Set(parsed.words.map((word) => word.id));
    const missingSeedWords = seedWords.filter((word) => !existingIds.has(word.id));
    parsed.words = [...missingSeedWords, ...parsed.words];
    parsed.progress ||= {};
    parsed.history ||= {};
    return parsed;
  }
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
  const percent = learnedToday > 0 ? 100 : 0;
  $("progressValue").textContent = `${learnedToday}語`;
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
