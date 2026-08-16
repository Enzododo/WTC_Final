import { useEffect, useState } from "react";
import { getTransactions } from "../services/transactionService";
import { IconArrowUp, IconArrowDown, IconLedgerEmpty } from "../components/Icons";

export default function DashboardPage() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTransactions()
      .then(setTransactions)
      .finally(() => setLoading(false));
  }, []);

  const totalIncome = transactions
    .filter((t) => t.categoryType === "INCOME")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpense = transactions
    .filter((t) => t.categoryType === "EXPENSE")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const balance = totalIncome - totalExpense;

  if (loading) return <div className="loading-state">Opening the ledger…</div>;

  return (
    <div className="page">
      <p className="page-eyebrow">Overview</p>
      <h1>Dashboard</h1>

      <div className="balance-hero">
        <p className="balance-hero-label">Current balance</p>
        <p className="balance-hero-amount">${balance.toFixed(2)}</p>
       
      </div>

      <div className="summary-cards">
        <div className="card income-card">
          <div className="card-icon-row">
            <h3>Total Income</h3>
            <span className="icon-badge income">
              <IconArrowUp size={16} />
            </span>
          </div>
          <p className="amount income">${totalIncome.toFixed(2)}</p>
        </div>
        <div className="card expense-card">
          <div className="card-icon-row">
            <h3>Total Expense</h3>
            <span className="icon-badge expense">
              <IconArrowDown size={16} />
            </span>
          </div>
          <p className="amount expense">${totalExpense.toFixed(2)}</p>
        </div>
      </div>

      <div className="section-heading">
        <h2>Recent Transactions</h2>
      </div>

      {transactions.length === 0 ? (
        <div className="empty-state">
          <IconLedgerEmpty />
          <h3>No entries yet</h3>
          <p>Add your first transaction to start filling in the ledger.</p>
        </div>
      ) : (
        <ul className="transaction-list">
          {transactions.slice(0, 5).map((t) => (
            <li key={t.transactionId}>
              <span className="tx-date">{t.transactionDate}</span>
              <span className="tx-category">{t.categoryName}</span>
              <span className="tx-desc">{t.description}</span>
              <span className={`tx-amount ${t.categoryType === "EXPENSE" ? "expense" : "income"}`}>
                {t.categoryType === "EXPENSE" ? "−" : "+"}${Number(t.amount).toFixed(2)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
