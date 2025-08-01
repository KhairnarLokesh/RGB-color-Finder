// let btns=document.querySelectorAll('button');

// for (btn of btns){

//     btn.addEventListener("click",sayhello);
// }
// function sayhello(){
//     console.log("hey");
// }

let btn=document.querySelector("button")
btn.addEventListener("click",function(){
  let h1=document.querySelector('h1');
  let randomcolor=getrandomcolor();
  h1.innerText=randomcolor;
  let div=document.querySelector("div");
  div.style.background=randomcolor;
  console.log("color updated")
});
function getrandomcolor(){
  let red=Math.floor(Math.random()*255);
  let green=Math.floor(Math.random()*255); 
  let blue=Math.floor(Math.random()*255);
  let color=   `rgb(${red},${green},${blue})`
  return color;
}