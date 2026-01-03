// const main = document.getElementById('main');
const addtext = document.getElementById('addtext');
const btn = document.getElementById('btn');
const list = document.getElementById('list');
const no_comp = document.getElementById('no_Comp');
const no_inComp = document.getElementById('no_inComp');

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
    list.innerHTML = "";
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.classList.add("task");
        const checkbox = document.createElement('input');
        checkbox.type = "checkbox";
        checkbox.classList.add("task-check");
        checkbox.checked = task.completed;
        const span = document.createElement('span');
        span.textContent = task.text;
        if (task.completed) {
            span.style.textDecoration = "line-through";
            span.style.color = "grey";
        }

        checkbox.addEventListener('change', () => {
            task.completed = checkbox.checked;
            localStorage.setItem("tasks", JSON.stringify(tasks));
            renderTasks();
        });

        const dltBtn = document.createElement('button');
        dltBtn.textContent = "Delete";
        dltBtn.classList.add("task-delete");
        dltBtn.addEventListener('click', () => {
            tasks.splice(index, 1);
            localStorage.setItem("tasks", JSON.stringify(tasks));
            renderTasks();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(dltBtn);
        list.appendChild(li);
    });
    updateCounters();
}
btn.addEventListener('click', (e) => {
    e.preventDefault();
    const taskText = addtext.value.trim();
    if (taskText === "") {
        return;
    }
    tasks.push({
        text: taskText,
        completed: false
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
    addtext.value = "";
    renderTasks();
})


function updateCounters() {
    const allTasks = list.querySelectorAll('li');
    let completed = 0;

    allTasks.forEach(task => {
        const checkbox = task.querySelector('input[type="checkbox"]');
        if (checkbox && checkbox.checked) {
            completed++;
        }
    });

    const total = allTasks.length;
    const incompleted = total - completed;

    no_comp.textContent = completed;
    no_inComp.textContent = incompleted;
}
