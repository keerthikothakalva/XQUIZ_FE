const link = document.createElement("link");
link.rel = "stylesheet";
link.href = "style.css";
document.head.appendChild(link);
// Sample data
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
},
{
    text: "Which of the following is not an object-oriented programming language?",
    options: ["Java", "C#", "Scala", "C"],
    correct: 3
},
{
    text: "Which tool is used to ensure code quality in JavaScript?",
    options: ["JSLint", "TypeScript", "Babel", "Webpack"],
    correct: 0
},
{
    text: "In which data structure, elements are added at one end and removed from the other?",
    options: ["Array", "Stack", "Queue", "LinkedList"],
    correct: 2
},
{
    text: "What is the primary use of the Git command 'clone'?",
    options: ["To stage changes", "To copy a repository", "To switch to a different branch", "To list all the files in a repository"],
    correct: 1
},
{
    text: "What does API stand for in the context of programming?",
    options: ["Apple Pie Interface", "Application Programming Interface", "Advanced Peripheral Integration", "Application Process Integration"],
    correct: 1
}
];


submitButton.addEventListener("click", () => {
});

nextButton.addEventListener("click", () => {
});


let currentQuestionIndex = 0;
let score = 0;

const questionContainer = document.getElementById("questionContainer");
const optionsContainer = document.getElementById("optionsContainer");
const submitBtn = document.getElementById("submitBtn");
const nextBtn = document.getElementById("nextBtn");

// Initial render
renderQuestion();

// Submit button
submitBtn.addEventListener("click", () => {
  const selected = document.querySelector('input[name="option"]:checked');
  if (!selected) {
    alert("Please select an answer!");
    return;
  }

  const selectedIndex = parseInt(selected.value);
  const correctIndex = questions[currentQuestionIndex].correct;

  const labels = document.querySelectorAll(".option");
  labels[correctIndex].classList.add("correct");

  if (selectedIndex === correctIndex) {
    score++;
  }

  submitBtn.style.display = "none";
  nextBtn.style.display = "inline-block";
});

// Next button
nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;

  if (currentQuestionIndex >= questions.length) {
    alert(`Quiz finished! Your score is: ${score}/${questions.length}`);
    currentQuestionIndex = 0;
    score = 0;
  }

  renderQuestion();
  submitBtn.style.display = "inline-block";
  nextBtn.style.display = "none";
});

function renderQuestion() {
  const current = questions[currentQuestionIndex];
  questionContainer.innerText = current.text;

  optionsContainer.innerHTML = "";
  current.options.forEach((option, index) => {
    const label = document.createElement("label");
    label.className = "option";
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "option";
    radio.value = index;

    label.appendChild(radio);
    label.appendChild(document.createTextNode(" " + option));
    optionsContainer.appendChild(label);
  });
}