import { useState } from "react";

export default function Expense(){
  const [expense, setExpense] = useState({
    task:"",
    amount:""
  });
  const [expenses, setExpenses] = useState([]);

  const inputchange = (e)=>{
    const {name,value} = e.target

    setExpense({
      ...expense,
      [name]:value
    })
  }

   const addExpense = () => {

    if (
      expense.task.trim() === "" ||
      expense.amount === "" ||
      Number(expense.amount) <= 0
    ) {
      return;
    }
  

    setExpenses([...expenses, expense]);

    setExpense({
      task: "",
      amount: ""
    });
  }

 return (
    <main className="expense-page">
      <h1>Expense Tracker</h1>

      <div className="expense-form">
        <input
          type="text"
          name="task"
          placeholder="Task"
          value={expense.task}
          onChange={inputchange}
        />

        <input
          type="number"
          name="amount"
          placeholder="Expense"
          value={expense.amount}
          onChange={inputchange}
        />

        <button onClick={addExpense}>
          Add
        </button>
      </div>

      <h2>Expense History</h2>

      <div className="expense-list">
        {expenses.map((item, index) => (
          <div className="expense-card" key={index}>
            <p><span>Task:</span> {item.task}</p>
            <p><span>Amount:</span> ₹{item.amount}</p>
          </div>
        ))}
      </div>
      
    </main>
  );
}