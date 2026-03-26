const list = document.getElementById("completedList");
const score = document.getElementById("score");

function loadCompleted() {
    list.innerHTML = "";

    let data = JSON.parse(localStorage.getItem("completed")) || [];

    data.forEach((course, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
    <div class="d-flex justify-content-between align-items-center border rounded p-2 mb-2">
        <span>📘 ${course}</span>
        <button class="btn btn-outline-danger btn-sm" onclick="deleteCourse(${index})">
            🗑
        </button>
    </div>
`;

        list.appendChild(li);
    });
}

function deleteCourse(index) {
    let data = JSON.parse(localStorage.getItem("completed")) || [];

    data.splice(index, 1); // remove course

    localStorage.setItem("completed", JSON.stringify(data));

    loadCompleted(); // refresh UI
}

score.innerText = localStorage.getItem("score") || "Not Attempted";

loadCompleted();