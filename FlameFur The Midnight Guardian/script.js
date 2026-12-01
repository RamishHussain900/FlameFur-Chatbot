/* ---------------------------------------------------------
   FIREFLIES BACKGROUND
--------------------------------------------------------- */
function createFireflies() {
  const container = document.getElementById("fireflies");
  for (let i = 0; i < 25; i++) {
    let f = document.createElement("div");
    f.classList.add("firefly");

    f.style.left = Math.random() * 100 + "vw";
    f.style.top = Math.random() * 100 + "vh";
    f.style.animationDuration = 6 + Math.random() * 8 + "s";

    container.appendChild(f);
  }
}
createFireflies();

/* ---------------------------------------------------------
   AUDIO & SETTINGS
--------------------------------------------------------- */
let soundOn = true;
const forestSound = document.getElementById("forestSound");
forestSound.volume = 0.4;

document.body.addEventListener("click", () => {
  if (soundOn && forestSound.paused) {
    forestSound.play().catch(()=>{});
  }
}, { once: true });


document.getElementById("toggleSound").onclick = () => {
  soundOn = !soundOn;
  if (soundOn) forestSound.play();
  else forestSound.pause();
};

/* ---------------------------------------------------------
   THEME TOGGLE
--------------------------------------------------------- */
document.getElementById("toggleTheme").onclick = () => {
  document.body.classList.toggle("ember-dawn");
};


/* ---------------------------------------------------------
   MASCOT ANIMATION TOGGLE
--------------------------------------------------------- */
document.getElementById("toggleMascot").onclick = () => {
  const mascot = document.querySelector(".mascot-face");

  // Toggle floating class
  if (mascot.classList.contains("floating")) {
    mascot.classList.remove("floating");
  } else {
    mascot.classList.add("floating");
  }
};


/* ---------------------------------------------------------
   SLIDE PANELS (LEFT & RIGHT)
--------------------------------------------------------- */
const leftPanel = document.getElementById("left-panel");
const rightPanel = document.getElementById("right-panel");

document.querySelector(".left-tab").onmouseover = () => {
  leftPanel.style.transform = "translateX(250px)";
};
leftPanel.onmouseleave = () => {
  leftPanel.style.transform = "translateX(0)";
};

document.querySelector(".right-tab").onmouseover = () => {
  rightPanel.style.transform = "translateX(-250px)";
};
rightPanel.onmouseleave = () => {
  rightPanel.style.transform = "translateX(0)";
};

/* ---------------------------------------------------------
   CHAT SYSTEM
--------------------------------------------------------- */
const chatbox = document.getElementById("chatbox");
function addMessage(sender, text) {
  chatbox.innerHTML +=
    `<p class="message"><span class="${sender}">${sender === "user" ? "You" : "FlameFur"}:</span> ${text}</p>`;
  chatbox.scrollTop = chatbox.scrollHeight;
}

let userName = null;

/* Greeting */
function initialGreeting() {
  addMessage("flamefur",
    "The forest senses you… a new soul walking softly.<br>Tell me, wanderer… what is your name?");
}
initialGreeting();

/* INPUT LISTENER */
document.getElementById("sendBtn").onclick = handleUserInput;

function handleUserInput() {
  const text = userInput.value.trim();
  if (!text) return;

  addMessage("user", text);

  /* If user hasn't given name yet */
  if (!userName) {
    userName = text.charAt(0).toUpperCase() + text.slice(1);
    addMessage("flamefur", `Welcome, ${userName}. The Ember Woods have been expecting you.`);
    userInput.value = "";
    return;
  }

  /* Process intents */
  const reply = processIntent(text.toLowerCase());
  addMessage("flamefur", reply);

  userInput.value = "";
}

/* ---------------------------------------------------------
   INTENTS SYSTEM (10 intents)
--------------------------------------------------------- */
function processIntent(text) {
  text = text.toLowerCase();

  // GREETINGS
  if (text.includes("hi") || text.includes("hello") || text.includes("hey")) {
    return "The wind greets you back… FlameFur is listening.";
  }

  // HOW ARE YOU
  if (text.includes("how are you")) {
    return "I am glowing warmly tonight… the Ember Woods feel peaceful.";
  }

  // WHAT CAN YOU DO
  if (text.includes("what can you do") || text.includes("help")) {
    return "I can share myths, facts, maps, gallery images, stories, quizzes… and guide you through the Ember Woods.";
  }

  // THANK YOU
  if (text.includes("thank")) {
    return "Your gratitude warms the forest. FlameFur bows softly.";
  }

  // BYE
  if (text.includes("bye")) {
    return "Farewell, wanderer. The forest light will follow you.";
  }

  // GENERAL QUESTIONS ABOUT RED PANDAS
  if (text.includes("tell me") || text.includes("about red panda") || text.includes("about red pandas")) {
    return "Red pandas are gentle, tree-loving creatures with reddish fur and soft striped tails. They are shy but full of spirit.";
  }

  // IN-BUILT INTENTS
  if (text.includes("learn")) return "Red pandas are gentle creatures of cool forests, living quietly among mossy trees.";
  if (text.includes("facts")) return "Fact: Red pandas are not actually pandas — they belong to their own unique family!";
  if (text.includes("myths")) return "Myth: Red pandas breathe fire. Not true — but their spirit glows like embers.";
  if (text.includes("actions")) return "You can help by spreading awareness, avoiding deforestation products, and supporting wildlife groups.";
  if (text.includes("pledge")) return "A pledge is a promise. Promise to protect the quiet lives of forest beings.";
  if (text.includes("adopt")) return "You can symbolically adopt a red panda through trusted wildlife foundations.";
  if (text.includes("gallery")) return "Opening gallery… enjoy their beauty.";
  if (text.includes("map")) return "Here is where red pandas live — in the Himalayas’ misty forests.";
  if (text.includes("campaign")) return "We’re running the Ember Forest Protection Campaign — every voice matters.";
  if (text.includes("about")) return "I am FlameFur, guardian spirit of the Ember Woods, guiding wanderers toward kindness.";

  // NONSENSE FILTER
  if (text.length < 2 || /[^a-zA-Z0-9 ?!]/.test(text)) {
    return "FlameFur tilts his head… I cannot sense meaning in those words.";
  }

  // FINAL SMART FALLBACK
  return "I’m listening… try asking about myths, facts, stories, or the world of red pandas.";
}

/* ---------------------------------------------------------
   BUTTON INTENTS (Top Glass Menu)
--------------------------------------------------------- */
document.querySelectorAll(".intent-btn").forEach(btn => {
  btn.onclick = () => {
    const intent = btn.dataset.intent;
    addMessage("flamefur", processIntent(intent));
    showSection(intent);
  };
});

/* Show the correct section */
function showSection(name) {
  document.querySelectorAll(".feature-section").forEach(sec => sec.classList.add("hidden"));
  if (document.getElementById(name)) {
    document.getElementById(name).classList.remove("hidden");
  }
}

/* ---------------------------------------------------------
   LEFT PANEL FEATURES
--------------------------------------------------------- */
document.querySelectorAll(".panel-btn").forEach(btn => {
  btn.onclick = () => {
    const panel = btn.dataset.panel;
    showSection(panel);
  };
});


/* ---------------------------------------------------------
   RIDDLE MINI-GAME (New Forest & Firefly Riddles)
--------------------------------------------------------- */
const riddles = [
  { r: "I glow softly in the night and dance above the grass. What am I?", ans: "firefly" },
  { r: "I am tall, green, and red pandas love to eat me. What am I?", ans: "bamboo" },
  { r: "I am the home of many creatures, quiet and full of secrets. What am I?", ans: "forest" },
  { r: "I look like fire but I do not burn. What am I?", ans: "ember light" },
  { r: "FlameFur wraps me around himself to sleep. What am I?", ans: "tail" },
  { r: "I stretch above the earth, filled with stars guiding wanderers. What am I?", ans: "night sky" },
];

let currentRiddle = 0;

function loadRiddle() {
  riddleText.textContent = riddles[currentRiddle].r;
  riddleResult.textContent = "";
  riddleInput.value = "";
}
loadRiddle();

submitRiddle.onclick = () => {
  const guess = riddleInput.value.trim().toLowerCase();
  if (guess === riddles[currentRiddle].ans) {
    riddleResult.textContent = "Correct! 🔥";
  } else {
    riddleResult.textContent = "Not quite… try again.";
  }
};

nextRiddle.onclick = () => {
  currentRiddle = (currentRiddle + 1) % riddles.length;
  loadRiddle();
};

/* ---------------------------------------------------------
   QUIZ SYSTEM (5 QUESTIONS + Champion Ending)
--------------------------------------------------------- */
const quizData = [
  { q: "What do red pandas mainly eat?", a: ["Bamboo", "Meat", "Insects"], correct: 0 },
  { q: "Where do red pandas live?", a: ["Desert", "Mountain forests", "Savanna"], correct: 1 },
  { q: "How big is a red panda?", a: ["Size of a dog", "Size of a cat", "Size of a bear"], correct: 1 },
  { q: "Are red pandas endangered?", a: ["Yes", "No"], correct: 0 },
  { q: "What color is a red panda’s fur?", a: ["Blue", "Reddish brown", "White"], correct: 1 },
];

let currentQuiz = 0;

function loadQuiz() {
  quizQuestion.textContent = quizData[currentQuiz].q;
  quizOptions.innerHTML = "";
  quizResult.textContent = "";

  quizData[currentQuiz].a.forEach((opt, idx) => {
    const b = document.createElement("button");
    b.textContent = opt;
    b.onclick = () => {
      if (idx === quizData[currentQuiz].correct) {
        quizResult.textContent = "Correct! 🧡";
      } else {
        quizResult.textContent = "Try again.";
      }
    };
    quizOptions.appendChild(b);
  });
}
loadQuiz();

nextQuestion.onclick = () => {
  currentQuiz++;

  if (currentQuiz >= quizData.length) {
    quizQuestion.textContent = "🎉 You finished all questions!";
    quizOptions.innerHTML = "";
    quizResult.textContent = "🔥 You're a Champion of the Ember Woods! 🔥";
    nextQuestion.style.display = "none"; // Hide button after finishing
    return;
  }

  loadQuiz();
};


/* ---------------------------------------------------------
   STORY MODE
--------------------------------------------------------- */
const storyChapters = [
  "In the heart of the Ember Woods, a tiny spark of light moved under the moon…",
  "FlameFur walked softly across glowing roots, guarding ancient secrets.",
  "One night, a strange sound echoed — a call for help deep in the forest.",
  "Following the sound, FlameFur discovered a lost animal caught in vines.",
  "Using his ember-like tail, he gently freed the creature, returning peace to the forest.",
];

let storyIndex = 0;

/* UPDATE PROGRESS BAR + CHAPTER NUMBER */
function updateStoryProgress() {
  const percent = ((storyIndex + 1) / storyChapters.length) * 100;
  document.getElementById("storyProgress").style.width = percent + "%";

  document.getElementById("chapterNumber").textContent =
    `Chapter ${storyIndex + 1} / ${storyChapters.length}`;
}

/* TYPEWRITER EFFECT */
function typeWriter(text, i = 0) {
  const storyText = document.getElementById("storyText");
  storyText.textContent = text.substring(0, i);

  if (i < text.length) {
    setTimeout(() => typeWriter(text, i + 1), 25);
  }
}

/* LOAD STORY */
function loadStory() {
  const storyText = document.getElementById("storyText");

  storyText.classList.remove("fade-in");
  void storyText.offsetWidth;
  storyText.classList.add("fade-in");

  updateStoryProgress();
  typeWriter(storyChapters[storyIndex]);
}

loadStory();

/* NEXT CHAPTER BUTTON */
document.getElementById("nextStory").onclick = () => {
  storyIndex++;

  if (storyIndex >= storyChapters.length) {
    document.getElementById("storyText").textContent =
      "✨ The Ember Woods fall silent… but your journey with FlameFur has only begun. ✨";

    document.getElementById("nextStory").style.display = "none";
    updateStoryProgress();
    return;
  }

  loadStory();
};
/* ---------------------------------------------------------
   LOCAL VIDEO PLAYER (MP4)
--------------------------------------------------------- */
const localVideo = document.getElementById("localVideo");

document.getElementById("playLocal").onclick = () => {
  localVideo.play();
};

document.getElementById("pauseLocal").onclick = () => {
  localVideo.pause();
};

// Stop video when switching to another section
const originalShowSection = showSection;

showSection = function (name) {
  originalShowSection(name);

  if (name !== "video") {
    localVideo.pause();
    localVideo.currentTime = 0;
  }
};

window.onload = () => {
  const loader = document.getElementById("loadingScreen");
  setTimeout(() => {
    loader.style.display = "none";
  }, 2500);
};


window.onload = () => {
  const loader = document.getElementById("loadingScreen");
  setTimeout(() => {
    loader.style.display = "none";
  }, 3000); // 3 seconds
};

/* ---------------------------------------------------------
   UPGRADED LOADING SCREEN LOGIC
--------------------------------------------------------- */

const loadingText = document.getElementById("loadingText");

let message = "🔥 Entering the Ember Woods...";
let index = 0;

function typeText() {
  if (index < message.length) {
    loadingText.textContent += message.charAt(index);
    index++;
    setTimeout(typeText, 70);
  }
}

window.onload = () => {
  typeText();

  // Optional: play forest sound during loading
  setTimeout(() => {
    try { forestSound.play(); } catch (e) {}
  }, 500);

  // Remove loading screen after fade animation ends
  setTimeout(() => {
    const scr = document.getElementById("loadingScreen");
    scr.style.display = "none";
  }, 5000);
};
