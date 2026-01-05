// dropdown menu
const menu = document.getElementById("Menuicon")
const close = document.getElementById("closeicon")
const dropmenu = document.querySelector(".dropdown-menu")
menu.addEventListener("click",()=>{
    dropmenu.style.right = "0";
})
close.addEventListener("click",()=>{
    dropmenu.style.right = "-100%";
})
dropmenu.addEventListener("click",()=>{
    dropmenu.style.right = "-100%";
})