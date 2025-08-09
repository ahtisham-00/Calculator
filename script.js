// let buttons = document.querySelectorAll(".btn");
// let display = document.querySelector(".inp");

// let string = "";

// buttons.forEach((btn)=>{
//     btn.addEventListener("click", ()=>{
//         if(btn.innerHTML == "="){
//             string = eval(string).toFixed(4);
//             display.value = string;
//         }else if(btn.innerHTML == "X"){
//             string += "*";
//             display.value = string; 
//         }else if(btn.innerHTML == "AC"){
//             string = "";
//             display.value = string;
//         }else if(btn.innerHTML == "C"){
//             string = string.substring(0, string.length -1);
//             display.value = string; 
//         }else if(btn.innerHTML == "%"){
//             string = eval(string)/100;
//             display.value = string;
//         }
//         else{
//         string += btn.innerHTML;
//         display.value = string;
//         }
//     });
// });

let buttons = document.querySelectorAll(".btn");
let display = document.querySelector(".inp");

let string = "";

buttons.forEach((btn)=>{
    btn.addEventListener("click", (e)=>{
        if(e.target.innerHTML == "AC"){
            string = "";
            display.value = string;
        }else if(e.target.innerHTML == "C"){
            string = string.substring(0, string.length -1);
            display.value = string;
        }else if(e.target.innerHTML == "="){
            string = eval(string).toFixed(2);
            display.value = string;
        }else if(e.target.innerHTML == "X"){
            string += "*";
            display.value = string;
        }else if(e.target.innerHTML == "%"){
            string = eval(string)/100;
            display.value = string;
        }else{
        string += e.target.innerHTML
        display.value = string;
        }
    })
})