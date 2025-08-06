// Simple Chatbot
function sendMessage() {
    let input = document.getElementById("user-input").value.trim();
    let chatBox = document.getElementById("chat-box");

    if (input === "") return;

    chatBox.innerHTML += `<p><strong>You:</strong> ${input}</p>`;

    let response = "";

    if (input.toLowerCase().includes("hello")) {
        response = "Hi! How can I help you with your health today?";
    } else if (input.toLowerCase().includes("stress")) {
        response = "Remember to take short breaks and practice deep breathing.";
    } else if (input.toLowerCase().includes("exercise")) {
        response = "Regular exercise keeps your body and mind fit!";
    } else {
        response = "I'm here to help with student health. Can you be more specific?";
    }

    chatBox.innerHTML += `<p><strong>Bot:</strong> ${response}</p>`;
    document.getElementById("user-input").value = "";
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Quiz Questions (15)
const quizData = [
    { question: "How many hours of sleep should a student get?", options: ["4-5", "7-9", "10-12"], answer: "7-9" },
    { question: "Which vitamin is gained from sunlight?", options: ["Vitamin C", "Vitamin D", "Vitamin B12"], answer: "Vitamin D" },
    { question: "What is a healthy resting heart rate for most adults?", options: ["60-100 bpm", "40-50 bpm", "110-130 bpm"], answer: "60-100 bpm" },
    { question: "Which of these is best for reducing stress?", options: ["Deep breathing", "Skipping meals", "Drinking energy drinks"], answer: "Deep breathing" },
    { question: "How much water should an average person drink daily?", options: ["1-2 cups", "2-3 liters", "6-7 liters"], answer: "2-3 liters" },
    { question: "What does BMI stand for?", options: ["Body Mass Index", "Basic Metabolism Indicator", "Blood Measure Index"], answer: "Body Mass Index" },
    { question: "Which activity improves both physical and mental health?", options: ["Walking", "Staying up late", "Overeating"], answer: "Walking" },
    { question: "Which nutrient is important for strong bones?", options: ["Calcium", "Iron", "Potassium"], answer: "Calcium" },
    { question: "Which of these is a sign of depression?", options: ["Persistent sadness", "Happiness all the time", "Eating regularly"], answer: "Persistent sadness" },
    { question: "Which exercise is best for heart health?", options: ["Cardio exercises", "Watching TV", "Sleeping all day"], answer: "Cardio exercises" },
    { question: "How often should students take short study breaks?", options: ["Every 25-30 minutes", "Every 3 hours", "Once a day"], answer: "Every 25-30 minutes" },
    { question: "What is a good way to improve sleep quality?", options: ["Avoid screens before bed", "Drink coffee late at night", "Sleep at random times"], answer: "Avoid screens before bed" },
    { question: "Which mineral helps prevent anemia?", options: ["Iron", "Calcium", "Zinc"], answer: "Iron" },
    { question: "What type of food is best for long-term energy?", options: ["Whole grains", "Sugary snacks", "Fried food"], answer: "Whole grains" },
    { question: "Which is a good stress management activity?", options: ["Meditation", "Skipping breakfast", "Arguing with friends"], answer: "Meditation" }
];

// Load quiz questions
function loadQuiz() {
    let quizContainer = document.getElementById("quiz-container");
    quizContainer.innerHTML = "";
    quizData.forEach((q, index) => {
        quizContainer.innerHTML += `
            <p>${index + 1}. ${q.question}</p>
            ${q.options.map(opt => 
                `<label><input type="radio" name="q${index}" value="${opt}"> ${opt}</label><br>`
            ).join("")}
        `;
    });
}

// Submit quiz
function submitQuiz() {
    let score = 0;
    quizData.forEach((q, index) => {
        let selected = document.querySelector(`input[name="q${index}"]:checked`);
        if (selected && selected.value === q.answer) {
            score++;
        }
    });
    document.getElementById("quiz-result").innerText = `You scored ${score} / ${quizData.length}`;
}

loadQuiz();
