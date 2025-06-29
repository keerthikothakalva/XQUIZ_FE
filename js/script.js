
const link = document.createElement("link");
link.rel = "stylesheet";
link.href = "style.css";
document.head.appendChild(link);

// Quiz Data
const questions = [
  {
    text: "Which language is primarily used for web app development?",
    options: ["C#", "Python", "JavaScript", "Swift"],
    correct: 2
  },
  {
    text: "Which of the following is a relational database management system?",
    options: ["Oracle", "Scala", "Perl", "Java"],
    correct: 0
  },
  {
    text: "In which language is memory management provided by JVM?",
    options: ["Java", "C", "C++", "Python"],
    correct: 0
  },
  {
    text: "What does HTML stand for?",
    options: ["Hyperlink and Text Markup Language", "High Technology Modern Language", "Hyper Text Markup Language", "Home Tool Markup Language"],
    correct: 2
  },
  {
    text: "Which of the following is not a valid variable name in Python?",
    options: ["_myVar", "myVar2", "2myVar", "my_var"],
    correct: 2
  }
];

let currentQuestionIndex = 0;
let score = 0;

const questionElement = document.getElementById("question");
const answerList = document.getElementById("answer-list");
const submitButton = document.getElementById("submit");
const nextButton = document.getElementById("next");

renderQuestion();

// Handle Submit
submitButton.addEventListener("click", () => {
  const selected = document.querySelector('input[name="option"]:checked');
  if (!selected) {
    alert("Please select an answer!");
    return;
  }

  const selectedIndex = parseInt(selected.value);
  const correctIndex = questions[currentQuestionIndex].correct;

  const listItems = answerList.querySelectorAll("li");
  listItems[correctIndex].classList.add("correct");

  if (selectedIndex !== correctIndex) {
    listItems[selectedIndex].classList.add("wrong");
  } else {
    score++;
  }

  submitButton.style.display = "none";
  nextButton.style.display = "inline-block";
});

// Handle Next
nextButton.addEventListener("click", () => {
  currentQuestionIndex++;

  if (currentQuestionIndex >= questions.length) {
    alert(`Quiz finished! Your score is: ${score}/${questions.length}`);
    currentQuestionIndex = 0;
    score = 0;
  }

  renderQuestion();
  submitButton.style.display = "inline-block";
  nextButton.style.display = "none";
});

// Render Current Question
function renderQuestion() {
  const current = questions[currentQuestionIndex];
  questionElement.innerText = current.text;
  answerList.innerHTML = "";

  current.options.forEach((option, index) => {
    const li = document.createElement("li");

    const label = document.createElement("label");
    label.className = "option";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "option";
    radio.value = index;

    label.appendChild(radio);
    label.appendChild(document.createTextNode(" " + option));
    li.appendChild(label);
    answerList.appendChild(li);
  });
}