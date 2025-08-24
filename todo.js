let todolist=[]

function addTodo(){
    let inputElement=document.querySelector("#todo-input");
    let todoItem=inputElement.value;
    todolist.push(todoItem);
    inputElement.value='';
    
}
function displayItem(){
    let DisplayElements= document.querySelector("#todo-Item");
    DisplayElements.innertext
    for(i=0; i<=todolist.length; i++){
        DisplayElements.innertext=DisplayElements.innertext + '' +todolist[i];
    }
}