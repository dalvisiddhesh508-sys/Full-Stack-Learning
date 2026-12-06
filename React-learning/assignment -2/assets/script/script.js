let studentRecord = [];

function add() {
  let student = document.getElementById("name");
  let email = document.getElementById("email");
  let sub = document.getElementById("sub");
  let sub1 = document.getElementById("sub1");
  let sub2 = document.getElementById("sub2");
  let info = {
    name: student.value,
    email: email.value,
    sub: sub.value,
    sub1: sub1.value,
    sub2: sub2.value
  };
  studentRecord.push(info);
  display.innerHTML = "";
  display();

}

function display() {
  let display = document.getElementById("display");
  display.innerHTML = "";
  for (i = 0; i < studentRecord.length; i++) {
    let info = studentRecord[i];
    display.innerHTML += `
       <div>
          <h1>student : ${info.name}</h1>
          <h2>email : ${info.email}</h2>
          <h2>sub : ${info.sub}</h2>
          <h2>sub2 : ${info.sub1}</h2>
          <h2>sub3 : ${info.sub2}</h2>
        </div>
    `;
  }
}
