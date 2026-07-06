"use strict";
var token = localStorage.getItem("token");
if (!token) {
    alert("Please Login First");
    window.location.href = "login.html";
}
async function createTask() {
    const taskId = document.getElementById("taskId").value;
    console.log(taskId);
    if (taskId) {
        const title = document.getElementById("title").value;
        const description = document.getElementById("description").value;
        const priority = document.getElementById("priority").value;
        const status = document.getElementById("status").value;
        await fetch(`https://intern-crud-task-api.onrender.com/api/tasks/${taskId}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                title,
                description,
                priority
            })
        });
        await fetch(`https://intern-crud-task-api.onrender.com/api/tasks/${taskId}/status`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                status
            })
        });
        alert("Task Updated");
    }
    else {
        const title = document.getElementById("title").value;
        const description = document.getElementById("description").value;
        const priority = document.getElementById("priority").value;
        await fetch("https://intern-crud-task-api.onrender.com/api/tasks", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                title,
                description,
                priority
            })
        });
        alert("Task Created");
    }
    resetForm();
    loadTasks();
}
async function loadTasks() {
    const priority = document.getElementById("filterPriority").value;
    let url = "https://intern-crud-task-api.onrender.com/api/tasks";
    if (priority) {
        url += `?priority=${priority}`;
    }
    const response = await fetch(url, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    const tasks = await response.json();
    let html = "";
    tasks.forEach(task => {
        html += `
        <div class="task">
            <h3>Title: ${task.title}</h3>
            <p>Description: ${task.description}</p>
            <p>Priority: ${task.priority}</p>
            <p>Status: ${task.status}</p>

            <button onclick="editTask(
                '${task.id}',
                '${task.title}',
                '${task.description}',
                '${task.priority}',
                '${task.status}'
            )">
                Edit
            </button>
        </div>
        `;
    });
    document.getElementById("tasks").innerHTML = html;
}
function editTask(id, title, description, priority, status) {
    document.getElementById("taskId").value = id;
    document.getElementById("title").value = title;
    document.getElementById("description").value = description;
    document.getElementById("priority").value = priority;
    document.getElementById("status").value = status;
    document.getElementById("status").style.display = "block";
    document.getElementById("statusLabel").style.display = "block";
    document.getElementById("formTitle").innerText = "Update Task";
    document.getElementById("taskBtn").innerText = "Update Task";
}
function resetForm() {
    document.getElementById("taskId").value = "";
    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
    document.getElementById("priority").value = "low";
    document.getElementById("status").value = "pending";
    document.getElementById("status").style.display = "none";
    document.getElementById("statusLabel").style.display = "none";
    document.getElementById("formTitle").innerText = "Create Task";
    document.getElementById("taskBtn").innerText = "Create Task";
}
loadTasks();
