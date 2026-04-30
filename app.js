//adicionar item na lista

let tasks = [];

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const saved = localStorage.getItem('tasks');
    if(saved) {
        tasks = JSON.parse(saved);
    }
    
    tasks.forEach(task => createTaskElement(task));
    updateCounter();
}

function createTaskElement(task) {
    const newListItem = document.createElement('li');
    newListItem.textContent = task.text;

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'X';
    newListItem.appendChild(deleteButton);

    deleteButton.addEventListener('click', () => {
        list.removeChild(newListItem);
        tasks = tasks.filter(t => t.text !== task.text);
        saveTasks();
        updateCounter();
    });

    newListItem.addEventListener('click', () => {
        newListItem.classList.toggle('done');
        updateCounter();
        saveTasks();
    });

    list.appendChild(newListItem);
}

const newItem = document.getElementById('input-task');
const addButton = document.getElementById('btn-add');
let list = document.getElementById('list');

let counter = document.getElementById('counter');

loadTasks();


function updateCounter(){
    let total = document.querySelectorAll('li').length;
    let done = document.querySelectorAll('.done').length;
    counter.textContent = `You have ${done} of ${total} tasks completed`;

    if(total == 0){
    counter.style.display = 'none';     
    } else {
    counter.style.display = 'block';
    }
}


addButton.addEventListener('click', () =>{
    if(newItem.value == ''){
        alert('Please insert an item');
    }
    else{

    const task = { text: newItem.value, done: false };
        tasks.push(task);
        createTaskElement(task);
        newItem.value = '';
        updateCounter();
        saveTasks();

}})



