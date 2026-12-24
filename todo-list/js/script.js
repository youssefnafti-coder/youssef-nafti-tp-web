// 1. Select HTML elements


const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");
const tasksLeft = document.querySelector("#tasksLeft");


// 2. Load saved tasks

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// 3. Save tasks in localStorage

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// 4. Display tasks

function displayTasks() {

    taskList.textContent = "";

    let remainingTasks = 0;

    for (let i = 0; i < tasks.length; i++) {

        const li = document.createElement("li");
        li.classList.add("task-item");

        if (tasks[i].completed === true) {
            li.classList.add("completed");
        } else {
            remainingTasks++;
        }

        const taskText = document.createElement("span");
        taskText.classList.add("task-text");
        taskText.textContent = tasks[i].text;

        const actions = document.createElement("div");
        actions.classList.add("task-actions");

        // Complete button

        const completeButton = document.createElement("button");
        completeButton.type = "button";
        completeButton.classList.add("complete-button");

        if (tasks[i].completed === true) {
            completeButton.textContent = "Undo";
        } else {
            completeButton.textContent = "Complete";
        }

        completeButton.addEventListener("click", function () {

            tasks[i].completed = !tasks[i].completed;

            saveTasks();
            displayTasks();

        });


        // Delete button

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.classList.add("delete-button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function () {

            tasks.splice(i, 1);

            saveTasks();
            displayTasks();

        });


        // Add elements to the page

        actions.appendChild(completeButton);
        actions.appendChild(deleteButton);

        li.appendChild(taskText);
        li.appendChild(actions);

        taskList.appendChild(li);
    }


    // 5. Update remaining tasks counter

    tasksLeft.textContent = "Remaining tasks: " + remainingTasks;
}


// 6. Add a new task

taskForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        return;
    }

    const newTask = {
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    displayTasks();

    taskInput.value = "";

});


// 7. Display saved tasks when the page opens

displayTasks();
