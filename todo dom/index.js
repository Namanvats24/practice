let todoindex = 1;
function addtodo() {
    const element = document.getElementById("todoinput")
    const todo = element.value;
    element.value="";
 
    const todoDiv = document.createElement("div");
    todoDiv.setAttribute("id","todo"+todoindex);

    const todoSpan = document.createElement("span");
    todoSpan.innerHTML = todo;
    todoDiv.appendChild (todoSpan)
    
    const todobutton = document.createElement("button");
    todobutton.innerHTML ="Delete todo";
    todobutton.setAttribute("onclick","deletetodo(" + todoindex + ")");

    todoDiv.appendChild (todobutton)

    document.getElementById("todos").appendChild(todoDiv)
    todoindex = todoindex + 1;

} 
function deletetodo(index) {
    const divElement = document.getElementById("todo"+index);
    document.getElementById("todos").removeChild(divElement);
}
