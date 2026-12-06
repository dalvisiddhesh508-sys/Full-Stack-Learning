let task =document.getElementById("task");
console.log(task);

function add(){
  let display = document.getElementById("display");

  display.innerHTML=`<h1>${task.value}</h1>`

}