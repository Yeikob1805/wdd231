import {loadTasks,saveTasks} from "./storage.js";

const taskForm=document.querySelector("#taskForm");
const title=document.querySelector("#taskName");
const category=document.querySelector("#category");
const priority=document.querySelector("#priority");
const dueDate=document.querySelector("#dueDate");

const tasksContainer=document.querySelector("#tasksContainer");
const totalTasks=document.querySelector("#totalTasks");
const pendingTasks=document.querySelector("#pendingTasks");
const completedTasks=document.querySelector("#completedTasks");
const progress=document.querySelector("#progress");
const progressFill=document.querySelector("#progressFill");

const search=document.querySelector("#search");
const categoryFilter=document.querySelector("#categoryFilter");
const statusFilter=document.querySelector("#statusFilter");
const taskCount=document.querySelector("#taskCount");
const emptyState=document.querySelector("#emptyState");
const emptyStateButton=document.querySelector("#emptyStateButton");

let tasks=loadTasks();

taskForm.addEventListener("submit",addTask);

tasksContainer.addEventListener("click",event=>{
    const button=event.target.closest("button");

    if(!button){
        return;
    }

    const id=Number(button.dataset.id);

    if(button.classList.contains("delete-btn")){
        deleteTask(id);
    }

    if(button.classList.contains("complete-btn")){
        toggleTask(id);
    }
});

search.addEventListener("input",renderTasks);
categoryFilter.addEventListener("change",renderTasks);
statusFilter.addEventListener("change",renderTasks);

emptyStateButton.addEventListener("click",()=>{
    title.focus();
});

function addTask(event){
    event.preventDefault();

    const task={
        id:Date.now(),
        title:title.value.trim(),
        category:category.value,
        priority:priority.value,
        dueDate:dueDate.value,
        completed:false
    };

    if(!task.title){
        return;
    }

    tasks.push(task);

    saveTasks(tasks);
    renderTasks();
    updateDashboard();

    taskForm.reset();
}

function renderTasks(){
    tasksContainer.innerHTML="";

    const searchText=search.value.toLowerCase();

    const filteredTasks=tasks.filter(task=>{
        const matchesSearch=task.title.toLowerCase().includes(searchText);
        const matchesCategory=categoryFilter.value==="all" || task.category===categoryFilter.value;
        const matchesStatus=statusFilter.value==="all" ||
            (statusFilter.value==="completed" && task.completed) ||
            (statusFilter.value==="pending" && !task.completed);

        return matchesSearch && matchesCategory && matchesStatus;
    });

    filteredTasks.forEach(task=>{
        const card=document.createElement("article");
        card.classList.add("card");

        const heading=document.createElement("h3");
        heading.textContent=task.title;

        const categoryText=document.createElement("p");
        categoryText.innerHTML="<strong>Category:</strong> ";
        categoryText.append(task.category);

        const priorityText=document.createElement("p");
        priorityText.innerHTML="<strong>Priority:</strong> ";
        priorityText.append(task.priority);

        const dateText=document.createElement("p");
        dateText.innerHTML="<strong>Due:</strong> ";
        dateText.append(task.dueDate || "No date");

        const completeButton=document.createElement("button");
        completeButton.classList.add("complete-btn");
        completeButton.dataset.id=task.id;
        completeButton.textContent=task.completed ? "Completed" : "Complete";

        const deleteButton=document.createElement("button");
        deleteButton.classList.add("delete-btn");
        deleteButton.dataset.id=task.id;
        deleteButton.textContent="Delete";

        card.append(heading,categoryText,priorityText,dateText,completeButton,deleteButton);
        tasksContainer.append(card);
    });

    taskCount.textContent=`${filteredTasks.length} tasks`;
    emptyState.style.display=filteredTasks.length===0 ? "block" : "none";

    if(tasks.length===0){
        emptyState.querySelector("h3").textContent="No tasks yet";
        emptyState.querySelector("p").textContent="Create your first task and start organizing your day.";
    }else if(filteredTasks.length===0){
        emptyState.querySelector("h3").textContent="No tasks found";
        emptyState.querySelector("p").textContent="Try changing your search or filters.";
    }
}

function deleteTask(id){
    tasks=tasks.filter(task=>task.id!==id);

    saveTasks(tasks);
    renderTasks();
    updateDashboard();
}

function toggleTask(id){
    const task=tasks.find(task=>task.id===id);

    if(task){
        task.completed=!task.completed;
    }

    saveTasks(tasks);
    renderTasks();
    updateDashboard();
}

function updateDashboard(){
    const completed=tasks.filter(task=>task.completed).length;
    const pending=tasks.length-completed;
    const percentage=tasks.length===0 ? 0 : Math.round((completed/tasks.length)*100);

    totalTasks.textContent=tasks.length;
    completedTasks.textContent=completed;
    pendingTasks.textContent=pending;
    progress.textContent=`${percentage}%`;
    progressFill.style.width=`${percentage}%`;
}

renderTasks();
updateDashboard();
