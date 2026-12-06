var cellElelist = document.querySelectorAll(".cell");
var fillEle = document.getElementById("fill");
var values = [
  ["x", "O", "X"],
  ["O", "O", "X"],
  ["X", "X", "O"],
];

fillEle.addEventListener("click", function (e) {
  // console.log(e);
  // console.log("AddEventListner");
  
});

fillEle.onclick = function (e) {
  console.log(e);
  console.log("onclick");
  cellElelist.forEach(function (element,index) {
    console.log(values,index);
    // element.getAttribute(values);
    // console.log(element.getAttribute(values));
     element.innerText = "X"
  });
};