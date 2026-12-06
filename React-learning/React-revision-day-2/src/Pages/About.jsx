import { useState } from "react";

export default function About() {
  const [formData, setFormData] = useState({
    Name: "",
    Number: "",
    Email: "",
    Age: "",
    Address: "",
    Country: "",
    Subject1: "",
    Subject2: "",
    Subject3: "",
  });

  const handleChange = (event) => {
    let  name  = event.target.name;
    let value = event.tagrget.value;

    setFormData((FormData) => ({
      ...FormData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="Name"
        value={formData.Name}
        onChange={handleChange}
        placeholder="Name"
      />
      <input
        name="Number"
        value={formData.Number}
        onChange={handleChange}
        placeholder="Number"
      />
      <input
        name="Email"
        value={formData.Email}
        onChange={handleChange}
        placeholder="Email"
      />
      <input
        name="Age"
        value={formData.Age}
        onChange={handleChange}
        placeholder="Age"
      />
      <input
        name="Address"
        value={formData.Address}
        onChange={handleChange}
        placeholder="Address"
      />
      <input
        name="Country"
        value={formData.Country}
        onChange={handleChange}
        placeholder="Country"
      />
      <input
        name="Subject1"
        value={formData.Subject1}
        onChange={handleChange}
        placeholder="subject1"
      />
      <input
        name="Subject2"
        value={formData.Subject2}
        onChange={handleChange}
        placeholder="subject3"
      />
      <input
        name="Subject3"
        value={formData.Subject3}
        onChange={handleChange}
        placeholder="subject3"
      />
      <button type="submit">Submit</button>
    </form>
  );
}
