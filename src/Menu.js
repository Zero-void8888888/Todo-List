import  Image  from  "/home/thenamone/Downloads/communities.png";


export function menuLoader(){
    let content = document.querySelector("#content");
    let container = document.createElement("div");
    container.classList.add("container");


    let header = document.querySelector("header");
    let text = document.createElement("p");
    text.classList.add("text");
    let title = document.createElement("h1");
    title.classList.add("title");
    title.textContent = "Menu";
   text.innerHTML = "1. The unknown <br> 2. The unclear <br> 3. the void <br> 4. the thing "
    let image = document.createElement("img");
    image.src = Image;

   
    container.appendChild(title);
    container.appendChild(text);
    container.appendChild(image);

    content.appendChild(container);
    

}
