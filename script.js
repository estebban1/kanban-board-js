const taskInput =
    document.getElementById("taskInput");

const prioritySelect =
    document.getElementById("prioritySelect");

const addTaskBtn =
    document.getElementById("addTaskBtn");

const searchInput =
    document.getElementById("searchInput");

const todoCount =
    document.getElementById("todoCount");

const doingCount =
    document.getElementById("doingCount");

const doneCount =
    document.getElementById("doneCount");

const todoContainer =
    document.getElementById("todoContainer");

const doingContainer =
    document.getElementById("doingContainer");

const doneContainer =
    document.getElementById("doneContainer");

let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function addTask() {
    const title =
        taskInput.value;

    if (title === "") return;

    const priority =
        prioritySelect.value;

    const task = {
        id: Date.now(),
        title: title,
        status: "todo",
        priority: priority
    };

    tasks.push(task);

    saveTasks();

    taskInput.value = "";

    renderTasks();
}

function renderTasks() {
    todoContainer.innerHTML = "";
    doingContainer.innerHTML = "";
    doneContainer.innerHTML = "";

    let todoTotal = 0;
    let doingTotal = 0;
    let doneTotal = 0;

    const searchTerm =
        searchInput.value.toLowerCase();

    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].status === "todo") {
        todoTotal++;
    } else if (tasks[i].status === "doing") {
        doingTotal++;
    } else if (tasks[i].status === "done") {
        doneTotal++;
    }

        if (
            !tasks[i].title
                .toLowerCase()
                .includes(searchTerm)
        ) {
            continue;
        }
        const taskCard =
            document.createElement("div");

        taskCard.classList.add("task-card");

        const taskTitle =
            document.createElement("h3");

        taskTitle.textContent =
            tasks[i].title;

        const taskPriority =
            document.createElement("p");

        taskPriority.textContent =
            "Priority: " + tasks[i].priority;

        const taskStatus =
            document.createElement("p");

        taskStatus.textContent =
            "Status: " + tasks[i].status;

        const editBtn =
            document.createElement("button");

        editBtn.textContent =
            "Edit";

        editBtn.addEventListener("click", function () {
            const newTitle =
                prompt(
                    "Enter new task title",
                    tasks[i].title
                );

            if (newTitle === null || newTitle === "") {
                return;
            }

            tasks[i].title = newTitle;

            saveTasks();

            renderTasks();
        });

        const deleteBtn =
            document.createElement("button");

        deleteBtn.textContent =
            "Delete";

        deleteBtn.addEventListener("click", function () {
            tasks.splice(i, 1);

            saveTasks();

            renderTasks();
        });

        const moveRightBtn =
            document.createElement("button");

        moveRightBtn.textContent =
            "->";

        moveRightBtn.addEventListener("click", function () {

            if (tasks[i].status === "todo") {
                tasks[i].status = "doing";
            }
            else if (tasks[i].status === "doing") {
                tasks[i].status = "done";
            }

            saveTasks();

            renderTasks();
        });

        const moveLeftBtn =
            document.createElement("button");

        moveLeftBtn.textContent =
            "<-";

        moveLeftBtn.addEventListener("click", function () {

            if (tasks[i].status === "done") {
                tasks[i].status = "doing";
            }
            else if (tasks[i].status === "doing") {
                tasks[i].status = "todo";
            }

            saveTasks();

            renderTasks();
        });

        taskCard.appendChild(taskTitle);
        taskCard.appendChild(taskPriority);
        taskCard.appendChild(taskStatus);
        taskCard.appendChild(editBtn);
        taskCard.appendChild(deleteBtn);
        taskCard.appendChild(moveRightBtn);
        taskCard.appendChild(moveLeftBtn);

        if (tasks[i].status === "todo") {
            todoContainer.appendChild(taskCard);
        } else if (tasks[i].status === "doing") {
            doingContainer.appendChild(taskCard);
        } else if (tasks[i].status === "done") {
            doneContainer.appendChild(taskCard);
        }

    }
    todoCount.textContent =
        "Todo: " + todoTotal;

    doingCount.textContent =
        "Doing: " + doingTotal;

    doneCount.textContent =
        "Done: " + doneTotal;
}


renderTasks();


addTaskBtn.addEventListener("click", addTask);
searchInput.addEventListener("input", renderTasks);