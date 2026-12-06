import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    num: "",
  });

  const handleChange = (event) => {
    let name = event.target.name;
    let value = event.target.value;
    
    setForm({
      ...form,
      [name]: value,
    });

  };

  const handleSubmit = () => {
    console.log("form", form);
  };

  return (
    <>
      <h1>Hello Contact</h1>
      <input
        type="text"
        placeholder="name"
        value={form.name}
        name="name"
        onChange={(event) => {
          handleChange(event);
        }}
      />
      <input
        type="text"
        placeholder="num"
        value={form.num}
        name="num"
        onChange={(event) => {
          handleChange(event);
        }}
      />

      <button onClick={handleSubmit}>submit</button>
    </>
  );
}
