function showTemplate() {
  // let currentUrl = location.hash.split('#')[1];
  let currentUrl = location.pathname;
  let currentElemet = document.getElementById(currentUrl);
  document.querySelectorAll(".template").forEach((ele) => {
    ele.classList.remove("show");
    ele.classList.add("hide");
  });
  if (currentElemet) {
    currentElemet.classList.add("show");
    currentElemet.classList.remove("hide");
  }
}

function goto(url, data) {
  history.pushState(data, "", url);
  showTemplate();
}

function goBack(){
  history.back();
  showTemplate();
}
showTemplate();