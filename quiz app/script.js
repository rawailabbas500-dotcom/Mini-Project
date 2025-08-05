const quizData = [
  {
    question: "What does DOM stand for in JavaScript?",
    options: ["Document Object Model", "Data Object Model", "Display Object Management", "Digital Ordinance Model"],
    answer: "Document Object Model"
  },
  {
    question: "Which method adds an element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: "push()"
  },
  {
    question: "Which symbol is used for single-line comments in JavaScript?",
    options: ["//", "/*", "#", "<!--"],
    answer: "//"
  },
  {
    question: "Which of the following is a JavaScript data type?",
    options: ["Float", "Character", "Boolean", "Decimal"],
    answer: "Boolean"
  },
  {
    question: "What keyword is used to declare a constant variable?",
    options: ["let", "const", "var", "define"],
    answer: "const"
  }
];

let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultBox = document.getElementById("result");

function showQuestion() {
  const current = quizData[currentQuestion];
  questionElement.textContent = current.question;
  optionsElement.innerHTML = "";

  current.options.forEach(option => {
    const btn = document.createElement("div");
    btn.classList.add("option");
    btn.textContent = option;
    btn.onclick = () => selectAnswer(btn, current.answer);
    optionsElement.appendChild(btn);
  });
}

function selectAnswer(selectedBtn, correctAnswer) {
  const options = document.querySelectorAll(".option");
  options.forEach(btn => btn.style.pointerEvents = "none");

  if (selectedBtn.textContent === correctAnswer) {
    selectedBtn.style.backgroundColor = "#a3e4a1"; // green
    score++;
  } else {
    selectedBtn.style.backgroundColor = "#f7a8a8"; // red
    options.forEach(btn => {
      if (btn.textContent === correctAnswer) {
        btn.style.backgroundColor = "#a3e4a1";
      }
    });
  }
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    showQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  document.getElementById("question-box").classList.add("hidden");
  resultBox.classList.remove("hidden");
  resultBox.innerHTML = `<h2>Quiz Finished!</h2><p>Your score is ${score} out of ${quizData.length}</p>`;
}

showQuestion();
4 