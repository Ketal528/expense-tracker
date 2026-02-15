import { useEffect, useState } from "react";
import "./App.css";

function App() {

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("given"); // given or received

  // Load from LocalStorage
  const [expenses, setExpenses] = useState(() => {
    const data = localStorage.getItem("expenses");
    return data ? JSON.parse(data) : [];
  });

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // Add Entry
  const addExpense = () => {
    if (!title || !amount) return;

    const newExpense = {
      id: Date.now(),
      title,
      amount: Number(amount),
      type // given / received
    };

    setExpenses([...expenses, newExpense]);

    setTitle("");
    setAmount("");
    setType("given");
  };

  // Delete
  const deleteExpense = (id) => {
    setExpenses(expenses.filter(e => e.id !== id));
  };

  // Calculate Totals
  const totalGiven = expenses
    .filter(e => e.type === "given")
    .reduce((sum, e) => sum + e.amount, 0);

  const totalReceived = expenses
    .filter(e => e.type === "received")
    .reduce((sum, e) => sum + e.amount, 0);

  const balance = totalReceived - totalGiven;

  return (
    <div className="container">

      <h1>💰 Expense Tracker</h1>

      <div className="form">

        <input
          placeholder="Person / Reason"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        {/* Type Selector */}
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="given">Given (You Paid)</option>
          <option value="received">Received (You Got)</option>
        </select>

        <button onClick={addExpense}>
          Add Entry
        </button>

      </div>

      {/* Summary */}
      <div style={{ marginBottom: "15px" }}>

        <h3>📤 Given: ₹ {totalGiven}</h3>
        <h3>📥 Received: ₹ {totalReceived}</h3>

        <h2>
          Balance: ₹ {balance}
          {balance >= 0 ? " (You Will Get)" : " (You Need To Pay)"}
        </h2>

      </div>

      {/* List */}
      <ul>

        {expenses.length === 0 && (
          <p style={{ color: "#6b7280" }}>
            No records yet
          </p>
        )}

        {expenses.map(e => (

          <li key={e.id}>

            <span>
              {e.title}
              <br />
              <small
                style={{
                  color: e.type === "given" ? "red" : "green"
                }}
              >
                {e.type === "given" ? "Given" : "Received"}
              </small>
            </span>

            <span>₹{e.amount}</span>

            <button onClick={() => deleteExpense(e.id)}>
              ❌
            </button>

          </li>

        ))}

      </ul>

    </div>
  );
}

export default App;
