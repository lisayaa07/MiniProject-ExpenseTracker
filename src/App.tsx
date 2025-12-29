import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import Home from "./Home";
import List from "./List";

export type Transaction = {
  id: number;
  title: string;
  amount: number;
  type: "income" | "expense" | "saving";
  date: string;
};

function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const addTransaction = (tx: Transaction) => {
    setTransactions(prev => [tx, ...prev]);
  };

  const deleteTransaction = (id: number) => {
    setTransactions(prev =>
      prev.filter(t => t.id !== id)
    );
  };

  return (
    
    <Routes>
      <Route
          path="/"
          element={
            <Home
              onAdd={addTransaction}
              transactions={transactions}
            />
          }
        />

      <Route
        path="/list"
        element={
          <List
            transactions={transactions}
            onDelete={deleteTransaction}
          />
        }
      />
    </Routes>
  );
}

export default App;
