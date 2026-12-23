import "./style.css"

import { formatDistance, subDays,isPast } from "date-fns";


// adds the item in the storage to the array
function setStyles(project){
    for(let i = 0; i < localStorage.length;i++){
        if(JSON.parse(localStorage.getItem(`project${project.projectIdx}item${i}`))){

           project.getTodoItems().push(JSON.parse(localStorage.getItem(`project${project.projectIdx}item${i}`)));
    }
    console.log("StorageLength:" + localStorage.length)
    console.log(i)

    console.log("object");
    console.log(console.log(localStorage.getItem(`project${project.projectIdx}item${i}`)))
  }
}

//adds items to the storage
function populateStorage(project ,i,item){
    console.log("populateStorgeRunning:");
    localStorage.setItem(`project${project.projectIdx}item${i}`,JSON.stringify(item));
    console.log("project:"+project+"  and "+`project${project.projectIdx}item${i}` );
    console.log("Json.parse get"+JSON.parse(localStorage.getItem(`project${project.projectIdx}item${i}`)))
    console.log("normal:"+localStorage.getItem(`project${project.projectIdx}item${i}`))
}



// created todo item object
const todo  = ( title, description, dueDate, priority, checkList) => {
    

     

    return{title,description,dueDate,priority,checkList}
};

// todo list stores projects

const todoList = [];



//project
const project = (name) => {

    let todoItems = []
    let projectIdx = 0;
    

    

    function getTodoItems () {
        return todoItems
    }

    function sortItems () {
        return todoItems.sort((a,b)=> a.priority-b.priority);
    }

    function removeItem (index) { 
        console.log(index);
        todoItems.splice(index,1);
        console.log("changed array");
        console.log(todoItems);
    }

    

    return{name,getTodoItems, sortItems, removeItem ,projectIdx}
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

    function itemDisplayer (todoItem, container,todoItemIdx,project){
        let item  = document.createElement("div");
        item.classList.add("items");
        let textTitle = document.createElement("p");
        textTitle.textContent = "Title : " + todoItem.title;
        let textDescription = document.createElement("p");
        textDescription.textContent = "Description : " + todoItem.description;
        textDescription.classList.add("textDescription");
        let dueDate = document.createElement("p");
        dueDate.textContent = "dueDate: " +todoItem.dueDate.split("T")[0];

        //delete button

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("deleteButton");


        
        deleteButton.addEventListener("click", () => {
            item.remove();
            console.log("this is the index")
            console.log(todoItemIdx);
            project.removeItem(todoItemIdx)
        })
        
        item.appendChild(textTitle);
        item.appendChild(textDescription);
        item.appendChild(dueDate);
        item.appendChild(deleteButton);


        container.appendChild(item);
    }

    function formLayout(formContainer, user, itemContainer, projectList, project){
        formContainer.replaceChildren();
        let form = document.createElement("form");
        

        // exit button
        let exitContainer = document.createElement("div");
        exitContainer.classList.add("exitContainer");
        let exitButton = document.createElement("button");
        exitButton.type = "button";
        exitButton.classList.add("exitButton");
        exitButton.textContent = "X";

        exitButton.addEventListener("click", ()=>{
            formContainer.style.visibility = "hidden";
        })

        //for title
        let titleContainer = document.createElement("div");
        titleContainer.classList.add("titleContainer");

        let formTitle =  document.createElement("label");
        formTitle.for = "formTitle";
        formTitle.textContent = "Title";

        let titleInput = document.createElement("input");
        titleInput.id = "formTitle";

        //for description
        let descriptionContainer = document.createElement("div");
        descriptionContainer.classList.add("descriptionContainer")


        let formDescription = document.createElement("label");
        formDescription.for = "formDescription";
        formDescription.textContent = "Description";


        let descriptionInput = document.createElement("input");
        descriptionInput.id = "formDescription";

        //for duedate
        let dueDateContainer = document.createElement("div");
        dueDateContainer.classList.add("dueDateContainer");

        let formDueDate = document.createElement("label");
        formDueDate.for = "formDueDate";
        formDueDate.textContent = "dueDate";

        let dueDateInput = document.createElement("input");
         dueDateInput.id = "formDueDate";
         dueDateInput.type = "date";
        //for priority
        let priorityContainer = document.createElement("div");
        priorityContainer.classList.add("priorityContainer");

        let formPriority = document.createElement("label");
        formPriority.for = "formPriority";
        formPriority.textContent = "Priority";


        let priorityInput = document.createElement("input");
        priorityInput.id = "formPriority";

        //for chekcKList
        

        //button
        let formButton = document.createElement("button");
        formButton.textContent = "submit";
        //edit button
        formButton.classList.add("formButton");
        formButton.type = "button";
        //add an event listner

        formButton.addEventListener("click", () => {
            let dateParts = dueDateInput.value.split("-");
            let date = new Date(Number(dateParts[0]),Number(dateParts[1])-1,Number(dateParts[2]));
            // converting number and making sure the priority is a number
            //input turns everything into a string so we have to convert it.
            //if nothing is added to the input values, the submit button shouldn't alter the visibility.
            if(titleInput.value != "" && descriptionInput.value != ""  && dueDateInput.value != "" && priorityInput.value != "" && !Number.isNaN(Number(priorityInput.value)) && !isPast(date)  ){

                    itemContainer.replaceChildren();
                    let formItem = todo(titleInput.value,descriptionInput.value,date,priorityInput.value, false);
                    user.chooseItems(project.projectIdx,formItem);
                    populateStorage(project,project.getTodoItems().length-1,formItem);
                    console.log(todoList[project.projectIdx].sortItems());
                    formContainer.style.visibility = "hidden";
                    for(let i = 0; i < todoList[project.projectIdx].getTodoItems().length; i++){
                        itemDisplayer(projectList[project.projectIdx].getTodoItems()[i],itemContainer,i,project);
                        console.log("i got added");
                }
            }
        })



        

        //add
        formContainer.appendChild(form);

        exitContainer.appendChild(exitButton)

        titleContainer.appendChild(formTitle);
        titleContainer.appendChild(titleInput);

        descriptionContainer.appendChild(formDescription);
        descriptionContainer.appendChild(descriptionInput);

        dueDateContainer.appendChild(formDueDate);
        dueDateContainer.appendChild(dueDateInput);

        priorityContainer.appendChild(formPriority);
        priorityContainer.appendChild(priorityInput);
        
       

        

        form.appendChild(exitContainer);
        form.appendChild(titleContainer);
        form.appendChild(descriptionContainer);
        form.appendChild(dueDateContainer);
        form.appendChild(priorityContainer);
        form.appendChild(formButton);

        
        
    }
    //list is todoLisr
    function projectLayout(formContainer,user,list){


        formContainer.replaceChildren();
        let form = document.createElement("form");
        // exit button
        let exitContainer = document.createElement("div");
        exitContainer.classList.add("exitContainer");
        let exitButton = document.createElement("button");
        exitButton.type = "button";
        exitButton.classList.add("exitButton");
        exitButton.textContent = "X";

        exitButton.addEventListener("click", ()=>{
            formContainer.style.visibility = "hidden";
        })

        //creating div to show project list
        let listContainer = document.createElement("div");
        listContainer.classList.add("listContainer");
        
        let dropButton = document.createElement("button");
        dropButton.classList.add("dropButton");
        dropButton.textContent = "Create Project";
        dropButton.type ="button";

        let createContainer = document.createElement("div");
        createContainer.classList.add("createContainer");
        
        //add eventListener
        dropButton.addEventListener("click", () =>{
            listContainer.replaceChildren();
            let createLabel = document.createElement("label");
            createLabel.textContent = "Project Name";
            createLabel.for = "create";

            let createInput = document.createElement("input");
            createInput.id = "create";

            let createButton = document.createElement("button");
            createButton.classList.add("createButton");
            createButton.textContent = "submit";
            createButton.type = "button";

            createButton.addEventListener("click", () => {
                if(createInput.value !== ""){
                    listContainer.replaceChildren();
                    createContainer.replaceChildren();
                    listContainer.appendChild(dropButton);
                    let p = project(createInput.value);
                    list.push(p);
                    p.projectIdx = list.length - 1;

                    
                    
                }

            })

            createContainer.appendChild(createLabel);
            createContainer.appendChild(createInput);
            listContainer.appendChild(createContainer);
            listContainer.appendChild(createButton);
        })


        listContainer.appendChild(dropButton);
        //choosing project via name
        let projectNameContainer = document.createElement("div");
        projectNameContainer.classList.add("projectNameContainer");

        let projectLabel = document.createElement("label");
        projectLabel.for = "projectLabel";
        projectLabel.textContent = "Choose Project";

        let projectInput = document.createElement("input");
        projectInput.id = "projectLabel";
        
        

        //for title
        let titleContainer = document.createElement("div");
        titleContainer.classList.add("titleContainer");

        let formTitle =  document.createElement("label");
        formTitle.for = "formTitle";
        formTitle.textContent = "Title";

        let titleInput = document.createElement("input");
        titleInput.id = "formTitle";

        //for description
        let descriptionContainer = document.createElement("div");
        descriptionContainer.classList.add("descriptionContainer")


        let formDescription = document.createElement("label");
        formDescription.for = "formDescription";
        formDescription.textContent = "Description";


        let descriptionInput = document.createElement("input");
        descriptionInput.id = "formDescription";

        //for duedate
        let dueDateContainer = document.createElement("div");
        dueDateContainer.classList.add("dueDateContainer");

        let formDueDate = document.createElement("label");
        formDueDate.for = "formDueDate";
        formDueDate.textContent = "dueDate";

        let dueDateInput = document.createElement("input");
         dueDateInput.id = "formDueDate";
         dueDateInput.type = "date";
        //for priority
        let priorityContainer = document.createElement("div");
        priorityContainer.classList.add("priorityContainer");

        let formPriority = document.createElement("label");
        formPriority.for = "formPriority";
        formPriority.textContent = "Priority";


        let priorityInput = document.createElement("input");
        priorityInput.id = "formPriority";

        //for chekcKList
        

        //button
        let formButton = document.createElement("button");
        formButton.textContent = "submit";
        //edit button
        formButton.classList.add("formButton");
        formButton.type = "button";
        //add an event listner

        formButton.addEventListener("click", () => {

            let dateParts = dueDateInput.value.split("-");
            let date = new Date(Number(dateParts[0]),Number(dateParts[1])-1,Number(dateParts[2]));
            // converting number and making sure the priority is a number
            //input turns everything into a string so we have to convert it.
            //if nothing is added to the input values, the submit button shouldn't alter the visibility.
            if(titleInput.value != "" && descriptionInput.value != ""  && dueDateInput.value != "" && priorityInput.value != "" && !Number.isNaN(Number(priorityInput.value)) && projectInput.value != "" && !isPast(date) ){
                let counter = 0;
                for(let projectItem of list){
                    if(projectItem.name === projectInput.value){
                        
                        let formItem = todo(titleInput.value,descriptionInput.value,date,priorityInput.value, false);
                        user.chooseItems(counter,formItem);
                        populateStorage(project,project.getTodoItems().length-1,formItem);
                        formContainer.style.visibility = "hidden";
                        console.log("it worked");
                        console.log(todoList);
                        defaultLayout(todoList,user,projectItem);
                    }
                    else{
                        console.log(projectItem.name);
                        console.log(projectInput.value);
                        console.log("it didn't work");
                        console.log(list);
                        console.log(projectItem);
                        
                    }
                    counter++;

                }
                
    
                

            }
        })



        

        //add
        formContainer.appendChild(form);
        exitContainer.appendChild(exitButton);
        projectNameContainer.appendChild(projectLabel);
        projectNameContainer.appendChild(projectInput);

        titleContainer.appendChild(formTitle);
        titleContainer.appendChild(titleInput);

        descriptionContainer.appendChild(formDescription);
        descriptionContainer.appendChild(descriptionInput);

        dueDateContainer.appendChild(formDueDate);
        dueDateContainer.appendChild(dueDateInput);

        priorityContainer.appendChild(formPriority);
        priorityContainer.appendChild(priorityInput);


        form.appendChild(exitContainer);
        form.appendChild(listContainer);
        form.appendChild(projectNameContainer);
        form.appendChild(titleContainer);
        form.appendChild(descriptionContainer);
        form.appendChild(dueDateContainer);
        form.appendChild(priorityContainer);
        form.appendChild(formButton);

        

    }

    

    //projects is the todo list
    //project is a project item
    function defaultLayout (projects , user, project) {
        //selecting containers
        console.log(project);
        let main = document.querySelector("#main-content");
        main.replaceChildren();
        //title stuff
        let title = document.createElement("h1");
        title.classList.add("title");
        title.textContent = "Default Project";

        //sub title stuff

        let body = document.createElement("h2");
        body.classList.add("subHeader")
        body.textContent = " todo-items";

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
        formLayout(formContainer, user, itemContainer, todoList,project);
        formContainer.style.visibility = "visible";
        console.log(projects[0].getTodoItems());

        

        });
        console.log("log log")

        //adding stuff
        if(projects[0].getTodoItems().length === 0 ){
            //if its empty, display text saying it's empty
            let emptyText = document.createElement("p");
            emptyText.classList.add("emptyText");
            emptyText.textContent = "There are no todo items";
            console.log("r");

        

            //add
            itemContainer.appendChild(emptyText);
            
            
        }
        else{
            console.log("bruh u know ");
            itemContainer.replaceChildren();
            console.log(projects[0].sortItems());

            for(let i = 0; i < projects[0].getTodoItems().length; i++){

                itemDisplayer(projects[0].getTodoItems()[i],itemContainer,i,project);
                console.log("i got added");
            }
            

        }
       
        buttonContainer.appendChild(btn);
        //adding to containers
        main.appendChild(title);
        main.appendChild(body);
        main.appendChild(container);
        main.appendChild(formContainer);
    }
    //project is todoList
    //item is a project item
    // I could change the i use project in the if conditions just to use item
    // there is reduandcy
    function otherProjects(user,project){
        //selecting containers
        
        let main = document.querySelector("#main-content");
        main.replaceChildren();
        //title stuff
        let title = document.createElement("h1");
        title.classList.add("title");
        title.textContent = project.name;

        //sub title stuff

        let body = document.createElement("h2");
        body.classList.add("subHeader")
        body.textContent = " todo-items";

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
        formLayout(formContainer, user, itemContainer, todoList,project);
        formContainer.style.visibility = "visible";
        console.log(project.getTodoItems());

        

        });

        //adding stuff
        if(project.getTodoItems().length === 0 ){
            //if its empty, display text saying it's empty
            let emptyText = document.createElement("p");
            emptyText.classList.add("emptyText");
            emptyText.textContent = "There are no todo items";
            console.log("r");

        

            //add
            itemContainer.appendChild(emptyText);
            
            
        }
        else{
            console.log("bruh u know you");
            itemContainer.replaceChildren();
            console.log(project.sortItems());

            for(let i = 0; i < project.getTodoItems().length; i++){

                itemDisplayer(project.getTodoItems()[i],itemContainer,project);
                console.log("i got added");
            }
            

        }
       
        buttonContainer.appendChild(btn);
        //adding to containers
        main.appendChild(title);
        main.appendChild(body);
        main.appendChild(container);
        main.appendChild(formContainer);
    }

    function viewAllLayout (projectList, user){
        let main = document.querySelector("#main-content");
        main.replaceChildren();

         //title stuff
         let title = document.createElement("h1");
         title.classList.add("title");
         title.textContent = "All Projects";
 
         //sub title stuff
 
      

         //container for project display

        let container = document.createElement("div");
        container.classList.add("defaultContainer");
        console.log("bro");

        for(let item of projectList){
            let pro = document.createElement("button");
            pro.classList.add("proButton");
            pro.textContent = item.name;
            pro.addEventListener("click", () => {
                if(item.name === "default"){
                    defaultLayout(projectList,user,item);
                }
                else{
                    setStyles(project);
                    otherProjects(user,item);
                }
            })

            container.appendChild(pro);

            
        }

        
        main.appendChild(title);
        main.appendChild(container);
 

        

    }

    function sideBar(user,project){
        let sideBar = document.querySelector("#side-bar");
        

        let sideBarButton = document.createElement("button");
        sideBarButton.textContent = "Add Task +";
        sideBarButton.classList.add("sideBarButton");

        let viewAllButton = document.createElement("button");
        viewAllButton.textContent = "View All Projects";
        viewAllButton.classList.add("viewAllButton");

        viewAllButton.addEventListener("click", () => {
            viewAllLayout(project,user);
        })




        let projectContainer = document.createElement("div");
        projectContainer.classList.add("projectContainer");
        projectContainer.style.visibility = "hidden";
        


        

        sideBarButton.addEventListener("click", () =>{
            projectLayout(projectContainer,user, project);
            projectContainer.style.visibility = "visible";
        
        })

        

        // display projects in sidebar
        let projectLabel = document.createElement("p");
        projectLabel.textContent = "Projects";
        projectLabel.classList.add("projectLabel");

        let projectsDisplayContainer = document.createElement("div");
        projectsDisplayContainer.classList.add("projectDisplayContainer");



        for(let project of todoList){
            let projectDisplaySubContainer = document.createElement("div");

            let projectDisplayHeader = document.createElement("p");
            projectDisplayHeader.textContent =  project.name ;
            projectDisplayHeader.classList.add("projectDisplayHeader");

            let projectItemsContainer = document.createElement("div");
            projectItemsContainer.classList.add("projectItemsContainer");
            

            projectDisplaySubContainer.appendChild(projectDisplayHeader);
            projectDisplaySubContainer.appendChild(projectItemsContainer);

            for(let item of project.getTodoItems()){
               
                let projectItem = document.createElement("p");
                projectItem.textContent = "Item: " + item.title;
                projectItem.classList.add("projectItem");

                projectItemsContainer.appendChild(projectItem);

                
                
            }
            projectsDisplayContainer.appendChild(projectDisplaySubContainer);
        }

        // add to sidebar
        sideBar.appendChild(sideBarButton);
        sideBar.appendChild(projectContainer);
        sideBar.appendChild(viewAllButton);
        sideBar.appendChild(projectLabel);
        sideBar.appendChild(projectsDisplayContainer);
    }




    console.log("firstItem"+localStorage.getItem("project0item0"))
    console.log("project0:"+ todoList[0].getTodoItems().length)
    
    setStyles(todoList[0]);
    defaultLayout(todoList, person,todoList[0]);
    sideBar(person,todoList);

})();

