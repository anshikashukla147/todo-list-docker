const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

window.onload = loadTasks;

function addTask() {

    if(taskInput.value.trim()===""){
        alert("Enter a task");
        return;
    }

    createTask(taskInput.value,false);

    saveTask(taskInput.value,false);

    taskInput.value="";
}

function createTask(text,completed){

    const li=document.createElement("li");

    const span=document.createElement("span");
    span.innerText=text;

    if(completed)
        span.classList.add("completed");

    span.onclick=function(){
        span.classList.toggle("completed");
        updateStorage();
    };

    const del=document.createElement("button");
    del.innerText="Delete";
    del.className="delete";

    del.onclick=function(){
        li.remove();
        updateStorage();
    };

    li.appendChild(span);
    li.appendChild(del);

    taskList.appendChild(li);
}

function saveTask(text,completed){
    let tasks=JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push({text,completed});
    localStorage.setItem("tasks",JSON.stringify(tasks));
}

function updateStorage(){

    const tasks=[];

    document.querySelectorAll("#taskList li").forEach(li=>{

        tasks.push({
            text:li.querySelector("span").innerText,
            completed:li.querySelector("span").classList.contains("completed")
        });

    });

    localStorage.setItem("tasks",JSON.stringify(tasks));
}

function loadTasks(){

    const tasks=JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task=>{
        createTask(task.text,task.completed);
    });

}