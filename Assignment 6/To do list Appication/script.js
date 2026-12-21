function addTask() {

    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let taskList = document.getElementById("taskList");

    let li = document.createElement("li");

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    let span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task;

    let deleteButton = document.createElement("button");
    deleteButton.textContent = "🗑 Delete";
    deleteButton.className = "delete-btn";

    checkbox.addEventListener("change", function() {

        li.classList.toggle("completed", checkbox.checked);

        updateCount();
    });

    deleteButton.addEventListener("click", function() {

        li.remove();

        updateCount();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteButton);

    taskList.appendChild(li);

    input.value = "";

    updateCount();
}

function updateCount() {

    let total = document.querySelectorAll("#taskList li").length;

    let completed =
        document.querySelectorAll("#taskList li.completed").length;

    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;
}