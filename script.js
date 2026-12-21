
const question = document.getElementById("question");
const answer = document.getElementById("answer");
const showButton = document.getElementById("showAnswer");
const cardCount = document.getElementById("cardCount");

const questionInput = document.getElementById("questionInput");
const answerInput = document.getElementById("answerInput");

// Load saved flashcards
let cards = JSON.parse(localStorage.getItem("flashcards")) || [
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language."
    },
    {
        question: "What is CSS?",
        answer: "CSS is used to style web pages."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript makes web pages interactive."
    }
];

let currentCard = 0;

// Save flashcards
function saveCards() {
    localStorage.setItem("flashcards", JSON.stringify(cards));
}

// Display flashcard
function displayCard() {
    question.textContent = cards[currentCard].question;
    answer.textContent = cards[currentCard].answer;

    cardCount.textContent = `Card ${currentCard + 1} of ${cards.length}`;

    answer.classList.add("hidden");
    showButton.textContent = "Show Answer";
}

// Show or hide answer
showButton.addEventListener("click", function () {
    answer.classList.toggle("hidden");

    showButton.textContent = answer.classList.contains("hidden")
        ? "Show Answer"
        : "Hide Answer";
});

// Next button
document.getElementById("nextBtn").addEventListener("click", function () {
    if (currentCard < cards.length - 1) {
        currentCard++;
        displayCard();
    }
});

// Previous button
document.getElementById("previousBtn").addEventListener("click", function () {
    if (currentCard > 0) {
        currentCard--;
        displayCard();
    }
});

// Add flashcard
document.getElementById("addBtn").addEventListener("click", function () {
    const newQuestion = questionInput.value.trim();
    const newAnswer = answerInput.value.trim();

    if (newQuestion === "" || newAnswer === "") {
        alert("Please enter both question and answer.");
        return;
    }

    cards.push({
        question: newQuestion,
        answer: newAnswer
    });

    currentCard = cards.length - 1;
    saveCards();

    questionInput.value = "";
    answerInput.value = "";

    displayCard();
    alert("Flashcard added successfully!");
});

// Edit flashcard
document.getElementById("editBtn").addEventListener("click", function () {
    const updatedQuestion = questionInput.value.trim();
    const updatedAnswer = answerInput.value.trim();

    if (updatedQuestion === "" || updatedAnswer === "") {
        alert("Enter the updated question and answer.");
        return;
    }

    cards[currentCard].question = updatedQuestion;
    cards[currentCard].answer = updatedAnswer;

    saveCards();

    questionInput.value = "";
    answerInput.value = "";

    displayCard();
    alert("Flashcard updated successfully!");
});

// Delete flashcard
document.getElementById("deleteBtn").addEventListener("click", function () {
    if (cards.length === 1) {
        alert("At least one flashcard is required.");
        return;
    }

    const confirmDelete = confirm(
        "Are you sure you want to delete this flashcard?"
    );

    if (confirmDelete) {
        cards.splice(currentCard, 1);

        if (currentCard >= cards.length) {
            currentCard = cards.length - 1;
        }

        saveCards();
        displayCard();

        alert("Flashcard deleted successfully!");
    }
});

// Save default cards if storage is empty
if (localStorage.getItem("flashcards") === null) {
    saveCards();
}

// Display first card
displayCard();
