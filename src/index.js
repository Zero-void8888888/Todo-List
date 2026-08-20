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
    let projectIdx = null;
    

    

    function getTodoItems () {
        return todoItems
    }

    function sortItems () {
        return todoItems.sort((a,b)=> a.priority-b.priority);
    }

    function setItemsComplete () { }

    

    return{name,getTodoItems, sortItems, projectIdx}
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
            
            // converting number and making sure the priority is a number
            //input turns everything into a string so we have to convert it.
            //if nothing is added to the input values, the submit button shouldn't alter the visibility.
            if(titleInput.value != "" && descriptionInput.value != ""  && dueDateInput.value != "" && priorityInput.value != "" && !Number.isNaN(Number(priorityInput.value))  ){
                itemContainer.replaceChildren();
                let formItem = todo(titleInput.value,descriptionInput.value,dueDateInput.value,priorityInput.value, false);
                user.chooseItems(0,formItem);
                console.log(project[0].sortItems());
                formContainer.style.visibility = "hidden";
                for(let i = 0; i < project[0].getTodoItems().length; i++){

                    itemDisplayer(project[0].getTodoItems()[i],itemContainer);
                    console.log("i got added");
                }
                

            }
        })



        

        //add
        formContainer.appendChild(form);

        titleContainer.appendChild(formTitle);
        titleContainer.appendChild(titleInput);

        descriptionContainer.appendChild(formDescription);
        descriptionContainer.appendChild(descriptionInput);

        dueDateContainer.appendChild(formDueDate);
        dueDateContainer.appendChild(dueDateInput);

        priorityContainer.appendChild(formPriority);
        priorityContainer.appendChild(priorityInput);

        form.appendChild(titleContainer);
        form.appendChild(descriptionContainer);
        form.appendChild(dueDateContainer);
        form.appendChild(priorityContainer);
        form.appendChild(formButton);

        
        
    }

    function projectLayout(formContainer,user,list){


        formContainer.replaceChildren();
        let form = document.createElement("form");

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
            
            // converting number and making sure the priority is a number
            //input turns everything into a string so we have to convert it.
            //if nothing is added to the input values, the submit button shouldn't alter the visibility.
            if(titleInput.value != "" && descriptionInput.value != ""  && dueDateInput.value != "" && priorityInput.value != "" && !Number.isNaN(Number(priorityInput.value)) && projectInput.value != "" ){
                let counter = 0;
                for(let projectItem of list){
                    if(projectItem.name === projectInput.value){
                        
                        let formItem = todo(titleInput.value,descriptionInput.value,dueDateInput.value,priorityInput.value, false);
                        user.chooseItems(counter,formItem);
                        formContainer.style.visibility = "hidden";
                        console.log("it worked");
                        console.log(todoList);
                        defaultLayout(todoList,person);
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


        
        form.appendChild(listContainer);
        form.appendChild(projectNameContainer);
        form.appendChild(titleContainer);
        form.appendChild(descriptionContainer);
        form.appendChild(dueDateContainer);
        form.appendChild(priorityContainer);
        form.appendChild(formButton);

        

    }

    

    //project is the todo list
    function defaultLayout (project , user) {
        //selecting containers
        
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
        formLayout(formContainer, user, itemContainer, todoList);
        formContainer.style.visibility = "visible";
        console.log(project[0].getTodoItems());

        

        });

        //adding stuff
        if(project[0].getTodoItems().length === 0 ){
            //if its empty, display text saying it's empty
            let emptyText = document.createElement("p");
            emptyText.classList.add("emptyText");
            emptyText.textContent = "There are no todo items";
            console.log("r");

        

            //add
            itemContainer.appendChild(emptyText);
            
            
        }
        else{
            console.log("bruh u know you need love me");
            itemContainer.replaceChildren();
            console.log(project[0].sortItems());

            for(let i = 0; i < project[0].getTodoItems().length; i++){

                itemDisplayer(project[0].getTodoItems()[i],itemContainer);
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

    function otherProjects(project,user,item){
        //selecting containers
        
        let main = document.querySelector("#main-content");
        main.replaceChildren();
        //title stuff
        let title = document.createElement("h1");
        title.classList.add("title");
        title.textContent = item.name;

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
        formLayout(formContainer, user, itemContainer, todoList);
        formContainer.style.visibility = "visible";
        console.log(project[0].getTodoItems());

        

        });

        //adding stuff
        if(project[item.projectIdx].getTodoItems().length === 0 ){
            //if its empty, display text saying it's empty
            let emptyText = document.createElement("p");
            emptyText.classList.add("emptyText");
            emptyText.textContent = "There are no todo items";
            console.log("r");

        

            //add
            itemContainer.appendChild(emptyText);
            
            
        }
        else{
            console.log("bruh u know you need love me");
            itemContainer.replaceChildren();
            console.log(project[item.projectIdx].sortItems());

            for(let i = 0; i < project[item.projectIdx].getTodoItems().length; i++){

                itemDisplayer(project[item.projectIdx].getTodoItems()[i],itemContainer);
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

    function viewAllLayout (project, user){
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

        for(let item of project){
            let pro = document.createElement("button");
            pro.classList.add("proButton");
            pro.textContent = item.name;
            pro.addEventListener("click", () => {
                if(item.name === "default"){
                    defaultLayout(project,user);
                }
                else{
                    otherProjects(project,user,item);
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
        


        sideBar.appendChild(sideBarButton);
        sideBar.appendChild(projectContainer);
        sideBar.appendChild(viewAllButton);

        sideBarButton.addEventListener("click", () =>{
            projectLayout(projectContainer,user, project);
            projectContainer.style.visibility = "visible";
        
        })
    }



    defaultLayout(todoList, person);
    sideBar(person,todoList);

})();

