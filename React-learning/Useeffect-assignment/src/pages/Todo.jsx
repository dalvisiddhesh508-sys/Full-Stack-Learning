import { useState } from "react";

export default function Todo(){
  const [todo,setTodo] = useState('');
  const [todos,setTodos]=useState([]);

  const inputChange = (e)=>{
    setTodo(e.target.value)
  }

  const addTodo =()=>{
    
      if (todo.trim() === ""){
        return;
      }
    setTodos([...todos,todo])

    setTodo("");
  }

  return (
    <main className="todo-page">
      
      <h1>ToDo Application</h1>

      <div className="todo-form">
        <input
          type="text"
          placeholder="Enter your todo"
          value={todo}
          onChange={inputChange}
        />

        <button onClick={addTodo}>Add</button>
      </div>

      <div className="todo-list">
        {todos.map((item, index) => (
          <p key={index}>{item}</p>
        ))}
      </div>

     

    </main>
  );
}