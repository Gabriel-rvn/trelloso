const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTaskButton");
const taskList = document.getElementById("taskList");
addTaskButton.addEventListener("click",function(){
    const taskText = taskInput.value;
    
    if (taskText === ""){
        return;
    };

    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const textSpan = document.createElement("span");
    textSpan.textContent = taskText;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Excluir";
    
    li.appendChild(checkbox);
    li.appendChild(textSpan);
    li.appendChild(deleteButton);

    checkbox.addEventListener("change", function(){
        li.classList.toggle("completed");
    });

    deleteButton.addEventListener("click", function (){
        li.remove();
    });
    
    taskList.appendChild(li);
    taskInput.value = "";

});