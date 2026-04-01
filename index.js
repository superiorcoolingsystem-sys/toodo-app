// Task array to store all tasks for persistence
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Step -1 catch/select form tag 
document.querySelector("form").addEventListener("submit", getdata);

function getdata(e) {
    e.preventDefault()
    const taskName = document.querySelector("#task").value;
    const taskPriority = document.querySelector("#priority").value;

    let taskObj = {
        id: Date.now(),
        taskName, 
        taskPriority,
        isFavorite: false
    }

    console.log(taskObj);
    tasks.push(taskObj);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    displayTable(taskObj);

    // Clear form
    document.querySelector("#task").value = '';
    document.querySelector("#priority").value = '';
}

function displayTable(taskObj) {
    const row = document.createElement("tr");

    const td1 = document.createElement("td");
    td1.innerText = taskObj.taskName;

    const td2 = document.createElement("td");
    td2.innerText = taskObj.taskPriority;

    // Favorite button (step 4)
    const td3 = document.createElement("td");
    const favBtn = document.createElement("button");
    favBtn.innerText = taskObj.isFavorite ? '💖' : '⭐';
    favBtn.className = 'fav-btn' + (taskObj.isFavorite ? ' favorite' : '');
    favBtn.onclick = function() { toggleFavorite(favBtn, taskObj); };
    td3.appendChild(favBtn);

    // Delete button (step 5)
    const td4 = document.createElement("td");
    const delBtn = document.createElement("button");
    delBtn.innerText = '🗑️';
    delBtn.className = 'del-btn';
    delBtn.onclick = function() { deleteTask(taskObj.id, row); };
    td4.appendChild(delBtn);

    row.append(td1, td2, td3, td4);
    row.taskObj = taskObj; // Attach for reference

    document.querySelector("tbody").append(row);
}

// Toggle favorite (step 4)
function toggleFavorite(btn, taskObj) {
    taskObj.isFavorite = !taskObj.isFavorite;
    btn.innerText = taskObj.isFavorite ? '💖' : '⭐';
    if (taskObj.isFavorite) {
        btn.classList.add('favorite');
    } else {
        btn.classList.remove('favorite');
    }
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Delete task (step 5)
function deleteTask(id, row) {
    tasks = tasks.filter(task => task.id !== id);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    row.remove();
}

// Load tasks on page load (step 6)
document.addEventListener('DOMContentLoaded', function() {
    tasks.forEach(function(task) {
        displayTable(task);
    });
});
