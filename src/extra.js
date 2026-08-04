import  Image  from  "/home/thenamone/Downloads/communities.png";


export function homeLoader(){
    let content = document.querySelector("#content");
    let container = document.createElement("div");
    container.classList.add("container");
    


    
    let text = document.createElement("p");
    text.classList.add("text");
    let title = document.createElement("h1");
    title.classList.add("title");
    title.textContent = "The Restuarant";
    text.innerHTML = "This restaurant is five starts.<br> It was so good that it became <br> the standard for restuarants <br> across the nation of luguna"
    let image = document.createElement("img");
    image.src = Image;

  
    container.appendChild(title);
    container.appendChild(text);
    container.appendChild(image);

    content.appendChild(container);

}

