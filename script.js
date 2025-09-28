// Part1
// Get the list container element by id
let listContainer = document.getElementById('list-container')

// Create a new div element. This will be our task item container.
let taskItem = document.createElement('div')

// Create a new input element of type checkbox
let checkbox = document.createElement('input');
checkbox.type = 'checkbox';

// Create a new span element for the task description
let taskDescription = document.createElement('span')

// -set the textContent to some text like “My first task”
taskDescription.textContent = "My first task"

// Add the checkbox and task description on the task item container
taskItem.appendChild(checkbox)
taskItem.append(taskDescription)

// Add the entire task item container to the list container.
listContainer.appendChild(taskItem)

//Part2
// This function will cross out our task description to show that it’s done.
// if the checkbox was checked, cross it off… otherwise, put the text back to normal.
function crossOut() {
  if (checkbox.checked) {
    taskDescription.style.textDecoration = 'line-through'
  }
  else {
    taskDescription.style.textDecoration = 'none'
  }
}

// Add the event listener to the checkbox we created in part 1 for an onclick event.
checkbox.addEventListener('click', crossOut)

//Part3
// Create a button element and set the textContent to something like Delete
let deleteBttn = document.createElement('button')
deleteBttn.textContent = "Delete"

// Add the button to the task item element
taskItem.appendChild(deleteBttn)

// Add an event listener to the button that says on click, remove the task item element from the DOM
deleteBttn.addEventListener("click", function () {
  taskItem.remove()
})

// Part4
// Get the form element by its id
let formContainer = document.getElementById("form-container")

// Add an event listener that says on submit and using the event parameter
formContainer.addEventListener("submit", function (event) {
  event.preventDefault()
  // Using trim to remove whitespace
  let taskValue = formContainer.task.value.trim()

  // Check for empty input
  if (taskValue === "") {
    alert("Task cannot be blank.");
    return;
  }

  // Create a div container for our new task item
  let taskItem = document.createElement('div')

  // Create a checkbox element
  let checkbox = document.createElement('input');
  checkbox.type = 'checkbox';

  // Add an event listener to the checkbox that when clicked, crosses and uncrosses off the task description of the current task item
  checkbox.addEventListener('click', function () {
    if (checkbox.checked) {
      taskDescription.style.textDecoration = 'line-through'
    }
    else {
      taskDescription.style.textDecoration = 'none'
    }
  })

  // Create a description element and set the text content to the form value
  let taskDescription = document.createElement('span')
  taskDescription.textContent = formContainer.task.value

  // Create a button to delete the task with an event listener such that on click
  let deleteBttn = document.createElement('button')
  deleteBttn.textContent = "Delete"

  deleteBttn.addEventListener("click", function () {
    taskItem.remove()
  })

  // Append the checkbox, description, and button to the div container from step b
  taskItem.append(checkbox)
  taskItem.append(taskDescription)
  taskItem.append(deleteBttn)

  //  Append the task item container to the list container from part 1.
  listContainer.append(taskItem)

  // Reset the form
  formContainer.reset()
}) 
