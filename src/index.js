import {homeLoader} from "./extra.js";
import {menuLoader} from "./Menu.js";
import {aboutLoader} from "./About.js";
import "./style.css"


let content = document.querySelector("#content");

let homeButton = document.querySelector("#home");
let menuButton = document.querySelector("#menu");
let aboutButton = document.querySelector("#about");

homeLoader();

homeButton.addEventListener("click",()=>{
    content.replaceChildren();
    homeLoader();
})

menuButton.addEventListener("click",() => {
    content.replaceChildren();
    menuLoader();
    
})

aboutButton.addEventListener( "click" ,() => { 
    content.replaceChildren();
    aboutLoader();
})



console.log("hello my g");