var cellEle = document.querySelectorAll(".cell");
var player = 0;

cellEle.forEach(function (cell) {
  
  cell.addEventListener("click", function () {
   
    if (player === 0) {
      console.log("player 1");
      cell.innerText = "X";
      player = 1;
    } else  {
      console.log("player 2");
      cell.innerText = "O";
      player = 0;
    }
  });
});
