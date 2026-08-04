import  Image  from  "/home/thenamone/Downloads/communities.png";


export function aboutLoader(){
    let content = document.querySelector("#content");
    let container = document.createElement("div");
    container.classList.add("container");
    

    let header = document.querySelector("header");
    let text = document.createElement("p");
    text.classList.add("text");
    let title = document.createElement("h1");
    title.classList.add("title");
    title.textContent = "Contact Us";
    text.innerHTML = " contacts: <br> the place far across  <br>the sea <br> it's filled with flowers <br>sand rivers "
    let image = document.createElement("img");
    image.src = Image;

   
    container.appendChild(title);
    container.appendChild(text);
    container.appendChild(image);

    content.appendChild(container);

}
