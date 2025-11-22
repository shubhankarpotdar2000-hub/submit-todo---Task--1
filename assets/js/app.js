
const cl = console.log;

const todoForm = document.getElementById('todoForm');
const todoItemControl = document.getElementById('todoItem');


const onTodoSubmit = (eve) => {
    eve.preventDefault();
    cl(`submited !!!!!!`);

    let todoObj = {
        todoItem: todoItemControl.value
    }
    cl(todoObj);
}





todoForm.addEventListener("submit", onTodoSubmit);