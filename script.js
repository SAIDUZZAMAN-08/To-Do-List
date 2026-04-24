let task=[];
let hasCelebrated = false;

document.addEventListener("DOMContentLoaded", () => {
    const storedTasks = JSON.parse(localStorage.getItem('tasks'));

    if (storedTasks) {
        storedTasks.forEach((t) => task.push(t));
    }

    updateTaskList(); 
});


const saveTasks = () => {
    localStorage.setItem("tasks", JSON.stringify(task));
};

const addTask = ()=>{
    const taskInput= document.getElementById('taskInput')
    const text = taskInput.value.trim();

    if(text){
        task.push({text: text,completed: false});
        taskInput.value= "";
        updateTaskList();
        saveTasks();
    }

};

const toggleTaskComplete = (index)=> {
    task[index].completed = !task[index].completed;
    updateTaskList();
    saveTasks();
};

const deleteTask = (index) => {
    task.splice(index, 1);   
    updateTaskList();        
    saveTasks();
};

const editTask = (index) => {
    const newText = prompt("Edit your task:", task[index].text);

    if (newText !== null) {
        const trimmed = newText.trim();
        if (trimmed) {
            task[index].text = trimmed;
            updateTaskList();
            saveTasks();
        }
    }
};



const updateTaskList = ()=> {
    const taskList=document.getElementById('task-list')
    taskList.innerHTML=''

    task.forEach((task,index) =>{
        const listItem= document.createElement('li')

    listItem.innerHTML = `
    <div class="taskItem">
        <div class="task ${task.completed ? 'completed':''}">
            <input type="checkbox" class="checkbox" 
                  ${task.completed ? 'checked' : ""} 
                  onchange="toggleTaskComplete(${index})" />

            <p>${task.text}</p>
        </div>
        <div class="icons">
            <img src="./img/edit.png" onClick="editTask(${index})" />
            <img src="./img/bin.png" onClick="deleteTask(${index})" />
        </div>
    </div>
   `;


   taskList.append(listItem);

    });

    const completedTasks = task.filter(t => t.completed).length;
    const totalTasks = task.length;

    if (task.length > 0 && completedTasks === totalTasks) {
    if (!hasCelebrated) {
        blastConfetti();
        hasCelebrated = true;
      }
    } else {
    hasCelebrated = false;
    }

    document.getElementById('numbers').innerText = `${completedTasks}/${totalTasks}`;

    const progressPercent = totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;
    document.getElementById('progress').style.width = `${progressPercent}%`;

};

document.getElementById('newTask').addEventListener('click', function(e){
    e.preventDefault();
    addTask();
});

document.getElementById('numbers').innerText = "0/0";
document.getElementById('progress').style.width = "0%";

// Annimation

const blastConfetti = ()=> {
    const count = 200,
  defaults = {
    origin: { y: 0.7 },
  };

function fire(particleRatio, opts) {
  confetti(
    Object.assign({}, defaults, opts, {
      particleCount: Math.floor(count * particleRatio),
    })
  );
}

fire(0.25, {
  spread: 26,
  startVelocity: 55,
});

fire(0.2, {
  spread: 60,
});

fire(0.35, {
  spread: 100,
  decay: 0.91,
  scalar: 0.8,
});

fire(0.1, {
  spread: 120,
  startVelocity: 25,
  decay: 0.92,
  scalar: 1.2,
});

fire(0.1, {
  spread: 120,
  startVelocity: 45,
});
}










