const courses = [
    { name: "HTML", progress: 70 },
    { name: "CSS", progress: 50 },
    { name: "JavaScript", progress: 20 }
];

function loadDashboard() {
    const table = document.getElementById("courseTable");
    const total = document.getElementById("totalCompleted");

    if (!table) return;

    let completed = JSON.parse(localStorage.getItem("completed")) || [];

    table.innerHTML = "";

    courses.forEach(c => {
        let progress = completed.includes(c.name) ? 100 : c.progress;

        table.innerHTML += `
        <tr>
        <td>${c.name}</td>
        <td><progress value="${progress}" max="100"></progress></td>
        </tr>`;
    });

    total.innerText = completed.length;
}

function loadCourses() {
    const container = document.getElementById("courseCards");
    if (!container) return;



    let completed = JSON.parse(localStorage.getItem("completed")) || [];

    container.innerHTML = "";

    courses.forEach(c => {
        let isDone = completed.includes(c.name);

        container.innerHTML += `
    <div class="col-md-4">
    <div class="card p-3 shadow">
    <h4>${c.name}</h4>

    <ol>
        <li>Basics</li>
        <li>Advanced</li>
    </ol>

    <button class="btn ${isDone ? 'btn-secondary' : 'btn-success'}"
        onclick="completeCourse('${c.name}')"
        ${isDone ? 'disabled' : ''}>
        ${isDone ? 'Completed ✔' : 'Complete'}
    </button>

    </div>
    </div>`;
    });
}

function completeCourse(course) {
    let completed = JSON.parse(localStorage.getItem("completed")) || [];

    if (!completed.includes(course)) {
        completed.push(course);
        localStorage.setItem("completed", JSON.stringify(completed));

        document.body.insertAdjacentHTML("beforeend",
            `<div class="toast align-items-center text-bg-success position-fixed bottom-0 end-0 m-3 show">
  <div class="d-flex">
    <div class="toast-body">
      ✅ Course Completed!
    </div>
  </div>
</div>`);

        setTimeout(() => location.reload(), 1000);
    }
}

window.onload = () => {
    loadDashboard();
    loadCourses();
};