
import { useState } from "react";

export default function Student() {

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    course: ""
  });

  const [students, setStudents] = useState([]);

  const inputChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const submitHandler = (e) => {
    e.preventDefault();

    if (
      formData.name.trim() === "" ||
      formData.age.trim() === "" ||
      formData.course.trim() === ""
    ) {
      return;
    }

    setStudents([...students, formData]);

    setFormData({
      name: "",
      age: "",
      course: ""
    });
  };

  return (
    <main className="student-page">
      <h1>Student Application</h1>

      <form onSubmit={submitHandler}>

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={inputChange}
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={formData.age}
          onChange={inputChange}
        />

        <input
          type="text"
          name="course"
          placeholder="Course"
          value={formData.course}
          onChange={inputChange}
        />

        <button type="submit">Submit</button>

      </form>

      <h2>Student List</h2>

      <div className="student-list">
        {students.map((item, index) => (
          <div className="student-card" key={index}>
            <p><span>Name:</span> {item.name}</p>
            <p><span>Age:</span> {item.age}</p>
            <p><span>Course:</span> {item.course}</p>
          </div>
        ))}
      </div>

      
    </main>
  );
}
