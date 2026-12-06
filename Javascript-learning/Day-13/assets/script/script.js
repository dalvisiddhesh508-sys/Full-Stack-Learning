
function submitHandler(e) {
  e.preventDefault();

  var formEl = document.getElementById("container");
  var displayEl = document.querySelector(".display");

  const data = new FormData(e.target);
  const formValues = Object.fromEntries(data.entries());

  formEl.style.display = "none";

  displayEl.innerHTML = `
    <h2>Registration Details</h2>
    <p><strong>First Name:</strong> ${formValues.fname}</p>
    <p><strong>Last Name:</strong> ${formValues.lname}</p>
    <p><strong>Email:</strong> ${formValues.email}</p>
    <p><strong>Gender:</strong> ${formValues.gender}</p>
    <p><strong>Course:</strong> ${formValues.cource}</p>
  `;
  displayEl.style.display = "block";
}
