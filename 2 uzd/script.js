const button = document.getElementById("asdw")
let state = 1
let ada = 2
const color = "black"

button.addEventListener("click", change)

function change(){ 
let state = 2
Element.classList.toggle("dark-mode")
//document.documentElement.style.setProperty("background-color", "black")
    if(state = 2){
        let state = 1
        console.log(state)
    }else{
        console.log("err")
    }
}

if(state = 1){
    console.log(3)
}else{
    console.log(4)
}


console.log(state)

