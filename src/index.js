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
        todoList[index].getTodoItems().push(item);

        }

        return{
            username,
            createProject,
            chooseItems
    
        }
    }

//add a default project to the do list 

let person = user("everyone");
todoList.push(person.createProject("default"));






//display logic also known as dom manipulation

const display = (() =>{

    function itemDisplayer (todoItem, container){
        let item  = document.createElement("div");
        item.classList.add("items");
        let textTitle = document.createElement("p");
        textTitle.textContent = "Title : " + todoItem.title;
        let textDescription = document.createElement("p");
        textDescription.textContent = "Description : " + todoItem.description;
        textDescription.classList.add("textDescription");
        
        item.appendChild(textTitle);
        item.appendChild(textDescription);

        container.appendChild(item);
    }

    function formLayout(formContainer, user, itemContainer, project){
        formContainer.replaceChildren();
        let form = document.createElement("form");

        //for title
        let formTitle =  document.createElement("label");
        formTitle.for = "formTitle";
        formTitle.textContent = "Title";

        let titleInput = document.createElement("input");
        titleInput.id = "formTitle";

        //for description
        let formDescription = document.createElement("label");
        formDescription.for = "formDescription";
        formDescription.textContent = "Description";


        let descriptionInput = document.createElement("input");
        descriptionInput.id = "formDescription";

        //for duedate
        let formDueDate = document.createElement("label");
        formDueDate.for = "formDueDate";
        formDueDate.textContent = "dueDate";

        let dueDateInput = document.createElement("input");
         dueDateInput.id = "formDueDate";
        //for priority

        let formPriority = document.createElement("label");
        formPriority.for = "formPriority";
        formPriority.textContent = "Priority";


        let priorityInput = document.createElement("input");
        priorityInput.id = "formPriority";

        //for chekcKList
        let formCheckList = document.createElement("label");
        formCheckList.for = "formCheckList";
        formCheckList.textContent = "CheckList";


        let checkListInput = document.createElement("input");
        checkListInput.id = "formCheckList";

        //button
        let formButton = document.createElement("button");
        formButton.textContent = "submit";
        formButton.type = "button";
        
        //add an event listner

        formButton.addEventListener("click", () => {
            //if nothing is added to the input values, the submit button shouldn't alter the visibility.
            if(titleInput.value != "" && descriptionInput.value != ""  && dueDateInput.value != "" && priorityInput.value != "" && checkListInput.value != ""){
                itemContainer.replaceChildren();
                let formItem = todo(titleInput.value,descriptionInput.value,dueDateInput.value,priorityInput.value,checkListInput.value);
                user.chooseItems(0,formItem);
                formContainer.style.visibility = "hidden";
                for(let i = 0; i < project[0].getTodoItems().length; i++){

                    itemDisplayer(project[0].getTodoItems()[i],itemContainer);
                    console.log("i got added");
                }
                

            }
        })



        

        //add
        formContainer.appendChild(form);
        form.appendChild(formTitle);
        form.appendChild(titleInput);
        form.appendChild(formDescription);
        form.appendChild(descriptionInput);
        form.appendChild(formDueDate);
        form.appendChild(dueDateInput);
        form.appendChild(formPriority);
        form.appendChild(priorityInput);
        form.appendChild(formCheckList);
        form.appendChild(checkListInput);
        form.appendChild(formButton);
        
    }

    

    //project is the todo list
    function defaultLayout (project , user) {
        //selecting containers
        let main = document.querySelector("#main-content");

        //title stuff
        let title = document.createElement("h1");
        title.classList.add("title");
        title.textContent = "Default Project";

        //sub title stuff

        let body = document.createElement("h2");
        body.textContent = "add todo-items";

        //container for two divs

        let container = document.createElement("div");
        container.classList.add("defaultContainer");
        console.log("bro");

        //first div for todo items

        let itemContainer = document.createElement("div");
        itemContainer.classList.add("itemContainer");
        container.appendChild(itemContainer);

        //second div for button to add items
        let buttonContainer = document.createElement("div");
        buttonContainer.classList.add("buttonContainer");
        container.appendChild(buttonContainer);

        //third div for a forum to enter stuff for the todo-item
        let formContainer = document.createElement("div");
        formContainer.classList.add("formContainer");
        formContainer.style.visibility = "hidden";

        

        


        //create button for buttonContainer
        let btn = document.createElement("button");
        btn.classList.add("btn")
        btn.textContent = "add todo-item";

        //event listener

        btn.addEventListener("click" , () => {
        //when button is clicked, add todo items on the screen
        formLayout(formContainer, user, itemContainer, todoList);
        formContainer.style.visibility = "visible";
        console.log(project[0].getTodoItems());

        

        });

        //adding stuff
        if(project[0].getTodoItems().length === 0 ){
            //if its empty, display text saying it's empty
            let emptyText = document.createElement("p");
            emptyText.textContent = "There are no todo items";
            console.log("r");

        

            //add
            itemContainer.appendChild(emptyText);
            
            
        }
       
        buttonContainer.appendChild(btn);
        //adding to containers
        main.appendChild(title);
        main.appendChild(body);
        main.appendChild(container);
        main.appendChild(formContainer);
    }



    defaultLayout(todoList, person);

})();

