const API = "http://localhost:5000/tasks";

async function fetchTasks() {
  const res = await fetch(API);
  const tasks = await res.json();

  const list = document.getElementById("taskList");
  list.innerHTML = "";

  let completed = 0;

  tasks.forEach(task => {
    if (task.completed) completed++;

    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    li.innerHTML = `
      <strong>${task.title}</strong> - ${task.description}
      <br>Deadline: ${task.deadline || ""}
      <br>
      <button onclick="toggleTask('${task._id}', ${task.completed})">
        ${task.completed ? "Undo" : "Complete"}
      </button>
      <button onclick="deleteTask('${task._id}')">Delete</button>
    `;

    list.appendChild(li);
  });

  updateProgress(tasks.length, completed);
}

async function addTask() {
  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const deadline = document.getElementById("deadline").value;

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description, deadline })
  });

  fetchTasks();
}

async function toggleTask(id, currentStatus) {
  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed: !currentStatus })
  });

  fetchTasks();
}

async function deleteTask(id) {
  await fetch(`${API}/${id}`, { method: "DELETE" });
  fetchTasks();
}

function updateProgress(total, completed) {
  const percent = total === 0 ? 0 : (completed / total) * 100;
  document.getElementById("progressBar").style.width = percent + "%";
  document.getElementById("stats").innerText =
    `Completed: ${completed} | Pending: ${total - completed}`;
}

fetchTasks();