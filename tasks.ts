
type Priority = "low" | "medium" | "high";
type Status = "pending" | "completed" | "in-progress";

interface Task {

    id: string;
    authId: string;
    title: string;
    description: string,
    priority: Priority;
    status: Status;

}
var token: string | null = localStorage.getItem("token");

if (!token) {
    alert("Please Login First");
    window.location.href = "login.html";
}

async function createTask(): Promise<void> {
    const taskId = (document.getElementById("taskId") as HTMLInputElement).value;
    console.log(taskId);
    if (taskId) {
        const title: string = (document.getElementById("title") as HTMLInputElement).value;
        const description: string = (document.getElementById("description") as HTMLInputElement).value;
        const priority: string = (document.getElementById("priority") as HTMLInputElement).value;
        const status: string = (document.getElementById("status") as HTMLInputElement).value;

        await fetch(
            `https://intern-crud-task-api.onrender.com/api/tasks/${taskId}`,
            {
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
            }
        );

        await fetch(
            `https://intern-crud-task-api.onrender.com/api/tasks/${taskId}/status`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    status
                })
            }
        );

        alert("Task Updated");
    } else {
        const title: string = (document.getElementById("title") as HTMLInputElement).value;
        const description: string = (document.getElementById("description") as HTMLInputElement).value;
        const priority: string = (document.getElementById("priority") as HTMLInputElement).value;

        await fetch(
            "https://intern-crud-task-api.onrender.com/api/tasks",
            {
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
            }
        );

        alert("Task Created");
    }

    resetForm();
    loadTasks();
}
async function loadTasks(): Promise<void> {
    const priority: string = (document.getElementById("filterPriority") as HTMLInputElement).value;

    let url: string = "https://intern-crud-task-api.onrender.com/api/tasks";

    if (priority) {
        url += `?priority=${priority}`;
    }

    const response: Response = await fetch(url, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });


    const tasks: Task[] = await response.json();

    let html: string = "";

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

    (document.getElementById("tasks") as HTMLElement).innerHTML = html;
}

function editTask(id: string, title: string, description: string, priority: Priority, status: Status): void {
    (document.getElementById("taskId") as HTMLInputElement).value = id;

    (document.getElementById("title") as HTMLInputElement).value = title;
    (document.getElementById("description") as HTMLInputElement).value = description;
    (document.getElementById("priority") as HTMLInputElement).value = priority;
    (document.getElementById("status") as HTMLInputElement).value = status;

    (document.getElementById("status") as HTMLInputElement).style.display = "block";
    (document.getElementById("statusLabel") as HTMLInputElement).style.display = "block";

    (document.getElementById("formTitle") as HTMLElement).innerText = "Update Task";
    (document.getElementById("taskBtn") as HTMLButtonElement).innerText = "Update Task";
}
function resetForm(): void {
    (document.getElementById("taskId") as HTMLInputElement).value = "";
    (document.getElementById("title") as HTMLInputElement).value = "";
    (document.getElementById("description") as HTMLInputElement).value = "";
    (document.getElementById("priority") as HTMLInputElement).value = "low";
    (document.getElementById("status") as HTMLInputElement).value = "pending";

    (document.getElementById("status") as HTMLInputElement).style.display = "none";
    (document.getElementById("statusLabel") as HTMLInputElement).style.display = "none";

    (document.getElementById("formTitle") as HTMLElement).innerText = "Create Task";
    (document.getElementById("taskBtn") as HTMLButtonElement).innerText = "Create Task";
}

loadTasks();