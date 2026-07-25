const questions = [

    {
        question: "When did we start dating?",
        answers: [
            "July 29th, 2025 at 7:28 PM",
            "July 30th, 2025 at 7:28 PM",
            "July 29th, 2025 at 8:00 PM",
            "July 28th, 2025 at 7:28 PM"
        ],
        correct: 0
    },

    {
        question: "Where did we first meet?",
        answers: [
            "AUBMUN",
            "School",
            "Instagram",
            "A café"
        ],
        correct: 0
    },

    {
        question: "Who said 'I love you' first?",
        answers: [
            "Me",
            "You",
            "We both did",
            "Nobody"
        ],
        correct: 1
    },

    {
        question: "What's our song?",
        answers: [
            "Evergreen Soldier",
            "Perfect",
            "Until I Found You",
            "A Thousand Years"
        ],
        correct: 0
    },

    {
        question: "What's my favourite nickname for you?",
        answers: [
            "Pat",
            "Princess",
            "Goober",
            "Pumpkin"
        ],
        correct: 0
    },

    {
        question: "What was the first musical we watched together?",
        answers: [
            "Hamilton",
            "Fantastic Mr.Fox",
            "the wind rises",
            "WallE"
        ],
        correct: 0
    },

    {
        question: "What food reminds us the most of each other?",
        answers: [
            "Honey Mustard Dipper",
            "Pizza",
            "Chicken Nuggets",
            "Ice Cream"
        ],
        correct: 0
    },

    {
        question: "What do I always tell you?",
        answers: [
            "I love you.",
            "I'm proud of you.",
            "I love you, and I'm so proud of you.",
            "Sleep well."
        ],
        correct: 2
    },

    {
        question: "How much do I love you? ❤️",
        answers: [
            "Infinity",
            "More than the stars",
            "As much as dinosaur you Gorgesaurus.",
            "A whole lot"
        ],
        correct: 2
    }

];

let currentQuestion = 0;

const question = document.getElementById("question");
const answers = document.getElementById("answers");

function loadQuestion() {

    question.textContent = questions[currentQuestion].question;

    answers.innerHTML = "";

    questions[currentQuestion].answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.textContent = answer;

        button.addEventListener("click", () => {

            if (index === questions[currentQuestion].correct) {

                currentQuestion++;

                if (currentQuestion < questions.length) {

                    loadQuestion();

                } else {

                  window.location.href = "final.html";

                }

            } else {

                alert("Nuh uh noob, try againnn");

            }

        });

        answers.appendChild(button);

    });

}

loadQuestion();
