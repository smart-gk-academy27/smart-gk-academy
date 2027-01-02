
const questions = [
  {
    q: "भारत की राजधानी क्या है?",
    a: ["मुंबई", "नई दिल्ली", "जयपुर", "लखनऊ"],
    correct: 1
  },
  {
    q: "भारत का राष्ट्रीय पशु कौन है?",
    a: ["हाथी", "शेर", "बाघ", "घोड़ा"],
    correct: 2
  },
  {
    q: "सौरमंडल का सबसे बड़ा ग्रह कौन है?",
    a: ["पृथ्वी", "मंगल", "बृहस्पति", "शुक्र"],
    correct: 2
  },
  {
    q: "भारत का संविधान कब लागू हुआ?",
    a: ["1947", "1950", "1949", "1952"],
    correct: 1
  },
  {
    q: "ताजमहल किस शहर में है?",
    a: ["दिल्ली", "आगरा", "भोपाल", "पटना"],
    correct: 1
  }
];

let current = 0;
let score = 0;
let answered = false;

const questionText = document.getElementById("questionText");
const answers = document.getElementById("answers");
const count = document.getElementById("questionCount");
const progress = document.getElementById("progressBar");
const feedback = document.getElementById("feedback");
const next = document.getElementById("nextBtn");
const result = document.getElementById("result");

// मोबाइल मेन्यू
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// साल अपने आप अपडेट होगा
const year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}

// प्रश्न दिखाना
function renderQuestion() {
  const item = questions[current];
  answered = false;

  count.textContent = `प्रश्न ${current + 1} / ${questions.length}`;
  progress.style.width = `${((current + 1) / questions.length) * 100}%`;

  questionText.textContent = item.q;
  answers.innerHTML = "";
  feedback.textContent = "";
  next.disabled = true;

  item.a.forEach((choice, index) => {
    const btn = document.createElement("button");
    btn.className = "answer";
    btn.textContent = choice;

    btn.addEventListener("click", () => {
      if (answered) return;
      answered = true;

      if (index === item.correct) {
        score++;
        feedback.textContent = "बिल्कुल सही! 🎉";
      } else {
        feedback.textContent =
          "गलत उत्तर! सही जवाब: " + item.a[item.correct];
      }

      [...answers.children].forEach((b, i) => {
        b.disabled = true;

        if (i === item.correct) {
          b.classList.add("correct");
        } else if (i === index) {
          b.classList.add("wrong");
        }
      });

      next.disabled = false;
    });

    answers.appendChild(btn);
  });
}

// अगला प्रश्न
next.addEventListener("click", () => {
  if (!answered) return;

  current++;

  if (current < questions.length) {
    renderQuestion();
  } else {
    questionText.textContent = "क्विज़ पूरा हुआ! 🎉";
    answers.innerHTML = "";
    feedback.textContent = "";

    count.textContent = "टेस्ट पूरा हुआ";
    progress.style.width = "100%";

    result.textContent =
      `आपका स्कोर: ${score} / ${questions.length}`;

    result.classList.remove("hidden");
    next.disabled = true;
  }
});

// दोबारा शुरू करें
document.getElementById("restartBtn").addEventListener("click", () => {
  current = 0;
  score = 0;
  answered = false;

  result.classList.add("hidden");
  renderQuestion();
});

// शुरुआत
renderQuestion();
