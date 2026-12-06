import { useState } from "react";

export default function App() {
  let [count, setCount] = useState(0);
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");

  const incCount = () => {
    count++;
    console.log("inc", count);
    setCount(count);
  };

 const decCount = () => {
    count--;
    console.log("dec", count);
    setCount(count);
  };

  // console.log("outer"); // prove render

  const handleNameChange = (event) => {
    setName(event.target.value)
  };

  const handleNumberChange = (event) => {
    setNumber(event.target.value)
  };


  const handleSubmit = () => {
    console.log("name",name);
    console.log("number",number);
  };

  return (
    <>
      <div>
        <h1>Count1 - {count}</h1>
        <h1>Count2 - {count}</h1>
        <button
          onClick={() => {
            incCount();
          }}
        >
          Increment
        </button>
        <button onClick={decCount}>Decrement</button>
      </div>
      <br />
      <div>
        <input
          type="text"
          placeholder="enter your name"
          value={name}
          onChange={(event) => {
            handleNameChange(event);
          }}
        />
        <br /> <br />
        <input
          type="number"
          placeholder="enter you number"
          value={number}
          onChange={(event)=>{
            handleNumberChange(event)
          }}
        />
        <br /> <br />
        <button onClick={handleSubmit}>submit</button>
      </div>
        <br /> <br />
      <div>
          <p>Name - {name}</p>
          <p>Number - {number}</p> 
      </div>
    </>
  );
}
