// My Daily Tasks - JavaScript

// Sample Tasks
let tasks = [
    {
        id: 1,
        title: "Complete HTML Assignment",
        date: "2026-12-29",
        priority: "High",
        completed: false
    },
    {
        id: 2,
        title: "Study Computer Science",
        date: "2026-12-30",
        priority: "Medium",
        completed: false
    },
    {
        id: 3,
        title: "Prepare Presentation",
        date: "2026-12-31",
        priority: "Low",
        completed: false
    },
    {
        id: 4,
        title: "Complete Database Work",
        date: "2026-12-27",
        priority: "High",
        completed: true
    },
    {
        id: 5,
        title: "Read Automata Notes",
        date: "2027-01-02",
        priority: "Medium",
        completed: false
    }
];

let currentFilter = "all";

// HTML Elements
const form = document.getElementById("taskForm");
const titleInput = document.getElementById("taskTitle");
const dateInput = document.getElementById("taskDate");
const priorityInput = document.getElementById("taskPriority");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");

// Add New Task
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = titleInput.value.trim();
    const date = dateInput.value;
    const priority = priorityInput.value;

    if (!title || !date || !priority) {
        alert("Please fill all fields!");
        return;
    }

    const newTask = {
        id: Date.now(),
        title: title,
        date: date,
        priority: priority,
        completed: false
    };

    tasks.push(newTask);

    form.reset();

    currentFilter = "all";
    updateFilterButtons();
    displayTasks();

    alert("Task added successfully!");
});

// Display Tasks
function displayTasks() {

    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(function(task) {

        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    emptyMessage.classList.toggle(
        "hidden",
        filteredTasks.length !== 0
    );

    filteredTasks.forEach(function(task) {

        const row = document.createElement("div");

        row.className =
            "flex flex-wrap items-center justify-between gap-3 border-b py-4";

        // Left Side
        const left = document.createElement("div");
        left.className = "flex items-center gap-3";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        const info = document.createElement("div");

        const taskName = document.createElement("h3");
        taskName.textContent = task.title;
        taskName.className = "font-semibold";

        if (task.completed) {
            taskName.classList.add("line-through", "text-gray-400");
        }

        const dueDate = document.createElement("p");
        dueDate.textContent = "Due: " + task.date;
        dueDate.className = "text-sm text-gray-500";

        info.appendChild(taskName);
        info.appendChild(dueDate);

        left.appendChild(checkbox);
        left.appendChild(info);

        // Priority Colors
        let priorityColor = "";

        if (task.priority === "High") {
            priorityColor = "bg-red-100 text-red-700";
        }
        else if (task.priority === "Medium") {
            priorityColor = "bg-yellow-100 text-yellow-700";
        }
        else {
            priorityColor = "bg-green-100 text-green-700";
        }

        // Right Side
        const right = document.createElement("div");
        right.className = "flex items-center gap-3 flex-wrap";

        const badge = document.createElement("span");
        badge.textContent = task.priority;
        badge.className =
            priorityColor + " px-3 py-1 rounded-full text-sm";

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.textContent = "Edit";
        editBtn.className = "text-blue-600 font-semibold";

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "text-red-600 font-semibold";

        right.appendChild(badge);
        right.appendChild(editBtn);
        right.appendChild(deleteBtn);

        row.appendChild(left);
        row.appendChild(right);

        // Complete Task
        checkbox.addEventListener("change", function() {
            task.completed = checkbox.checked;
            displayTasks();
        });

        // Edit Task
        editBtn.addEventListener("click", function() {

            const newTitle = prompt(
                "Enter new task title:",
                task.title
            );

            if (newTitle !== null && newTitle.trim() !== "") {
                task.title = newTitle.trim();
                displayTasks();
            }
        });

        // Delete Task
        deleteBtn.addEventListener("click", function() {

            if (confirm("Are you sure you want to delete this task?")) {

                tasks = tasks.filter(function(item) {
                    return item.id !== task.id;
                });

                displayTasks();
            }
        });

        taskList.appendChild(row);
    });
}

// Filter Buttons
document.querySelectorAll(".filterBtn").forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        updateFilterButtons();
        displayTasks();
    });
});

// Update Filter Colors
function updateFilterButtons() {

    document.querySelectorAll(".filterBtn").forEach(function(button) {

        if (button.dataset.filter === currentFilter) {

            button.className =
                "filterBtn bg-blue-600 text-white px-6 py-2 rounded-lg";

        } else {

            button.className =
                "filterBtn bg-gray-300 text-gray-800 px-6 py-2 rounded-lg";
        }
    });
}

// Show Initial Tasks
displayTasks();