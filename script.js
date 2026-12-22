// Mobile navigation toggle
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Interactive Safety Quiz
const quizData = [
  {
    question: "You are at a busy shopping mall and realize you can't see your parent. What should you do first?",
    options: [
      "Run around every aisle looking for them",
      "Freeze, stay put, and look for a store worker or security guard",
      "Go outside to the parking lot to check the car"
    ],
    correctIndex: 1,
    explanation: "Great job! Staying put and asking a store worker with a name tag or security guard is the safest choice."
  },
  {
    question: "Someone you don't know offers you candy and asks you to help find their lost puppy. What should you do?",
    options: [
      "Say 'NO!' loudly, step back, and go straight to your trusted adult",
      "Go with them quickly so you can help the puppy",
      "Take the candy and say thank you"
    ],
    correctIndex: 0,
    explanation: "Awesome! Safe adults never ask kids for help or offer gifts without your parent's permission."
  },
  {
    question: "A family friend says they came to pick you up, but they don't know your family's secret code word. What do you do?",
    options: [
      "Go with them anyway because you've seen them before",
      "Don't go with them—tell a trusted teacher, worker, or call your parent",
      "Ask them to guess the code word three times"
    ],
    correctIndex: 1,
    explanation: "Spot on! Never go with anyone who doesn't know your family's secret code word."
  },
  {
    question: "You and your parent are crossing a busy parking lot. What is the safest way to cross?",
    options: [
      "Run ahead so you get to the store faster",
      "Hold your parent's hand, stop, and look both ways for cars",
      "Look at your shoes while walking"
    ],
    correctIndex: 1,
    explanation: "Way to go! Holding an adult's hand and looking both ways keeps you safe around moving cars."
  }
];

let currentQuestion = 0;
let score = 0;

const questionCounter = document.getElementById("questionCounter");
const scoreDisplay = document.getElementById("scoreDisplay");
const quizQuestion = document.getElementById("quizQuestion");
const quizOptions = document.getElementById("quizOptions");
const quizFeedback = document.getElementById("quizFeedback");
const nextBtn = document.getElementById("nextBtn");

function renderQuestion() {
  const item = quizData[currentQuestion];
  questionCounter.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
  scoreDisplay.textContent = `Score: ${score}`;
  quizQuestion.textContent = item.question;
  quizOptions.innerHTML = "";
  quizFeedback.hidden = true;
  nextBtn.hidden = true;

  item.options.forEach((optionText, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option";
    btn.textContent = optionText;
    btn.addEventListener("click", () => handleAnswer(index, btn));
    quizOptions.appendChild(btn);
  });
}

function handleAnswer(selectedIndex, selectedBtn) {
  const item = quizData[currentQuestion];
  const allButtons = quizOptions.querySelectorAll(".quiz-option");
  allButtons.forEach((btn) => (btn.disabled = true));

  if (selectedIndex === item.correctIndex) {
    selectedBtn.classList.add("correct");
    score += 1;
    scoreDisplay.textContent = `Score: ${score}`;
    quizFeedback.className = "quiz-feedback good";
    quizFeedback.textContent = item.explanation;
  } else {
    selectedBtn.classList.add("wrong");
    allButtons[item.correctIndex].classList.add("correct");
    quizFeedback.className = "quiz-feedback try-again";
    quizFeedback.textContent = `Not quite! ${item.explanation}`;
  }

  quizFeedback.hidden = false;
  nextBtn.hidden = false;
  nextBtn.textContent = currentQuestion < quizData.length - 1 ? "Next Question" : "See Final Score";
}

if (nextBtn) {
  nextBtn.addEventListener("click", () => {
    if (currentQuestion === -1) {
      score = 0;
    }
    currentQuestion += 1;
    if (currentQuestion < quizData.length) {
      renderQuestion();
    } else {
      quizQuestion.textContent = `Quiz Complete! You scored ${score} out of ${quizData.length}! 🎉`;
      quizOptions.innerHTML = "";
      quizFeedback.className = "quiz-feedback good";
      quizFeedback.textContent =
        score === quizData.length
          ? "You are a Safety Superstar! Remember to practice these rules every time you go out."
          : "Nice effort! Review the 6 Super Safety Rules above and try again anytime.";
      quizFeedback.hidden = false;
      nextBtn.textContent = "Play Again";
      currentQuestion = -1;
    }
  });

  renderQuestion();
}

// Pocket Safety Card Live Preview & Print
const cardInputs = [
  { inputId: "childName", previewId: "previewChild", fallback: "Sam" },
  { inputId: "parentName", previewId: "previewParent", fallback: "Mom (Priya)" },
  { inputId: "parentPhone", previewId: "previewPhone", fallback: "555-0199" },
  { inputId: "codeWord", previewId: "previewCode", fallback: "Blue Pineapple" }
];

cardInputs.forEach(({ inputId, previewId, fallback }) => {
  const inputEl = document.getElementById(inputId);
  const previewEl = document.getElementById(previewId);
  if (inputEl && previewEl) {
    inputEl.addEventListener("input", () => {
      previewEl.textContent = inputEl.value.trim() || fallback;
    });
  }
});

const printCardBtn = document.getElementById("printCardBtn");
if (printCardBtn) {
  printCardBtn.addEventListener("click", () => {
    window.print();
  });
}
