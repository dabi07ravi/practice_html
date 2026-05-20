const quizData = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "Hyperlinks and Text Markup Language",
      "Hyper Transfer Markup Language"
    ],
    correct: 0
  },
  {
    question: "Which CSS property is used for layout in one dimension?",
    options: [
      "Grid",
      "Flexbox",
      "Position",
      "Float"
    ],
    correct: 1
  },
  {
    question: "Which HTML tag is used for inserting JavaScript?",
    options: [
      "<javascript>",
      "<script>",
      "<js>",
      "<code>"
    ],
    correct: 1
  },
  {
    question: "Which method is used to select an element by ID in JavaScript?",
    options: [
      "querySelectorAll()",
      "getElementById()",
      "getElementsByClassName()",
      "innerHTML()"
    ],
    correct: 1
  },
  {
    question: "Which CSS property changes text color?",
    options: [
      "background-color",
      "font-style",
      "color",
      "text-align"
    ],
    correct: 2
  }
];


// javascript initialization

const question = document.getElementById("question");
// question.innerText = quizData[0].question;
const option_1 = document.getElementById("option_1");
// option_1.innerText = quizData[0].options[0]
const option_2 = document.getElementById("option_2");
// option_2.innerText = quizData[0].options[0]

const option_3 = document.getElementById("option_3");
// option_3.innerText = quizData[0].options[0]

const option_4 = document.getElementById("option_4");
// option_4.innerText = quizData[0].options[0]


const radio_1 = document.getElementById("radio_1");
const radio_2 = document.getElementById("radio_2");

const radio_3 = document.getElementById("radio_3");

const radio_4 = document.getElementById("radio_4");





const button = document.getElementById("submitBtn");


let currentQuestion = 0;
let score = 0


function loadQuestion() {

    question.innerText = quizData[currentQuestion].question;

    option_1.innerText = quizData[currentQuestion].options[0];

    option_2.innerText = quizData[currentQuestion].options[1];

    option_3.innerText = quizData[currentQuestion].options[2];

    option_4.innerText = quizData[currentQuestion].options[3];

    radio_1.checked = false;
    radio_2.checked = false;
    radio_3.checked = false;
    radio_4.checked = false;
}

loadQuestion()


button.addEventListener("click", function (event) {
    



    event.preventDefault();

      const selectedAnswer = document.querySelector(
        'input[name="ans"]:checked'
    );

    
    // CHECK ANSWER
    if(selectedAnswer){

        if(Number(selectedAnswer.value) === quizData[currentQuestion].correct){

            score++;

        }

    }


    currentQuestion++;

    if(currentQuestion < quizData.length){

        loadQuestion();

    } else {

        question.innerText = `Quiz Finished and score: ${score}`;

        document.querySelector(".form").style.display = "none";
    }

});

