
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  // Store transactions
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem("transactions");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Form values
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");
  const [category, setCategory] = useState("Salary");
  const [date, setDate] = useState(
    new Date().toISOString().slice(0, 10)
  );

  // Save transactions
  useEffect(() => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  // Calculate income
  const income = transactions
    .filter(item => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);

  // Calculate expense
  const expense = transactions
    .filter(item => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

  // Calculate balance
  const balance = income - expense;

  // Currency format
  const money = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2
    }).format(value);

  // Add transaction
  const addTransaction = (e) => {
    e.preventDefault();

    if (!title.trim() || !Number.isFinite(Number(amount)) || Number(amount) <= 0 || !date) {
      alert("Please enter valid transaction details");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      title: title.trim(),
      amount: Number(amount),
      type: type,
      category: category,
      date: date
    };

    setTransactions(prev => [
      newTransaction,
      ...prev
    ]);

    setTitle("");
    setAmount("");
  };

  // Delete transaction
  const deleteTransaction = (id) => {
    setTransactions(prev =>
      prev.filter(item => item.id !== id)
    );
  };

  return (

    <div className="container">

      <h1>Expense Tracker</h1>

      {/* Balance */}

      <div className="balance">

        <h4>YOUR BALANCE</h4>

        <h2>{money(balance)}</h2>

      </div>

      {/* Income and Expense */}

      <div className="income-expense">

        <div className="income-box">

          <h4>INCOME</h4>

          <h3>{money(income)}</h3>

        </div>

        <div className="expense-box">

          <h4>EXPENSE</h4>

          <h3>{money(expense)}</h3>

        </div>

      </div>

      {/* History */}

      <h3>History</h3>

      <ul className="history">

        {transactions.length === 0 ? (

          <p className="empty">
            No transactions yet. Add your first transaction!
          </p>

        ) : (

          transactions.map(item => (

            <li key={item.id} className={item.type}>

              <div className="details">

                <strong>{item.title}</strong>

                <small>
                  {item.category} | {item.date}
                </small>

              </div>

              <div className="actions">

                <strong className={
                  item.type === "income"
                    ? "green"
                    : "red"
                }>
                  {item.type === "income" ? "+" : "-"}
                  {money(item.amount)}
                </strong>

                <button
                  type="button"
                  onClick={() => deleteTransaction(item.id)}
                >
                  Delete
                </button>

              </div>

            </li>

          ))

        )}

      </ul>

      {/* Add New Transaction */}

      <h3>Add New Transaction</h3>

      <form onSubmit={addTransaction}>

        <label>Title</label>

        <input
          type="text"
          placeholder="Enter title..."
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />

        <label>Amount</label>

        <input
          type="number"
          placeholder="Enter amount..."
          min="0.01"
          step="0.01"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          required
        />

        <label>Transaction Type</label>

        <select
          value={type}
          onChange={e => {
            const selected = e.target.value;
            setType(selected);
            setCategory(
              selected === "income" ? "Salary" : "Shopping"
            );
          }}
        >

          <option value="income">Income</option>
          <option value="expense">Expense</option>

        </select>

        <label>Category</label>

        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
        >

          {type === "income" ? (
            <>
              <option>Salary</option>
              <option>Business</option>
              <option>Gift</option>
              <option>Other income</option>
            </>
          ) : (
            <>
              <option>Shopping</option>
              <option>Food</option>
              <option>Travel</option>
              <option>Bills</option>
              <option>Health</option>
              <option>Education</option>
              <option>Other</option>
            </>
          )}

        </select>

        <label>Date</label>

        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          required
        />

        <button type="submit" className="add-btn">
          Add Transaction
        </button>

      </form>

    </div>

  );
}

export default App;
