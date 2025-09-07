const todoInput = document.getElementById('todoInput');
const list_container = document.getElementById('list_container');
const checker = document.querySelector('.checker');
function addTask(){
    if(todoInput.value === ''){
        alert("Please enter a task.");
    }
    else{
        let li = document.createElement('li');
        li.innerHTML = todoInput.value;
        list_container.appendChild(li);
        let span = document.createElement('span');
        span.innerHTML = "";
        li.appendChild(span);
    }

}
  


list_container.addEventListener('click', function(e) {
    if (e.target.tagName === 'LI') {
        e.target.classList.toggle('checked');
    }
    else if (e.target.tagName === 'span') {
        e.target.parentElement.remove();
    }
}, false);
