import "./style.css"

// created three todo items
const todo  = ( title, description, dueDate, priority, checkList) => {
    

     

    return{title,description,dueDate,priority,checkList}
};

// todo list stores projects

const todoList = [];



//project
const project = (name) => {

    let todoItems = []

    function getTodoItems () {
        return todoItems
    }

    function sortItems () {
        todoItems.sort((a,b)=>{a.priority-b.priority})
    }

    function setItemsComplete () {

    }

    return{name,getTodoItems, sortItems}
};

// user

const user = (username) => {
    

    function createProject(name){
         return project(name);
    }
    function chooseItems(index, item){
        todoList[index].todoItems.push(item);

        }

        return{
            username,
            createProject,
            chooseItems
    
        }
    }
//display logic also known as dom manipulation

const display = (() =>{
    function defaultLayout () {
        //selecting containers
        let main = document.querySelector("#main-content");

        //title stuff
        let title = document.createElement("h1");
        title.classList.add("title");
        title.textContent = "Default Project";

        //sub title stuff

        let body = document.createElement("h2");
        body.textContent = "add todo-items";

        //container for the todo-items

        let container = document.createElement("div");
        container.classList.add("defaultContainer");

        //adding stuff
        if(){
            //if its empty, display text saying it's empty
        }
        else{
            //if its not empty, just add items and display them
        }


        //adding to containers
        main.appendChild(title);
        main.appendChild(body);
        main.appendChild(container);
    }

    defaultLayout();

})();


//add a default project to the do list 

 let person = user("everyone");
todoList.push(person.createProject("default"));
