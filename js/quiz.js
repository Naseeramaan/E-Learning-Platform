const questions = [
    {
        question: "HTML stands for?",
        options: ["Hyper Text Markup Language", "HighText"],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "CSS is used for?",
        options: ["Styling", "Logic"],
        answer: "Styling"
    }
];

async function loadQuiz() {
    return new Promise(resolve => {
        setTimeout(() => resolve(questions), 1000);
    });
}

async function renderQuiz() {
    const container = document.getElementById("quiz-container");

    const data = await loadQuiz();

    container.innerHTML = "";

    data.forEach((q, i) => {
        let html = `<p>${q.question}</p>`;

        q.options.forEach(opt => {
            html += `<input type="radio" name="q${i}" value="${opt}">${opt}<br><br>`;
        });

        container.innerHTML += html;
    });

    document.querySelectorAll("input[type=radio]").forEach(el => {
        el.onchange = () => console.log("Selected");
    });
}

function getFeedback(score) {
    switch (true) {
        case score >= 80: return "Excellent 🎉";
        case score >= 50: return "Good 👍";
        default: return "Needs Improvement 📘";
    }
}

function submitQuiz() {
    let score = 0;

    for (let i = 0; i < questions.length; i++) {
        let ans = document.querySelector(`input[name=q${i}]:checked`);

        if (!ans) {
            alert("⚠ Please answer all questions!");
            return;
        }

        if (ans.value === questions[i].answer) score++;
    }

    let percent = (score / questions.length) * 100;
    let result = percent >= 50 ? "Pass" : "Fail";

    localStorage.setItem("score", percent);

    document.getElementById("result").innerHTML =
        `<div class="alert alert-info">
        Score: ${percent}% <br>
        Result: ${result} <br>
        Feedback: ${getFeedback(percent)}
    </div>`;
}

renderQuiz();