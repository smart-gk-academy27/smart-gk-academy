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

const questionText = document.getElementById("questionText");
const answers = document.getElementById("answers");
const count = document.getElementById("questionCount");
const progress = document.getElementById("progressBar");
const feedback = document.getElementById("feedback");
const next = document.getElementById("nextBtn");
const result = document.getElementById("result");

function renderQuestion() {
  const item = questions[current];
  count.textContent = `प्रश्न ${current + 1} / 5`;
  progress.style.width = `${(current + 1) * 20}%`;
  questionText.textContent = item.q;
  answers.innerHTML = "";
  feedback.textContent = "";
  next.disabled = true;

  item.a.forEach((choice, index) => {
    const btn = document.createElement("button");
    btn.className = "answer";
    btn.textContent = choice;

    btn.onclick = () => {
      score += index === item.correct ? 1 : 0;
      feedback.textContent = index === item.correct
        ? "बिल्कुल सही! 🎉"
        : "सही उत्तर: " + item.a[item.correct];

      [...answers.children].forEach((b, i) => {
        b.disabled = true;
        if (i === item.correct) b.classList.add("correct");
        else if (i === index) b.classList.add("wrong");
      });

      next.disabled = false;
    };

    answers.appendChild(btn);
  });
}

next.onclick = () => {
  current++;

  if (current < questions.length) {
    renderQuestion();
  } else {
    questionText.textContent = "क्विज़ पूरा हुआ!";
    answers.innerHTML = "";
    feedback.textContent = "";
    result.textContent = `आपका स्कोर: ${score} / 5`;
    result.classList.remove("hidden");
    next.disabled = true;
  }
};

document.getElementById("restartBtn").onclick = () => {
  current = 0;
  score = 0;
  result.classList.add("hidden");
  renderQuestion();
};

renderQuestion();
