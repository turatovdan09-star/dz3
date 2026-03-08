{
  /* 
  <li class="task">
    <input type="checkbox" />
    <span>name</span>
    <button>x</button>
  </li> 
  */
}

const inputCreateElement = document.querySelector("#todo-input")
const buttonCreateElement = document.querySelector("#todo-form button")
const todoListElement = document.querySelector("#todo-list")

const createTask = (event) => {
	event.preventDefault();

  if (!inputCreateElement.value) {
    return alert("введите задачу");
  }

  

	const taskElement = document.createElement("li");
	todoListElement.append(taskElement);
	taskElement.classList.add("task");

	const checkboxElement = document.createElement("input");
  taskElement.append(checkboxElement)
  checkboxElement.setAttribute("type", "checkbox");

  checkboxElement.addEventListener("change", () => {
    
    taskElement.classList.toggle("completed", checkboxElement.checked);

    
    if (checkboxElement.checked) {
      alert(`Задача "${nameElement.innerText}" успешно выполнена`);
    }
  });

  const nameElement = document.createElement("span");
  taskElement.append(nameElement);
  nameElement.innerText = inputCreateElement.value;

  inputCreateElement.value = "";
  
  const deleteElement = document.createElement("button")
  deleteElement.innerText = "x";
  taskElement.append(deleteElement);

  deleteElement.addEventListener("click", () => {
    taskElement.remove();

  });
};


buttonCreateElement.addEventListener("click", createTask)